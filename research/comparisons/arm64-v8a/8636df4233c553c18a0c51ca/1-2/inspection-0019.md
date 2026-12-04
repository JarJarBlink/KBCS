# v16.0.3 → v16.0.4 · 要調査の変更候補 (19)

[一覧の目次](README.md)

<a id="compare-1f75c8c57b9a3cc3709b6b3201f2c94e"></a>

### [`0060d94c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060d94c.md) → [`0060d95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060d95c.md) FUN_0060d95c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0061491c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/0061491c.md) [`0064f0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064f/0064f0a8.md) [`00653990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00653/00653990.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 7件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`006539a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00653/006539a0.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0060d970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060d94c.md#insn-0060d970) · [`0060d9b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060d94c.md#insn-0060d9b8) · [`0060d9d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060d94c.md#insn-0060d9d8)
- 新版 [`0060d980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060d95c.md#insn-0060d980) · [`0060d9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060d95c.md#insn-0060d9c8) · [`0060d9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060d95c.md#insn-0060d9e8)

~~~diff
- 0060d970 ["INT_ADD", "register:40f0:8", ["const:60d970:8", "const:4:8"]]
- 0060d970 ["CALL", null, ["callee:00c59310:8"]]
+ 0060d980 ["INT_ADD", "register:40f0:8", ["const:60d980:8", "const:4:8"]]
+ 0060d980 ["CALL", null, ["callee:00c59310:8"]]
- 0060d970 bytes c42d1994
+ 0060d980 bytes 642e1994
- 0060d9b8 ["INT_ADD", "register:40f0:8", ["const:60d9b8:8", "const:4:8"]]
- 0060d9b8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0060d9c8 ["INT_ADD", "register:40f0:8", ["const:60d9c8:8", "const:4:8"]]
+ 0060d9c8 ["CALL", null, ["callee:00c591c0:8"]]
- 0060d9b8 bytes 5e2d1994
+ 0060d9c8 bytes fe2d1994
- 0060d9d8 ["INT_ADD", "register:40f0:8", ["const:60d9d8:8", "const:4:8"]]
- 0060d9d8 ["CALL", null, ["callee:00c59270:8"]]
+ 0060d9e8 ["INT_ADD", "register:40f0:8", ["const:60d9e8:8", "const:4:8"]]
+ 0060d9e8 ["CALL", null, ["callee:00c59270:8"]]
- 0060d9d8 bytes 822d1994
+ 0060d9e8 bytes 222e1994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-51a78ef1105bc62739f2d143def786e7"></a>

### [`0060de38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060de38.md) → [`0060de48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060de48.md) FUN_0060de48

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0060ac90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060a/0060ac90.md) [`0061491c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/0061491c.md) [`0064f0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064f/0064f0a8.md) [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 8件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0060aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060a/0060aca0.md) [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0060de5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060de38.md#insn-0060de5c) · [`0060dea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060de38.md#insn-0060dea4) · [`0060dec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060de38.md#insn-0060dec4)
- 新版 [`0060de6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060de48.md#insn-0060de6c) · [`0060deb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060de48.md#insn-0060deb4) · [`0060ded4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060de48.md#insn-0060ded4)

~~~diff
- 0060de5c ["INT_ADD", "register:40f0:8", ["const:60de5c:8", "const:4:8"]]
- 0060de5c ["CALL", null, ["callee:00c59310:8"]]
+ 0060de6c ["INT_ADD", "register:40f0:8", ["const:60de6c:8", "const:4:8"]]
+ 0060de6c ["CALL", null, ["callee:00c59310:8"]]
- 0060de5c bytes 892c1994
+ 0060de6c bytes 292d1994
- 0060dea4 ["INT_ADD", "register:40f0:8", ["const:60dea4:8", "const:4:8"]]
- 0060dea4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0060deb4 ["INT_ADD", "register:40f0:8", ["const:60deb4:8", "const:4:8"]]
+ 0060deb4 ["CALL", null, ["callee:00c591c0:8"]]
- 0060dea4 bytes 232c1994
+ 0060deb4 bytes c32c1994
- 0060dec4 ["INT_ADD", "register:40f0:8", ["const:60dec4:8", "const:4:8"]]
- 0060dec4 ["CALL", null, ["callee:00c59270:8"]]
+ 0060ded4 ["INT_ADD", "register:40f0:8", ["const:60ded4:8", "const:4:8"]]
+ 0060ded4 ["CALL", null, ["callee:00c59270:8"]]
- 0060dec4 bytes 472c1994
+ 0060ded4 bytes e72c1994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66a38d98ad1fd89076ce3c7099cf6c71"></a>

### [`0060df00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060df00.md) → [`0060df10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060df10.md) FUN_0060df10

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0060ac90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060a/0060ac90.md) [`0064f0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064f/0064f0a8.md) [`00653990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00653/00653990.md) [`007cc59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cc/007cc59c.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 7件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0060aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060a/0060aca0.md) [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`006539a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00653/006539a0.md) [`007cc6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cc/007cc6dc.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0060df24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060df00.md#insn-0060df24) · [`0060df6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060df00.md#insn-0060df6c) · [`0060df8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060df00.md#insn-0060df8c)
- 新版 [`0060df34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060df10.md#insn-0060df34) · [`0060df7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060df10.md#insn-0060df7c) · [`0060df9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060df10.md#insn-0060df9c)

~~~diff
- 0060df24 ["INT_ADD", "register:40f0:8", ["const:60df24:8", "const:4:8"]]
- 0060df24 ["CALL", null, ["callee:00c59310:8"]]
+ 0060df34 ["INT_ADD", "register:40f0:8", ["const:60df34:8", "const:4:8"]]
+ 0060df34 ["CALL", null, ["callee:00c59310:8"]]
- 0060df24 bytes 572c1994
+ 0060df34 bytes f72c1994
- 0060df6c ["INT_ADD", "register:40f0:8", ["const:60df6c:8", "const:4:8"]]
- 0060df6c ["CALL", null, ["callee:00c591c0:8"]]
+ 0060df7c ["INT_ADD", "register:40f0:8", ["const:60df7c:8", "const:4:8"]]
+ 0060df7c ["CALL", null, ["callee:00c591c0:8"]]
- 0060df6c bytes f12b1994
+ 0060df7c bytes 912c1994
- 0060df8c ["INT_ADD", "register:40f0:8", ["const:60df8c:8", "const:4:8"]]
- 0060df8c ["CALL", null, ["callee:00c59270:8"]]
+ 0060df9c ["INT_ADD", "register:40f0:8", ["const:60df9c:8", "const:4:8"]]
+ 0060df9c ["CALL", null, ["callee:00c59270:8"]]
- 0060df8c bytes 152c1994
+ 0060df9c bytes b52c1994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-368141198523381d90024c05c2ed51ff"></a>

### [`0060dff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060dff4.md) → [`0060e004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e004.md) FUN_0060e004

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0061491c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/0061491c.md) [`006ae338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ae/006ae338.md) [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 7件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) [`006ae348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae348.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0060e018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060dff4.md#insn-0060e018) · [`0060e060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060dff4.md#insn-0060e060) · [`0060e080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060dff4.md#insn-0060e080)
- 新版 [`0060e028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e004.md#insn-0060e028) · [`0060e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e004.md#insn-0060e070) · [`0060e090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e004.md#insn-0060e090)

~~~diff
- 0060e018 ["INT_ADD", "register:40f0:8", ["const:60e018:8", "const:4:8"]]
- 0060e018 ["CALL", null, ["callee:00c59310:8"]]
+ 0060e028 ["INT_ADD", "register:40f0:8", ["const:60e028:8", "const:4:8"]]
+ 0060e028 ["CALL", null, ["callee:00c59310:8"]]
- 0060e018 bytes 1a2c1994
+ 0060e028 bytes ba2c1994
- 0060e060 ["INT_ADD", "register:40f0:8", ["const:60e060:8", "const:4:8"]]
- 0060e060 ["CALL", null, ["callee:00c591c0:8"]]
+ 0060e070 ["INT_ADD", "register:40f0:8", ["const:60e070:8", "const:4:8"]]
+ 0060e070 ["CALL", null, ["callee:00c591c0:8"]]
- 0060e060 bytes b42b1994
+ 0060e070 bytes 542c1994
- 0060e080 ["INT_ADD", "register:40f0:8", ["const:60e080:8", "const:4:8"]]
- 0060e080 ["CALL", null, ["callee:00c59270:8"]]
+ 0060e090 ["INT_ADD", "register:40f0:8", ["const:60e090:8", "const:4:8"]]
+ 0060e090 ["CALL", null, ["callee:00c59270:8"]]
- 0060e080 bytes d82b1994
+ 0060e090 bytes 782c1994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc2c8db2ca2f11a4158c5c07466d23ed"></a>

### [`0060e0bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e0bc.md) → [`0060e0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e0cc.md) FUN_0060e0cc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0060ac90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060a/0060ac90.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 2件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0060aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060a/0060aca0.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0060e0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e0bc.md#insn-0060e0e0) · [`0060e128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e0bc.md#insn-0060e128) · [`0060e148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e0bc.md#insn-0060e148)
- 新版 [`0060e0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e0cc.md#insn-0060e0f0) · [`0060e138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e0cc.md#insn-0060e138) · [`0060e158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e0cc.md#insn-0060e158)

~~~diff
- 0060e0e0 ["INT_ADD", "register:40f0:8", ["const:60e0e0:8", "const:4:8"]]
- 0060e0e0 ["CALL", null, ["callee:00c59310:8"]]
+ 0060e0f0 ["INT_ADD", "register:40f0:8", ["const:60e0f0:8", "const:4:8"]]
+ 0060e0f0 ["CALL", null, ["callee:00c59310:8"]]
- 0060e0e0 bytes e82b1994
+ 0060e0f0 bytes 882c1994
- 0060e128 ["INT_ADD", "register:40f0:8", ["const:60e128:8", "const:4:8"]]
- 0060e128 ["CALL", null, ["callee:00c591c0:8"]]
+ 0060e138 ["INT_ADD", "register:40f0:8", ["const:60e138:8", "const:4:8"]]
+ 0060e138 ["CALL", null, ["callee:00c591c0:8"]]
- 0060e128 bytes 822b1994
+ 0060e138 bytes 222c1994
- 0060e148 ["INT_ADD", "register:40f0:8", ["const:60e148:8", "const:4:8"]]
- 0060e148 ["CALL", null, ["callee:00c59270:8"]]
+ 0060e158 ["INT_ADD", "register:40f0:8", ["const:60e158:8", "const:4:8"]]
+ 0060e158 ["CALL", null, ["callee:00c59270:8"]]
- 0060e148 bytes a62b1994
+ 0060e158 bytes 462c1994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e549a8e3697627cd59fe513f3dc592a"></a>

### [`0060e1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e1b0.md) → [`0060e1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e1c0.md) FUN_0060e1c0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0061491c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/0061491c.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`009fa2c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fa/009fa2c8.md) [`009fa81c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fa/009fa81c.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 5件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`009fa630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fa/009fa630.md) [`009fab84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fa/009fab84.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0060e1cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e1b0.md#insn-0060e1cc) · [`0060e1ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e1b0.md#insn-0060e1ec)
- 新版 [`0060e1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e1c0.md#insn-0060e1dc) · [`0060e1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e1c0.md#insn-0060e1fc)

~~~diff
- 0060e1cc ["INT_ADD", "register:40f0:8", ["const:60e1cc:8", "const:4:8"]]
- 0060e1cc ["CALL", null, ["callee:00c55020:8"]]
+ 0060e1dc ["INT_ADD", "register:40f0:8", ["const:60e1dc:8", "const:4:8"]]
+ 0060e1dc ["CALL", null, ["callee:00c55020:8"]]
- 0060e1cc bytes f11a1994
+ 0060e1dc bytes 911b1994
- 0060e1ec ["COPY", "register:0:8", ["register:4040:8"]]
- 0060e1ec ["INT_ADD", "register:40f0:8", ["const:60e1ec:8", "const:4:8"]]
- 0060e1ec ["CALLIND", null, ["register:0:8"]]
+ 0060e1fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0060e1fc ["INT_ADD", "register:40f0:8", ["const:60e1fc:8", "const:4:8"]]
+ 0060e1fc ["CALLIND", null, ["register:0:8"]]
- 0060e1ec bytes 00013fd6
+ 0060e1fc bytes 00013fd6
~~~


<a id="compare-a4098435fc28480efdcf441aeb8c6b85"></a>

### [`0060e200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e200.md) → [`0060e210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e210.md) FUN_0060e210

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 2件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0060e224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e200.md#insn-0060e224) · [`0060e26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e200.md#insn-0060e26c) · [`0060e28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e200.md#insn-0060e28c)
- 新版 [`0060e234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e210.md#insn-0060e234) · [`0060e27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e210.md#insn-0060e27c) · [`0060e29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e210.md#insn-0060e29c)

~~~diff
- 0060e224 ["INT_ADD", "register:40f0:8", ["const:60e224:8", "const:4:8"]]
- 0060e224 ["CALL", null, ["callee:00c59310:8"]]
+ 0060e234 ["INT_ADD", "register:40f0:8", ["const:60e234:8", "const:4:8"]]
+ 0060e234 ["CALL", null, ["callee:00c59310:8"]]
- 0060e224 bytes 972b1994
+ 0060e234 bytes 372c1994
- 0060e26c ["INT_ADD", "register:40f0:8", ["const:60e26c:8", "const:4:8"]]
- 0060e26c ["CALL", null, ["callee:00c591c0:8"]]
+ 0060e27c ["INT_ADD", "register:40f0:8", ["const:60e27c:8", "const:4:8"]]
+ 0060e27c ["CALL", null, ["callee:00c591c0:8"]]
- 0060e26c bytes 312b1994
+ 0060e27c bytes d12b1994
- 0060e28c ["INT_ADD", "register:40f0:8", ["const:60e28c:8", "const:4:8"]]
- 0060e28c ["CALL", null, ["callee:00c59270:8"]]
+ 0060e29c ["INT_ADD", "register:40f0:8", ["const:60e29c:8", "const:4:8"]]
+ 0060e29c ["CALL", null, ["callee:00c59270:8"]]
- 0060e28c bytes 552b1994
+ 0060e29c bytes f52b1994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa6f3ec716314a918dc4f7cba6170f3c"></a>

### [`0060e2f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e2f4.md) → [`0060e304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e304.md) FUN_0060e304

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0060ac90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060a/0060ac90.md) [`006185f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/006185f0.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0061759c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061759c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0060aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060a/0060aca0.md) [`00618600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`006175ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006175ac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0060e350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e2f4.md#insn-0060e350) · [`0060e37c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e2f4.md#insn-0060e37c) · [`0060e3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e2f4.md#insn-0060e3a8)
- 新版 [`0060e360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e304.md#insn-0060e360) · [`0060e38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e304.md#insn-0060e38c) · [`0060e3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e304.md#insn-0060e3b8)

~~~diff
- 0060e350 ["INT_ADD", "register:40f0:8", ["const:60e350:8", "const:4:8"]]
- 0060e350 ["CALL", null, ["callee:0043be90:8"]]
+ 0060e360 ["INT_ADD", "register:40f0:8", ["const:60e360:8", "const:4:8"]]
+ 0060e360 ["CALL", null, ["callee:0043be90:8"]]
- 0060e350 bytes ccb6f897
+ 0060e360 bytes ccb6f897
- 0060e37c ["INT_ADD", "register:40f0:8", ["const:60e37c:8", "const:4:8"]]
- 0060e37c ["CALL", null, ["callee:0043be90:8"]]
+ 0060e38c ["INT_ADD", "register:40f0:8", ["const:60e38c:8", "const:4:8"]]
+ 0060e38c ["CALL", null, ["callee:0043be90:8"]]
- 0060e37c bytes c1b6f897
+ 0060e38c bytes c1b6f897
- 0060e3a8 ["INT_ADD", "register:40f0:8", ["const:60e3a8:8", "const:4:8"]]
- 0060e3a8 ["CALL", null, ["callee:0043be90:8"]]
+ 0060e3b8 ["INT_ADD", "register:40f0:8", ["const:60e3b8:8", "const:4:8"]]
+ 0060e3b8 ["CALL", null, ["callee:0043be90:8"]]
- 0060e3a8 bytes b6b6f897
+ 0060e3b8 bytes b6b6f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f0df85804fc740674660b3437049a9b"></a>

### [`0061024c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061024c.md) → [`0061025c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061025c.md) FUN_0061025c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0060ac90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060a/0060ac90.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0061f000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061f/0061f000.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0060aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060a/0060aca0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0061f010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061f/0061f010.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006102b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061024c.md#insn-006102b8) · [`006102e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061024c.md#insn-006102e4) · [`00610310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061024c.md#insn-00610310)
- 新版 [`006102c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061025c.md#insn-006102c8) · [`006102f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061025c.md#insn-006102f4) · [`00610320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061025c.md#insn-00610320)

~~~diff
- 006102b8 ["INT_ADD", "register:40f0:8", ["const:6102b8:8", "const:4:8"]]
- 006102b8 ["CALL", null, ["callee:0043be90:8"]]
+ 006102c8 ["INT_ADD", "register:40f0:8", ["const:6102c8:8", "const:4:8"]]
+ 006102c8 ["CALL", null, ["callee:0043be90:8"]]
- 006102b8 bytes f2aef897
+ 006102c8 bytes f2aef897
- 006102e4 ["INT_ADD", "register:40f0:8", ["const:6102e4:8", "const:4:8"]]
- 006102e4 ["CALL", null, ["callee:0043be90:8"]]
+ 006102f4 ["INT_ADD", "register:40f0:8", ["const:6102f4:8", "const:4:8"]]
+ 006102f4 ["CALL", null, ["callee:0043be90:8"]]
- 006102e4 bytes e7aef897
+ 006102f4 bytes e7aef897
- 00610310 ["INT_ADD", "register:40f0:8", ["const:610310:8", "const:4:8"]]
- 00610310 ["CALL", null, ["callee:0043be90:8"]]
+ 00610320 ["INT_ADD", "register:40f0:8", ["const:610320:8", "const:4:8"]]
+ 00610320 ["CALL", null, ["callee:0043be90:8"]]
- 00610310 bytes dcaef897
+ 00610320 bytes dcaef897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2439b5e31544905285ac11e79a105c6c"></a>

### [`0061042c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061042c.md) → [`0061043c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061043c.md) FUN_0061043c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0060ac90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060a/0060ac90.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00621120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00621/00621120.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0060aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060a/0060aca0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00621130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00621/00621130.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006104a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061042c.md#insn-006104a0) · [`006104cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061042c.md#insn-006104cc) · [`006104f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061042c.md#insn-006104f8)
- 新版 [`006104b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061043c.md#insn-006104b0) · [`006104dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061043c.md#insn-006104dc) · [`00610508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061043c.md#insn-00610508)

~~~diff
- 006104a0 ["INT_ADD", "register:40f0:8", ["const:6104a0:8", "const:4:8"]]
- 006104a0 ["CALL", null, ["callee:0043be90:8"]]
+ 006104b0 ["INT_ADD", "register:40f0:8", ["const:6104b0:8", "const:4:8"]]
+ 006104b0 ["CALL", null, ["callee:0043be90:8"]]
- 006104a0 bytes 78aef897
+ 006104b0 bytes 78aef897
- 006104cc ["INT_ADD", "register:40f0:8", ["const:6104cc:8", "const:4:8"]]
- 006104cc ["CALL", null, ["callee:0043be90:8"]]
+ 006104dc ["INT_ADD", "register:40f0:8", ["const:6104dc:8", "const:4:8"]]
+ 006104dc ["CALL", null, ["callee:0043be90:8"]]
- 006104cc bytes 6daef897
+ 006104dc bytes 6daef897
- 006104f8 ["INT_ADD", "register:40f0:8", ["const:6104f8:8", "const:4:8"]]
- 006104f8 ["CALL", null, ["callee:0043be90:8"]]
+ 00610508 ["INT_ADD", "register:40f0:8", ["const:610508:8", "const:4:8"]]
+ 00610508 ["CALL", null, ["callee:0043be90:8"]]
- 006104f8 bytes 62aef897
+ 00610508 bytes 62aef897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e47b25a116e6a1df3c7aaa076f7a92a"></a>

### [`0061061c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061061c.md) → [`0061062c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061062c.md) FUN_0061062c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0060ac90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060a/0060ac90.md) [`006e6178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e6/006e6178.md) [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 3件 [`0060aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060a/0060aca0.md) [`006e6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e6/006e6184.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00610640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061061c.md#insn-00610640) · [`00610688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061061c.md#insn-00610688) · [`006106a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061061c.md#insn-006106a8)
- 新版 [`00610650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061062c.md#insn-00610650) · [`00610698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061062c.md#insn-00610698) · [`006106b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061062c.md#insn-006106b8)

~~~diff
- 00610640 ["INT_ADD", "register:40f0:8", ["const:610640:8", "const:4:8"]]
- 00610640 ["CALL", null, ["callee:00c59310:8"]]
+ 00610650 ["INT_ADD", "register:40f0:8", ["const:610650:8", "const:4:8"]]
+ 00610650 ["CALL", null, ["callee:00c59310:8"]]
- 00610640 bytes 90221994
+ 00610650 bytes 30231994
- 00610688 ["INT_ADD", "register:40f0:8", ["const:610688:8", "const:4:8"]]
- 00610688 ["CALL", null, ["callee:00c591c0:8"]]
+ 00610698 ["INT_ADD", "register:40f0:8", ["const:610698:8", "const:4:8"]]
+ 00610698 ["CALL", null, ["callee:00c591c0:8"]]
- 00610688 bytes 2a221994
+ 00610698 bytes ca221994
- 006106a8 ["INT_ADD", "register:40f0:8", ["const:6106a8:8", "const:4:8"]]
- 006106a8 ["CALL", null, ["callee:00c59270:8"]]
+ 006106b8 ["INT_ADD", "register:40f0:8", ["const:6106b8:8", "const:4:8"]]
+ 006106b8 ["CALL", null, ["callee:00c59270:8"]]
- 006106a8 bytes 4e221994
+ 006106b8 bytes ee221994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc4cd7594a385828fb3f60eb0b430e96"></a>

### [`006106e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006106e4.md) → [`006106f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006106f4.md) FUN_006106f4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0060ac90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060a/0060ac90.md) [`006e6178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e6/006e6178.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 2件 [`0060aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060a/0060aca0.md) [`006e6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e6/006e6184.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00610708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006106e4.md#insn-00610708) · [`00610750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006106e4.md#insn-00610750) · [`00610770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006106e4.md#insn-00610770)
- 新版 [`00610718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006106f4.md#insn-00610718) · [`00610760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006106f4.md#insn-00610760) · [`00610780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006106f4.md#insn-00610780)

~~~diff
- 00610708 ["INT_ADD", "register:40f0:8", ["const:610708:8", "const:4:8"]]
- 00610708 ["CALL", null, ["callee:00c59310:8"]]
+ 00610718 ["INT_ADD", "register:40f0:8", ["const:610718:8", "const:4:8"]]
+ 00610718 ["CALL", null, ["callee:00c59310:8"]]
- 00610708 bytes 5e221994
+ 00610718 bytes fe221994
- 00610750 ["INT_ADD", "register:40f0:8", ["const:610750:8", "const:4:8"]]
- 00610750 ["CALL", null, ["callee:00c591c0:8"]]
+ 00610760 ["INT_ADD", "register:40f0:8", ["const:610760:8", "const:4:8"]]
+ 00610760 ["CALL", null, ["callee:00c591c0:8"]]
- 00610750 bytes f8211994
+ 00610760 bytes 98221994
- 00610770 ["INT_ADD", "register:40f0:8", ["const:610770:8", "const:4:8"]]
- 00610770 ["CALL", null, ["callee:00c59270:8"]]
+ 00610780 ["INT_ADD", "register:40f0:8", ["const:610780:8", "const:4:8"]]
+ 00610780 ["CALL", null, ["callee:00c59270:8"]]
- 00610770 bytes 1c221994
+ 00610780 bytes bc221994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-92df0c9d23732cb9176795443de84ca1"></a>

### [`00611fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00611/00611fcc.md) → [`00611fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00611/00611fdc.md) FUN_00611fdc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006107ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006107ac.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00623a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00623/00623a68.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`006107bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00623a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00623/00623a78.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00612028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00611/00611fcc.md#insn-00612028) · [`0061203c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00611/00611fcc.md#insn-0061203c) · [`00612070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00611/00611fcc.md#insn-00612070)
- 新版 [`00612038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00611/00611fdc.md#insn-00612038) · [`0061204c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00611/00611fdc.md#insn-0061204c) · [`00612080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00611/00611fdc.md#insn-00612080)

~~~diff
- 00612028 ["INT_ADD", "register:40f0:8", ["const:612028:8", "const:4:8"]]
- 00612028 ["CALL", null, ["callee:0043be90:8"]]
+ 00612038 ["INT_ADD", "register:40f0:8", ["const:612038:8", "const:4:8"]]
+ 00612038 ["CALL", null, ["callee:0043be90:8"]]
- 00612028 bytes 96a7f897
+ 00612038 bytes 96a7f897
- 0061203c ["INT_ADD", "register:40f0:8", ["const:61203c:8", "const:4:8"]]
- 0061203c ["CALL", null, ["callee:0043be90:8"]]
+ 0061204c ["INT_ADD", "register:40f0:8", ["const:61204c:8", "const:4:8"]]
+ 0061204c ["CALL", null, ["callee:0043be90:8"]]
- 0061203c bytes 91a7f897
+ 0061204c bytes 91a7f897
- 00612070 ["INT_ADD", "register:40f0:8", ["const:612070:8", "const:4:8"]]
- 00612070 ["CALL", null, ["callee:00623a78:8"]]
+ 00612080 ["INT_ADD", "register:40f0:8", ["const:612080:8", "const:4:8"]]
+ 00612080 ["CALL", null, ["callee:00623a78:8"]]
- 00612070 bytes 7e460094
+ 00612080 bytes 7e460094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7201de3430b19b9462762a016779d741"></a>

### [`00612104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/00612104.md) → [`00612114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/00612114.md) FUN_00612114

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006107ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006107ac.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00624f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00624/00624f5c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`006107bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00624f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00624/00624f6c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0061216c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/00612104.md#insn-0061216c) · [`00612180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/00612104.md#insn-00612180) · [`006121b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/00612104.md#insn-006121b8)
- 新版 [`0061217c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/00612114.md#insn-0061217c) · [`00612190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/00612114.md#insn-00612190) · [`006121c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/00612114.md#insn-006121c8)

~~~diff
- 0061216c ["INT_ADD", "register:40f0:8", ["const:61216c:8", "const:4:8"]]
- 0061216c ["CALL", null, ["callee:0043be90:8"]]
+ 0061217c ["INT_ADD", "register:40f0:8", ["const:61217c:8", "const:4:8"]]
+ 0061217c ["CALL", null, ["callee:0043be90:8"]]
- 0061216c bytes 45a7f897
+ 0061217c bytes 45a7f897
- 00612180 ["INT_ADD", "register:40f0:8", ["const:612180:8", "const:4:8"]]
- 00612180 ["CALL", null, ["callee:0043be90:8"]]
+ 00612190 ["INT_ADD", "register:40f0:8", ["const:612190:8", "const:4:8"]]
+ 00612190 ["CALL", null, ["callee:0043be90:8"]]
- 00612180 bytes 40a7f897
+ 00612190 bytes 40a7f897
- 006121b8 ["INT_ADD", "register:40f0:8", ["const:6121b8:8", "const:4:8"]]
- 006121b8 ["CALL", null, ["callee:00624f6c:8"]]
+ 006121c8 ["INT_ADD", "register:40f0:8", ["const:6121c8:8", "const:4:8"]]
+ 006121c8 ["CALL", null, ["callee:00624f6c:8"]]
- 006121b8 bytes 694b0094
+ 006121c8 bytes 694b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-feaa481b93e38d7fb04d513179d79397"></a>

### [`00615b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615b38.md) → [`00615b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615b48.md) FUN_00615b48

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0060da14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060da14.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00628384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00628/00628384.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0060da24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060da24.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00628394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00628/00628394.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00615b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615b38.md#insn-00615b98) · [`00615bc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615b38.md#insn-00615bc4) · [`00615bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615b38.md#insn-00615bf0)
- 新版 [`00615ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615b48.md#insn-00615ba8) · [`00615bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615b48.md#insn-00615bd4) · [`00615c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615b48.md#insn-00615c00)

~~~diff
- 00615b98 ["INT_ADD", "register:40f0:8", ["const:615b98:8", "const:4:8"]]
- 00615b98 ["CALL", null, ["callee:0043be90:8"]]
+ 00615ba8 ["INT_ADD", "register:40f0:8", ["const:615ba8:8", "const:4:8"]]
+ 00615ba8 ["CALL", null, ["callee:0043be90:8"]]
- 00615b98 bytes ba98f897
+ 00615ba8 bytes ba98f897
- 00615bc4 ["INT_ADD", "register:40f0:8", ["const:615bc4:8", "const:4:8"]]
- 00615bc4 ["CALL", null, ["callee:0043be90:8"]]
+ 00615bd4 ["INT_ADD", "register:40f0:8", ["const:615bd4:8", "const:4:8"]]
+ 00615bd4 ["CALL", null, ["callee:0043be90:8"]]
- 00615bc4 bytes af98f897
+ 00615bd4 bytes af98f897
- 00615bf0 ["INT_ADD", "register:40f0:8", ["const:615bf0:8", "const:4:8"]]
- 00615bf0 ["CALL", null, ["callee:0043be90:8"]]
+ 00615c00 ["INT_ADD", "register:40f0:8", ["const:615c00:8", "const:4:8"]]
+ 00615c00 ["CALL", null, ["callee:0043be90:8"]]
- 00615bf0 bytes a498f897
+ 00615c00 bytes a498f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4574c89c03a3b72e04cb86b7d0d5125"></a>

### [`00615f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615f74.md) → [`00615f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615f84.md) FUN_00615f84

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0088d874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0088d/0088d874.md) [`00aa4e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aa4/00aa4e88.md) · 呼出先 1件 [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md)
- 新版 呼出元 2件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 1件 [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00615f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615f74.md#insn-00615f80)
- 新版 [`00615f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615f84.md#insn-00615f90)

~~~diff
- 00615f80 ["INT_ADD", "register:40f0:8", ["const:615f80:8", "const:4:8"]]
- 00615f80 ["CALL", null, ["callee:00c5bb60:8"]]
+ 00615f90 ["INT_ADD", "register:40f0:8", ["const:615f90:8", "const:4:8"]]
+ 00615f90 ["CALL", null, ["callee:00c5bb60:8"]]
- 00615f80 bytes 54161994
+ 00615f90 bytes f4161994
~~~


<a id="compare-95a4865e32edc21fc7b7dcbc991e7811"></a>

### [`00615f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615f90.md) → [`00615fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615fa0.md) FUN_00615fa0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`0074be58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0074b/0074be58.md) [`008154d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00815/008154d0.md) [`008e59a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008e5/008e59a0.md) [`009f7214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f7/009f7214.md) · 呼出先 5件 [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 5件 [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`0074be64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074b/0074be64.md) [`00815610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00815/00815610.md) [`008e5d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5d08.md) [`009f757c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f757c.md) · 呼出先 5件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00615fd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615f90.md#insn-00615fd4) · [`0061601c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615f90.md#insn-0061601c) · [`00616044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615f90.md#insn-00616044)
- 新版 [`00615fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615fa0.md#insn-00615fe4) · [`0061602c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615fa0.md#insn-0061602c) · [`00616054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615fa0.md#insn-00616054)

~~~diff
- 00615fd4 ["INT_ADD", "register:40f0:8", ["const:615fd4:8", "const:4:8"]]
- 00615fd4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00615fe4 ["INT_ADD", "register:40f0:8", ["const:615fe4:8", "const:4:8"]]
+ 00615fe4 ["CALL", null, ["callee:00c591e0:8"]]
- 00615fd4 bytes df0b1994
+ 00615fe4 bytes 7f0c1994
- 0061601c ["INT_ADD", "register:40f0:8", ["const:61601c:8", "const:4:8"]]
- 0061601c ["CALL", null, ["callee:00c591c0:8"]]
+ 0061602c ["INT_ADD", "register:40f0:8", ["const:61602c:8", "const:4:8"]]
+ 0061602c ["CALL", null, ["callee:00c591c0:8"]]
- 0061601c bytes c50b1994
+ 0061602c bytes 650c1994
- 00616044 ["INT_ADD", "register:40f0:8", ["const:616044:8", "const:4:8"]]
- 00616044 ["CALL", null, ["callee:00c59330:8"]]
+ 00616054 ["INT_ADD", "register:40f0:8", ["const:616054:8", "const:4:8"]]
+ 00616054 ["CALL", null, ["callee:00c59330:8"]]
- 00616044 bytes 170c1994
+ 00616054 bytes b70c1994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-482d30a8ec08a2441311efae8c5061bc"></a>

### [`006160c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006160c0.md) → [`006160d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006160d0.md) FUN_006160d0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`00605338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605338.md) [`00605644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md) [`006469a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00646/006469a0.md) [`00809a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00809/00809a38.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006162bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162bc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 10件 [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00605348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605348.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`006469b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00646/006469b0.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006162cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0061614c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006160c0.md#insn-0061614c) · [`00616204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006160c0.md#insn-00616204) · [`00616220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006160c0.md#insn-00616220)
- 新版 [`0061615c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006160d0.md#insn-0061615c) · [`00616214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006160d0.md#insn-00616214) · [`00616230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006160d0.md#insn-00616230)

~~~diff
- 0061614c ["INT_ADD", "register:40f0:8", ["const:61614c:8", "const:4:8"]]
- 0061614c ["CALL", null, ["callee:00c591c0:8"]]
+ 0061615c ["INT_ADD", "register:40f0:8", ["const:61615c:8", "const:4:8"]]
+ 0061615c ["CALL", null, ["callee:00c591c0:8"]]
- 0061614c bytes 790b1994
+ 0061615c bytes 190c1994
- 00616204 ["INT_ADD", "register:40f0:8", ["const:616204:8", "const:4:8"]]
- 00616204 ["CALL", null, ["callee:00c591e0:8"]]
+ 00616214 ["INT_ADD", "register:40f0:8", ["const:616214:8", "const:4:8"]]
+ 00616214 ["CALL", null, ["callee:00c591e0:8"]]
- 00616204 bytes 530b1994
+ 00616214 bytes f30b1994
- 00616220 ["INT_ADD", "register:40f0:8", ["const:616220:8", "const:4:8"]]
- 00616220 ["CALL", null, ["callee:00c591e0:8"]]
+ 00616230 ["INT_ADD", "register:40f0:8", ["const:616230:8", "const:4:8"]]
+ 00616230 ["CALL", null, ["callee:00c591e0:8"]]
- 00616220 bytes 4c0b1994
+ 00616230 bytes ec0b1994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e3204302b91168e59df29b6e3753fbb"></a>

### [`0061624c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/0061624c.md) → [`0061625c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/0061625c.md) FUN_0061625c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00616270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/0061624c.md#insn-00616270)
- 新版 [`00616280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/0061625c.md#insn-00616280)

~~~diff
- 00616270 ["INT_ADD", "register:40f0:8", ["const:616270:8", "const:4:8"]]
- 00616270 ["CALL", null, ["callee:00c591e0:8"]]
+ 00616280 ["INT_ADD", "register:40f0:8", ["const:616280:8", "const:4:8"]]
+ 00616280 ["CALL", null, ["callee:00c591e0:8"]]
- 00616270 bytes 380b1994
+ 00616280 bytes d80b1994
~~~


<a id="compare-77871a0c9ef1214514c5814f6ecde783"></a>

### [`006162d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162d0.md) → [`006162e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162e0.md) FUN_006162e0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 13件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`0063e100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063e/0063e100.md) [`00728508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00728/00728508.md) [`008cb33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008cb/008cb33c.md) [`008cb754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008cb/008cb754.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`006162bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162bc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 13件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`0063e110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063e/0063e110.md) [`00728514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728514.md) [`008cb6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cb/008cb6a4.md) [`008cbabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cb/008cbabc.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`006162cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0061637c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162d0.md#insn-0061637c) · [`006163c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162d0.md#insn-006163c8) · [`006163e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162d0.md#insn-006163e0)
- 新版 [`0061638c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162e0.md#insn-0061638c) · [`006163d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162e0.md#insn-006163d8) · [`006163f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162e0.md#insn-006163f0)

~~~diff
- 0061637c ["INT_ADD", "register:40f0:8", ["const:61637c:8", "const:4:8"]]
- 0061637c ["CALL", null, ["callee:00c591c0:8"]]
+ 0061638c ["INT_ADD", "register:40f0:8", ["const:61638c:8", "const:4:8"]]
+ 0061638c ["CALL", null, ["callee:00c591c0:8"]]
- 0061637c bytes ed0a1994
+ 0061638c bytes 8d0b1994
- 006163c8 ["INT_ADD", "register:40f0:8", ["const:6163c8:8", "const:4:8"]]
- 006163c8 ["CALL", null, ["callee:00c591c0:8"]]
+ 006163d8 ["INT_ADD", "register:40f0:8", ["const:6163d8:8", "const:4:8"]]
+ 006163d8 ["CALL", null, ["callee:00c591c0:8"]]
- 006163c8 bytes da0a1994
+ 006163d8 bytes 7a0b1994
- 006163e0 ["INT_ADD", "register:40f0:8", ["const:6163e0:8", "const:4:8"]]
- 006163e0 ["CALL", null, ["callee:00c59330:8"]]
+ 006163f0 ["INT_ADD", "register:40f0:8", ["const:6163f0:8", "const:4:8"]]
+ 006163f0 ["CALL", null, ["callee:00c59330:8"]]
- 006163e0 bytes 300b1994
+ 006163f0 bytes d00b1994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5a590a76697c6a14621d0d48bea06a4"></a>

### [`0061759c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061759c.md) → [`006175ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006175ac.md) FUN_006175ac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0060e2f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e2f4.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00617760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/00617760.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0060e304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e304.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00617770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617770.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006175f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061759c.md#insn-006175f8) · [`00617624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061759c.md#insn-00617624) · [`00617650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061759c.md#insn-00617650)
- 新版 [`00617608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006175ac.md#insn-00617608) · [`00617634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006175ac.md#insn-00617634) · [`00617660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006175ac.md#insn-00617660)

~~~diff
- 006175f8 ["INT_ADD", "register:40f0:8", ["const:6175f8:8", "const:4:8"]]
- 006175f8 ["CALL", null, ["callee:0043be90:8"]]
+ 00617608 ["INT_ADD", "register:40f0:8", ["const:617608:8", "const:4:8"]]
+ 00617608 ["CALL", null, ["callee:0043be90:8"]]
- 006175f8 bytes 2292f897
+ 00617608 bytes 2292f897
- 00617624 ["INT_ADD", "register:40f0:8", ["const:617624:8", "const:4:8"]]
- 00617624 ["CALL", null, ["callee:0043be90:8"]]
+ 00617634 ["INT_ADD", "register:40f0:8", ["const:617634:8", "const:4:8"]]
+ 00617634 ["CALL", null, ["callee:0043be90:8"]]
- 00617624 bytes 1792f897
+ 00617634 bytes 1792f897
- 00617650 ["INT_ADD", "register:40f0:8", ["const:617650:8", "const:4:8"]]
- 00617650 ["CALL", null, ["callee:0043be90:8"]]
+ 00617660 ["INT_ADD", "register:40f0:8", ["const:617660:8", "const:4:8"]]
+ 00617660 ["CALL", null, ["callee:0043be90:8"]]
- 00617650 bytes 0c92f897
+ 00617660 bytes 0c92f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c9d4beb36a68e65303d9adf038d4cf6"></a>

### [`0061a068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a068.md) → [`0061a078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a078.md) FUN_0061a078

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006185f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/006185f0.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0061a538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a538.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00618600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0061a548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a548.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0061a0c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a068.md#insn-0061a0c8) · [`0061a0f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a068.md#insn-0061a0f4) · [`0061a120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a068.md#insn-0061a120)
- 新版 [`0061a0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a078.md#insn-0061a0d8) · [`0061a104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a078.md#insn-0061a104) · [`0061a130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a078.md#insn-0061a130)

~~~diff
- 0061a0c8 ["INT_ADD", "register:40f0:8", ["const:61a0c8:8", "const:4:8"]]
- 0061a0c8 ["CALL", null, ["callee:0043be90:8"]]
+ 0061a0d8 ["INT_ADD", "register:40f0:8", ["const:61a0d8:8", "const:4:8"]]
+ 0061a0d8 ["CALL", null, ["callee:0043be90:8"]]
- 0061a0c8 bytes 6e87f897
+ 0061a0d8 bytes 6e87f897
- 0061a0f4 ["INT_ADD", "register:40f0:8", ["const:61a0f4:8", "const:4:8"]]
- 0061a0f4 ["CALL", null, ["callee:0043be90:8"]]
+ 0061a104 ["INT_ADD", "register:40f0:8", ["const:61a104:8", "const:4:8"]]
+ 0061a104 ["CALL", null, ["callee:0043be90:8"]]
- 0061a0f4 bytes 6387f897
+ 0061a104 bytes 6387f897
- 0061a120 ["INT_ADD", "register:40f0:8", ["const:61a120:8", "const:4:8"]]
- 0061a120 ["CALL", null, ["callee:0043be90:8"]]
+ 0061a130 ["INT_ADD", "register:40f0:8", ["const:61a130:8", "const:4:8"]]
+ 0061a130 ["CALL", null, ["callee:0043be90:8"]]
- 0061a120 bytes 5887f897
+ 0061a130 bytes 5887f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-adc737f1c908f02f8731c10164f37415"></a>

### [`0061a230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a230.md) → [`0061a240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a240.md) FUN_0061a240

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`006185f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/006185f0.md) [`006a78c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a7/006a78c8.md) [`0083012c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00830/0083012c.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0061bd8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bd8c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`00618600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md) [`006a78d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a7/006a78d8.md) [`00830284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00830/00830284.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0061bd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bd9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0061a290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a230.md#insn-0061a290) · [`0061a2bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a230.md#insn-0061a2bc) · [`0061a2e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a230.md#insn-0061a2e8)
- 新版 [`0061a2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a240.md#insn-0061a2a0) · [`0061a2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a240.md#insn-0061a2cc) · [`0061a2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a240.md#insn-0061a2f8)

~~~diff
- 0061a290 ["INT_ADD", "register:40f0:8", ["const:61a290:8", "const:4:8"]]
- 0061a290 ["CALL", null, ["callee:0043be90:8"]]
+ 0061a2a0 ["INT_ADD", "register:40f0:8", ["const:61a2a0:8", "const:4:8"]]
+ 0061a2a0 ["CALL", null, ["callee:0043be90:8"]]
- 0061a290 bytes fc86f897
+ 0061a2a0 bytes fc86f897
- 0061a2bc ["INT_ADD", "register:40f0:8", ["const:61a2bc:8", "const:4:8"]]
- 0061a2bc ["CALL", null, ["callee:0043be90:8"]]
+ 0061a2cc ["INT_ADD", "register:40f0:8", ["const:61a2cc:8", "const:4:8"]]
+ 0061a2cc ["CALL", null, ["callee:0043be90:8"]]
- 0061a2bc bytes f186f897
+ 0061a2cc bytes f186f897
- 0061a2e8 ["INT_ADD", "register:40f0:8", ["const:61a2e8:8", "const:4:8"]]
- 0061a2e8 ["CALL", null, ["callee:0043be90:8"]]
+ 0061a2f8 ["INT_ADD", "register:40f0:8", ["const:61a2f8:8", "const:4:8"]]
+ 0061a2f8 ["CALL", null, ["callee:0043be90:8"]]
- 0061a2e8 bytes e686f897
+ 0061a2f8 bytes e686f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82b3cf1cb7cb307574c19848e6a3cfb7"></a>

### [`0061a4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a4bc.md) → [`0061a4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a4cc.md) FUN_0061a4cc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0058fee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fee0.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0058fef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fef0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0061a4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a4bc.md#insn-0061a4e0) · [`0061a4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a4bc.md#insn-0061a4f0) · [`0061a4fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a4bc.md#insn-0061a4fc)
- 新版 [`0061a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a4cc.md#insn-0061a4f0) · [`0061a500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a4cc.md#insn-0061a500) · [`0061a50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a4cc.md#insn-0061a50c)

~~~diff
- 0061a4e0 ["INT_ADD", "register:40f0:8", ["const:61a4e0:8", "const:4:8"]]
- 0061a4e0 ["CALL", null, ["callee:0058fef0:8"]]
+ 0061a4f0 ["INT_ADD", "register:40f0:8", ["const:61a4f0:8", "const:4:8"]]
+ 0061a4f0 ["CALL", null, ["callee:0058fef0:8"]]
- 0061a4e0 bytes 80d6fd97
+ 0061a4f0 bytes 80d6fd97
- 0061a4f0 ["INT_ADD", "register:40f0:8", ["const:61a4f0:8", "const:4:8"]]
- 0061a4f0 ["CALL", null, ["callee:00852654:8"]]
+ 0061a500 ["INT_ADD", "register:40f0:8", ["const:61a500:8", "const:4:8"]]
+ 0061a500 ["CALL", null, ["callee:00852654:8"]]
- 0061a4f0 bytes 03e00894
+ 0061a500 bytes 55e00894
- 0061a4fc ["COPY", "register:0:8", ["register:4040:8"]]
- 0061a4fc ["INT_ADD", "register:40f0:8", ["const:61a4fc:8", "const:4:8"]]
- 0061a4fc ["CALLIND", null, ["register:0:8"]]
+ 0061a50c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0061a50c ["INT_ADD", "register:40f0:8", ["const:61a50c:8", "const:4:8"]]
+ 0061a50c ["CALLIND", null, ["register:0:8"]]
- 0061a4fc bytes 00013fd6
+ 0061a50c bytes 00013fd6
~~~


<a id="compare-bf40bf9dbbb6a3dbc053624157e502e7"></a>

### [`0061a538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a538.md) → [`0061a548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a548.md) FUN_0061a548

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0061a068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a068.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0061a704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a704.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0061a078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a078.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0061a714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a714.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0061a598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a538.md#insn-0061a598) · [`0061a5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a538.md#insn-0061a5c4) · [`0061a5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a538.md#insn-0061a5f0)
- 新版 [`0061a5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a548.md#insn-0061a5a8) · [`0061a5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a548.md#insn-0061a5d4) · [`0061a600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a548.md#insn-0061a600)

~~~diff
- 0061a598 ["INT_ADD", "register:40f0:8", ["const:61a598:8", "const:4:8"]]
- 0061a598 ["CALL", null, ["callee:0043be90:8"]]
+ 0061a5a8 ["INT_ADD", "register:40f0:8", ["const:61a5a8:8", "const:4:8"]]
+ 0061a5a8 ["CALL", null, ["callee:0043be90:8"]]
- 0061a598 bytes 3a86f897
+ 0061a5a8 bytes 3a86f897
- 0061a5c4 ["INT_ADD", "register:40f0:8", ["const:61a5c4:8", "const:4:8"]]
- 0061a5c4 ["CALL", null, ["callee:0043be90:8"]]
+ 0061a5d4 ["INT_ADD", "register:40f0:8", ["const:61a5d4:8", "const:4:8"]]
+ 0061a5d4 ["CALL", null, ["callee:0043be90:8"]]
- 0061a5c4 bytes 2f86f897
+ 0061a5d4 bytes 2f86f897
- 0061a5f0 ["INT_ADD", "register:40f0:8", ["const:61a5f0:8", "const:4:8"]]
- 0061a5f0 ["CALL", null, ["callee:0043be90:8"]]
+ 0061a600 ["INT_ADD", "register:40f0:8", ["const:61a600:8", "const:4:8"]]
+ 0061a600 ["CALL", null, ["callee:0043be90:8"]]
- 0061a5f0 bytes 2486f897
+ 0061a600 bytes 2486f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95356df432ab4a9c9dc08356d0878aaf"></a>

### [`0061bd8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bd8c.md) → [`0061bd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bd9c.md) FUN_0061bd9c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0061a230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a230.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0061bfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bfc0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0061a240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a240.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0061bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bfd0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0061bdec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bd8c.md#insn-0061bdec) · [`0061be18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bd8c.md#insn-0061be18) · [`0061be44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bd8c.md#insn-0061be44)
- 新版 [`0061bdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bd9c.md#insn-0061bdfc) · [`0061be28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bd9c.md#insn-0061be28) · [`0061be54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bd9c.md#insn-0061be54)

~~~diff
- 0061bdec ["INT_ADD", "register:40f0:8", ["const:61bdec:8", "const:4:8"]]
- 0061bdec ["CALL", null, ["callee:0043be90:8"]]
+ 0061bdfc ["INT_ADD", "register:40f0:8", ["const:61bdfc:8", "const:4:8"]]
+ 0061bdfc ["CALL", null, ["callee:0043be90:8"]]
- 0061bdec bytes 2580f897
+ 0061bdfc bytes 2580f897
- 0061be18 ["INT_ADD", "register:40f0:8", ["const:61be18:8", "const:4:8"]]
- 0061be18 ["CALL", null, ["callee:0043be90:8"]]
+ 0061be28 ["INT_ADD", "register:40f0:8", ["const:61be28:8", "const:4:8"]]
+ 0061be28 ["CALL", null, ["callee:0043be90:8"]]
- 0061be18 bytes 1a80f897
+ 0061be28 bytes 1a80f897
- 0061be44 ["INT_ADD", "register:40f0:8", ["const:61be44:8", "const:4:8"]]
- 0061be44 ["CALL", null, ["callee:0043be90:8"]]
+ 0061be54 ["INT_ADD", "register:40f0:8", ["const:61be54:8", "const:4:8"]]
+ 0061be54 ["CALL", null, ["callee:0043be90:8"]]
- 0061be44 bytes 0f80f897
+ 0061be54 bytes 0f80f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f53e55350579d12545aad494b76811b4"></a>

### [`0061f000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061f/0061f000.md) → [`0061f010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061f/0061f010.md) FUN_0061f010

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0061024c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061024c.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0061f1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061f/0061f1e4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0061025c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061025c.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0061f1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061f/0061f1f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0061f06c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061f/0061f000.md#insn-0061f06c) · [`0061f098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061f/0061f000.md#insn-0061f098) · [`0061f0c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061f/0061f000.md#insn-0061f0c4)
- 新版 [`0061f07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061f/0061f010.md#insn-0061f07c) · [`0061f0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061f/0061f010.md#insn-0061f0a8) · [`0061f0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061f/0061f010.md#insn-0061f0d4)

~~~diff
- 0061f06c ["INT_ADD", "register:40f0:8", ["const:61f06c:8", "const:4:8"]]
- 0061f06c ["CALL", null, ["callee:0043be90:8"]]
+ 0061f07c ["INT_ADD", "register:40f0:8", ["const:61f07c:8", "const:4:8"]]
+ 0061f07c ["CALL", null, ["callee:0043be90:8"]]
- 0061f06c bytes 8573f897
+ 0061f07c bytes 8573f897
- 0061f098 ["INT_ADD", "register:40f0:8", ["const:61f098:8", "const:4:8"]]
- 0061f098 ["CALL", null, ["callee:0043be90:8"]]
+ 0061f0a8 ["INT_ADD", "register:40f0:8", ["const:61f0a8:8", "const:4:8"]]
+ 0061f0a8 ["CALL", null, ["callee:0043be90:8"]]
- 0061f098 bytes 7a73f897
+ 0061f0a8 bytes 7a73f897
- 0061f0c4 ["INT_ADD", "register:40f0:8", ["const:61f0c4:8", "const:4:8"]]
- 0061f0c4 ["CALL", null, ["callee:0043be90:8"]]
+ 0061f0d4 ["INT_ADD", "register:40f0:8", ["const:61f0d4:8", "const:4:8"]]
+ 0061f0d4 ["CALL", null, ["callee:0043be90:8"]]
- 0061f0c4 bytes 6f73f897
+ 0061f0d4 bytes 6f73f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1630fbe96153d2dbde5b298b739ba33"></a>

### [`00621120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00621/00621120.md) → [`00621130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00621/00621130.md) FUN_00621130

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0061042c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/0061042c.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00621314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00621/00621314.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0061043c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/0061043c.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00621324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00621/00621324.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00621194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00621/00621120.md#insn-00621194) · [`006211c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00621/00621120.md#insn-006211c0) · [`006211ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00621/00621120.md#insn-006211ec)
- 新版 [`006211a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00621/00621130.md#insn-006211a4) · [`006211d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00621/00621130.md#insn-006211d0) · [`006211fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00621/00621130.md#insn-006211fc)

~~~diff
- 00621194 ["INT_ADD", "register:40f0:8", ["const:621194:8", "const:4:8"]]
- 00621194 ["CALL", null, ["callee:0043be90:8"]]
+ 006211a4 ["INT_ADD", "register:40f0:8", ["const:6211a4:8", "const:4:8"]]
+ 006211a4 ["CALL", null, ["callee:0043be90:8"]]
- 00621194 bytes 3b6bf897
+ 006211a4 bytes 3b6bf897
- 006211c0 ["INT_ADD", "register:40f0:8", ["const:6211c0:8", "const:4:8"]]
- 006211c0 ["CALL", null, ["callee:0043be90:8"]]
+ 006211d0 ["INT_ADD", "register:40f0:8", ["const:6211d0:8", "const:4:8"]]
+ 006211d0 ["CALL", null, ["callee:0043be90:8"]]
- 006211c0 bytes 306bf897
+ 006211d0 bytes 306bf897
- 006211ec ["INT_ADD", "register:40f0:8", ["const:6211ec:8", "const:4:8"]]
- 006211ec ["CALL", null, ["callee:0043be90:8"]]
+ 006211fc ["INT_ADD", "register:40f0:8", ["const:6211fc:8", "const:4:8"]]
+ 006211fc ["CALL", null, ["callee:0043be90:8"]]
- 006211ec bytes 256bf897
+ 006211fc bytes 256bf897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-041c2a7db89a589a2fd575e765d83625"></a>

### [`00624f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00624/00624f5c.md) → [`00624f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00624/00624f6c.md) FUN_00624f6c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00612104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/00612104.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`006250ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00625/006250ac.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00612114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/00612114.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`006250bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00625/006250bc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00624fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00624/00624f5c.md#insn-00624fc4) · [`00624fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00624/00624f5c.md#insn-00624fd8) · [`00625014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00624/00624f5c.md#insn-00625014)
- 新版 [`00624fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00624/00624f6c.md#insn-00624fd4) · [`00624fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00624/00624f6c.md#insn-00624fe8) · [`00625024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00624/00624f6c.md#insn-00625024)

~~~diff
- 00624fc4 ["INT_ADD", "register:40f0:8", ["const:624fc4:8", "const:4:8"]]
- 00624fc4 ["CALL", null, ["callee:0043be90:8"]]
+ 00624fd4 ["INT_ADD", "register:40f0:8", ["const:624fd4:8", "const:4:8"]]
+ 00624fd4 ["CALL", null, ["callee:0043be90:8"]]
- 00624fc4 bytes af5bf897
+ 00624fd4 bytes af5bf897
- 00624fd8 ["INT_ADD", "register:40f0:8", ["const:624fd8:8", "const:4:8"]]
- 00624fd8 ["CALL", null, ["callee:0043be90:8"]]
+ 00624fe8 ["INT_ADD", "register:40f0:8", ["const:624fe8:8", "const:4:8"]]
+ 00624fe8 ["CALL", null, ["callee:0043be90:8"]]
- 00624fd8 bytes aa5bf897
+ 00624fe8 bytes aa5bf897
- 00625014 ["INT_ADD", "register:40f0:8", ["const:625014:8", "const:4:8"]]
- 00625014 ["CALL", null, ["callee:006250bc:8"]]
+ 00625024 ["INT_ADD", "register:40f0:8", ["const:625024:8", "const:4:8"]]
+ 00625024 ["CALL", null, ["callee:006250bc:8"]]
- 00625014 bytes 26000094
+ 00625024 bytes 26000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a776b4a05a5014f8e0b68d7fc02a43ca"></a>

### [`00628384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00628/00628384.md) → [`00628394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00628/00628394.md) FUN_00628394

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00615b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615b38.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00628550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00628/00628550.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00615b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615b48.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00628560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00628/00628560.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006283e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00628/00628384.md#insn-006283e4) · [`00628410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00628/00628384.md#insn-00628410) · [`0062843c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00628/00628384.md#insn-0062843c)
- 新版 [`006283f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00628/00628394.md#insn-006283f4) · [`00628420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00628/00628394.md#insn-00628420) · [`0062844c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00628/00628394.md#insn-0062844c)

~~~diff
- 006283e4 ["INT_ADD", "register:40f0:8", ["const:6283e4:8", "const:4:8"]]
- 006283e4 ["CALL", null, ["callee:0043be90:8"]]
+ 006283f4 ["INT_ADD", "register:40f0:8", ["const:6283f4:8", "const:4:8"]]
+ 006283f4 ["CALL", null, ["callee:0043be90:8"]]
- 006283e4 bytes a74ef897
+ 006283f4 bytes a74ef897
- 00628410 ["INT_ADD", "register:40f0:8", ["const:628410:8", "const:4:8"]]
- 00628410 ["CALL", null, ["callee:0043be90:8"]]
+ 00628420 ["INT_ADD", "register:40f0:8", ["const:628420:8", "const:4:8"]]
+ 00628420 ["CALL", null, ["callee:0043be90:8"]]
- 00628410 bytes 9c4ef897
+ 00628420 bytes 9c4ef897
- 0062843c ["INT_ADD", "register:40f0:8", ["const:62843c:8", "const:4:8"]]
- 0062843c ["CALL", null, ["callee:0043be90:8"]]
+ 0062844c ["INT_ADD", "register:40f0:8", ["const:62844c:8", "const:4:8"]]
+ 0062844c ["CALL", null, ["callee:0043be90:8"]]
- 0062843c bytes 914ef897
+ 0062844c bytes 914ef897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf608aa4b5d76612fd640ed898dd3571"></a>

### [`00629f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f50.md) → [`00629f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f60.md) FUN_00629f60

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006bc0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bc/006bc0a0.md) · 呼出先 2件 [`0062d7b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d7b8.md) [`0063169c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/0063169c.md)
- 新版 呼出元 1件 [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) · 呼出先 2件 [`0062d7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d7c8.md) [`006316ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/006316ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00629f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f50.md#insn-00629f64)
- 新版 [`00629f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f60.md#insn-00629f74)

~~~diff
- 00629f64 ["INT_ADD", "register:40f0:8", ["const:629f64:8", "const:4:8"]]
- 00629f64 ["CALL", null, ["callee:0062d7c8:8"]]
+ 00629f74 ["INT_ADD", "register:40f0:8", ["const:629f74:8", "const:4:8"]]
+ 00629f74 ["CALL", null, ["callee:0062d7c8:8"]]
- 00629f64 bytes 150e0094
+ 00629f74 bytes 150e0094
~~~


<a id="compare-80a79ff04f14af2ff2e418d18add2017"></a>

### [`00629f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f78.md) → [`00629f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f88.md) FUN_00629f88

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0062a5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a5b4.md) · 呼出先 6件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0062a850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a850.md) [`0062d524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d524.md) [`0062e590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e590.md) [`0063169c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/0063169c.md)
- 新版 呼出元 1件 [`0062a5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a5c4.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0062a860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a860.md) [`0062d534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d534.md) [`0062e5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e5a0.md) [`006316ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/006316ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00629fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f78.md#insn-00629fa0) · [`00629fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f78.md#insn-00629fa8) · [`00629fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f78.md#insn-00629fb0)
- 新版 [`00629fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f88.md#insn-00629fb0) · [`00629fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f88.md#insn-00629fb8) · [`00629fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f88.md#insn-00629fc0)

~~~diff
- 00629fa0 ["INT_ADD", "register:40f0:8", ["const:629fa0:8", "const:4:8"]]
- 00629fa0 ["CALL", null, ["callee:006316ac:8"]]
+ 00629fb0 ["INT_ADD", "register:40f0:8", ["const:629fb0:8", "const:4:8"]]
+ 00629fb0 ["CALL", null, ["callee:006316ac:8"]]
- 00629fa0 bytes bf1d0094
+ 00629fb0 bytes bf1d0094
- 00629fa8 ["INT_ADD", "register:40f0:8", ["const:629fa8:8", "const:4:8"]]
- 00629fa8 ["CALL", null, ["callee:0062e5a0:8"]]
+ 00629fb8 ["INT_ADD", "register:40f0:8", ["const:629fb8:8", "const:4:8"]]
+ 00629fb8 ["CALL", null, ["callee:0062e5a0:8"]]
- 00629fa8 bytes 7a110094
+ 00629fb8 bytes 7a110094
- 00629fb0 ["INT_ADD", "register:40f0:8", ["const:629fb0:8", "const:4:8"]]
- 00629fb0 ["CALL", null, ["callee:0062d534:8"]]
+ 00629fc0 ["INT_ADD", "register:40f0:8", ["const:629fc0:8", "const:4:8"]]
+ 00629fc0 ["CALL", null, ["callee:0062d534:8"]]
- 00629fb0 bytes 5d0d0094
+ 00629fc0 bytes 5d0d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55fe89bb0ac150475a128763995fd662"></a>

### [`0062a0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a0d8.md) → [`0062a0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a0e8.md) FUN_0062a0e8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0062a5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a5e0.md) · 呼出先 9件 [`0062d524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d524.md) [`0062d7b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d7b8.md) [`0062e590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e590.md) [`0062f0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062f0ec.md) [`0063160c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/0063160c.md)
- 新版 呼出元 1件 [`0062a5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a5f0.md) · 呼出先 9件 [`0062d534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d534.md) [`0062d7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d7c8.md) [`0062e5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e5a0.md) [`0062f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062f0fc.md) [`0063161c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/0063161c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062a120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a0d8.md#insn-0062a120) · [`0062a128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a0d8.md#insn-0062a128) · [`0062a130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a0d8.md#insn-0062a130)
- 新版 [`0062a130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a0e8.md#insn-0062a130) · [`0062a138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a0e8.md#insn-0062a138) · [`0062a140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a0e8.md#insn-0062a140)

~~~diff
- 0062a120 ["INT_ADD", "register:40f0:8", ["const:62a120:8", "const:4:8"]]
- 0062a120 ["CALL", null, ["callee:006316ac:8"]]
+ 0062a130 ["INT_ADD", "register:40f0:8", ["const:62a130:8", "const:4:8"]]
+ 0062a130 ["CALL", null, ["callee:006316ac:8"]]
- 0062a120 bytes 5f1d0094
+ 0062a130 bytes 5f1d0094
- 0062a128 ["INT_ADD", "register:40f0:8", ["const:62a128:8", "const:4:8"]]
- 0062a128 ["CALL", null, ["callee:0062e5a0:8"]]
+ 0062a138 ["INT_ADD", "register:40f0:8", ["const:62a138:8", "const:4:8"]]
+ 0062a138 ["CALL", null, ["callee:0062e5a0:8"]]
- 0062a128 bytes 1a110094
+ 0062a138 bytes 1a110094
- 0062a130 ["INT_ADD", "register:40f0:8", ["const:62a130:8", "const:4:8"]]
- 0062a130 ["CALL", null, ["callee:0062d534:8"]]
+ 0062a140 ["INT_ADD", "register:40f0:8", ["const:62a140:8", "const:4:8"]]
+ 0062a140 ["CALL", null, ["callee:0062d534:8"]]
- 0062a130 bytes fd0c0094
+ 0062a140 bytes fd0c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bbb2c6c159845b728e88dea115fb9ab"></a>

### [`0062a5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a5b4.md) → [`0062a5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a5c4.md) FUN_0062a5c4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) · 呼出先 3件 [`0043ecac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ecac.md) [`0043f798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043f/0043f798.md) [`00629f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f78.md)
- 新版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 3件 [`0043ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ecbc.md) [`0043f7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043f7a8.md) [`00629f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f88.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062a5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a5b4.md#insn-0062a5c4) · [`0062a5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a5b4.md#insn-0062a5c8)
- 新版 [`0062a5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a5c4.md#insn-0062a5d4) · [`0062a5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a5c4.md#insn-0062a5d8)

~~~diff
- 0062a5c4 ["INT_ADD", "register:40f0:8", ["const:62a5c4:8", "const:4:8"]]
- 0062a5c4 ["CALL", null, ["callee:0043ecbc:8"]]
+ 0062a5d4 ["INT_ADD", "register:40f0:8", ["const:62a5d4:8", "const:4:8"]]
+ 0062a5d4 ["CALL", null, ["callee:0043ecbc:8"]]
- 0062a5c4 bytes ba51f897
+ 0062a5d4 bytes ba51f897
- 0062a5c8 ["INT_ADD", "register:40f0:8", ["const:62a5c8:8", "const:4:8"]]
- 0062a5c8 ["CALL", null, ["callee:0043f7a8:8"]]
+ 0062a5d8 ["INT_ADD", "register:40f0:8", ["const:62a5d8:8", "const:4:8"]]
+ 0062a5d8 ["CALL", null, ["callee:0043f7a8:8"]]
- 0062a5c8 bytes 7454f897
+ 0062a5d8 bytes 7454f897
~~~


<a id="compare-971dcd69919d2c042ea4f03284bee8b3"></a>

### [`0062a850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a850.md) → [`0062a860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a860.md) FUN_0062a860

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00629f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f78.md) [`0062a850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a850.md) [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`00848afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848afc.md) · 呼出先 2件 [`0062a850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a850.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`00629f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f88.md) [`0062a860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a860.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`00848c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848c54.md) · 呼出先 2件 [`0062a860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a860.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062a870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a850.md#insn-0062a870) · [`0062a87c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a850.md#insn-0062a87c)
- 新版 [`0062a880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a860.md#insn-0062a880) · [`0062a88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a860.md#insn-0062a88c)

~~~diff
- 0062a870 ["INT_ADD", "register:40f0:8", ["const:62a870:8", "const:4:8"]]
- 0062a870 ["CALL", null, ["local:b0:8"]]
+ 0062a880 ["INT_ADD", "register:40f0:8", ["const:62a880:8", "const:4:8"]]
+ 0062a880 ["CALL", null, ["local:b0:8"]]
- 0062a870 bytes f8ffff97
+ 0062a880 bytes f8ffff97
- 0062a87c ["INT_ADD", "register:40f0:8", ["const:62a87c:8", "const:4:8"]]
- 0062a87c ["CALL", null, ["local:b0:8"]]
+ 0062a88c ["INT_ADD", "register:40f0:8", ["const:62a88c:8", "const:4:8"]]
+ 0062a88c ["CALL", null, ["local:b0:8"]]
- 0062a87c bytes f5ffff97
+ 0062a88c bytes f5ffff97
~~~


<a id="compare-17a5804b73a7134a0079ac2d703ba23e"></a>

### [`0062b8c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062b/0062b8c8.md) → [`0062b8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062b8d8.md) FUN_0062b8d8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0062f670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062f670.md) · 呼出先 13件 [`00467bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467bc0.md) [`004694a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004694a4.md) [`0048a2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048a2ac.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008b7da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7da0.md)
- 新版 呼出元 1件 [`0062f680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062f680.md) · 呼出先 13件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`004694b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004694b4.md) [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8108.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062b8f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062b/0062b8c8.md#insn-0062b8f4) · [`0062b904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062b/0062b8c8.md#insn-0062b904) · [`0062b928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062b/0062b8c8.md#insn-0062b928)
- 新版 [`0062b904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062b8d8.md#insn-0062b904) · [`0062b914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062b8d8.md#insn-0062b914) · [`0062b938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062b8d8.md#insn-0062b938)

~~~diff
- 0062b8f4 ["INT_ADD", "register:40f0:8", ["const:62b8f4:8", "const:4:8"]]
- 0062b8f4 ["CALL", null, ["callee:00467bd0:8"]]
+ 0062b904 ["INT_ADD", "register:40f0:8", ["const:62b904:8", "const:4:8"]]
+ 0062b904 ["CALL", null, ["callee:00467bd0:8"]]
- 0062b8f4 bytes b3f0f897
+ 0062b904 bytes b3f0f897
- 0062b904 ["INT_ADD", "register:40f0:8", ["const:62b904:8", "const:4:8"]]
- 0062b904 ["CALL", null, ["callee:00852654:8"]]
+ 0062b914 ["INT_ADD", "register:40f0:8", ["const:62b914:8", "const:4:8"]]
+ 0062b914 ["CALL", null, ["callee:00852654:8"]]
- 0062b904 bytes fe9a0894
+ 0062b914 bytes 509b0894
- 0062b928 ["INT_ADD", "register:40f0:8", ["const:62b928:8", "const:4:8"]]
- 0062b928 ["CALL", null, ["callee:00a84870:8"]]
+ 0062b938 ["INT_ADD", "register:40f0:8", ["const:62b938:8", "const:4:8"]]
+ 0062b938 ["CALL", null, ["callee:00a84870:8"]]
- 0062b928 bytes 31631194
+ 0062b938 bytes ce631194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1140ec062f1cabe03353d097b40ee51c"></a>

### [`0062be50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062b/0062be50.md) → [`0062be60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062be60.md) FUN_0062be60

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0062bb04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062b/0062bb04.md) [`0062d9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d9f0.md) [`006ed198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ed/006ed198.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`0091b294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0091b/0091b294.md) · 呼出先 7件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ff0.md)
- 新版 呼出元 5件 [`0062bb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062bb14.md) [`0062da00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062da00.md) [`006ed1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ed/006ed1a4.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`0091b5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091b5fc.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062be84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062b/0062be50.md#insn-0062be84) · [`0062bee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062b/0062be50.md#insn-0062bee8) · [`0062bf08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062b/0062be50.md#insn-0062bf08)
- 新版 [`0062be94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062be60.md#insn-0062be94) · [`0062bef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062be60.md#insn-0062bef8) · [`0062bf18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062be60.md#insn-0062bf18)

~~~diff
- 0062be84 ["INT_ADD", "register:40f0:8", ["const:62be84:8", "const:4:8"]]
- 0062be84 ["CALL", null, ["callee:00c59280:8"]]
+ 0062be94 ["INT_ADD", "register:40f0:8", ["const:62be94:8", "const:4:8"]]
+ 0062be94 ["CALL", null, ["callee:00c59280:8"]]
- 0062be84 bytes 5bb41894
+ 0062be94 bytes fbb41894
- 0062bee8 ["INT_ADD", "register:40f0:8", ["const:62bee8:8", "const:4:8"]]
- 0062bee8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0062bef8 ["INT_ADD", "register:40f0:8", ["const:62bef8:8", "const:4:8"]]
+ 0062bef8 ["CALL", null, ["callee:00c591c0:8"]]
- 0062bee8 bytes 12b41894
+ 0062bef8 bytes b2b41894
- 0062bf08 ["INT_ADD", "register:40f0:8", ["const:62bf08:8", "const:4:8"]]
- 0062bf08 ["CALL", null, ["callee:00c593c0:8"]]
+ 0062bf18 ["INT_ADD", "register:40f0:8", ["const:62bf18:8", "const:4:8"]]
+ 0062bf18 ["CALL", null, ["callee:00c593c0:8"]]
- 0062bf08 bytes 8ab41894
+ 0062bf18 bytes 2ab51894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5f2b2fa642dfea264f69cfa136ecfe8"></a>

### [`0062c00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062c00c.md) → [`0062c01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062c01c.md) FUN_0062c01c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0062f0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062f0ec.md) · 呼出先 7件 [`0046dcd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046dcd4.md) [`0046dda8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046dda8.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`0085ab50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085a/0085ab50.md) [`0085c2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c2b0.md)
- 新版 呼出元 1件 [`0062f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062f0fc.md) · 呼出先 7件 [`0046dce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046dce4.md) [`0046ddb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046ddb8.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0085aca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085a/0085aca8.md) [`0085c408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c408.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062c020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062c00c.md#insn-0062c020) · [`0062c024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062c00c.md#insn-0062c024) · [`0062c02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062c00c.md#insn-0062c02c)
- 新版 [`0062c030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062c01c.md#insn-0062c030) · [`0062c034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062c01c.md#insn-0062c034) · [`0062c03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062c01c.md#insn-0062c03c)

~~~diff
- 0062c020 ["INT_ADD", "register:40f0:8", ["const:62c020:8", "const:4:8"]]
- 0062c020 ["CALL", null, ["callee:00852654:8"]]
+ 0062c030 ["INT_ADD", "register:40f0:8", ["const:62c030:8", "const:4:8"]]
+ 0062c030 ["CALL", null, ["callee:00852654:8"]]
- 0062c020 bytes 37990894
+ 0062c030 bytes 89990894
- 0062c024 ["INT_ADD", "register:40f0:8", ["const:62c024:8", "const:4:8"]]
- 0062c024 ["CALL", null, ["callee:0085c430:8"]]
+ 0062c034 ["INT_ADD", "register:40f0:8", ["const:62c034:8", "const:4:8"]]
+ 0062c034 ["CALL", null, ["callee:0085c430:8"]]
- 0062c024 bytes adc00894
+ 0062c034 bytes ffc00894
- 0062c02c ["INT_ADD", "register:40f0:8", ["const:62c02c:8", "const:4:8"]]
- 0062c02c ["CALL", null, ["callee:00852654:8"]]
+ 0062c03c ["INT_ADD", "register:40f0:8", ["const:62c03c:8", "const:4:8"]]
+ 0062c03c ["CALL", null, ["callee:00852654:8"]]
- 0062c02c bytes 34990894
+ 0062c03c bytes 86990894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dad86f500b38cfe36b26acc66a0ee342"></a>

### [`0062c394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062c394.md) → [`0062c3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062c3a4.md) FUN_0062c3a4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0062cbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062cbe0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`0062cbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062cbf0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062c434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062c394.md#insn-0062c434)
- 新版 [`0062c444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062c3a4.md#insn-0062c444)

~~~diff
- 0062c434 ["INT_ADD", "register:40f0:8", ["const:62c434:8", "const:4:8"]]
- 0062c434 ["CALL", null, ["callee:00c59380:8"]]
+ 0062c444 ["INT_ADD", "register:40f0:8", ["const:62c444:8", "const:4:8"]]
+ 0062c444 ["CALL", null, ["callee:00c59380:8"]]
- 0062c434 bytes 2fb31894
+ 0062c444 bytes cfb31894
~~~


<a id="compare-f66e0b7e1daed2ecde0cef6e3d21339a"></a>

### [`0062cbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062cbe0.md) → [`0062cbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062cbf0.md) FUN_0062cbf0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0062f0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062f0ec.md) · 呼出先 16件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00540abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540abc.md)
- 新版 呼出元 1件 [`0062f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062f0fc.md) · 呼出先 16件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062cc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062cbe0.md#insn-0062cc50) · [`0062ccac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062cbe0.md#insn-0062ccac) · [`0062ccbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062cbe0.md#insn-0062ccbc)
- 新版 [`0062cc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062cbf0.md#insn-0062cc60) · [`0062ccbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062cbf0.md#insn-0062ccbc) · [`0062cccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062cbf0.md#insn-0062cccc)

~~~diff
- 0062cc50 ["INT_ADD", "register:40f0:8", ["const:62cc50:8", "const:4:8"]]
- 0062cc50 ["CALL", null, ["callee:00c591e0:8"]]
+ 0062cc60 ["INT_ADD", "register:40f0:8", ["const:62cc60:8", "const:4:8"]]
+ 0062cc60 ["CALL", null, ["callee:00c591e0:8"]]
- 0062cc50 bytes c0b01894
+ 0062cc60 bytes 60b11894
- 0062ccac ["INT_ADD", "register:40f0:8", ["const:62ccac:8", "const:4:8"]]
- 0062ccac ["CALL", null, ["callee:0043be90:8"]]
+ 0062ccbc ["INT_ADD", "register:40f0:8", ["const:62ccbc:8", "const:4:8"]]
+ 0062ccbc ["CALL", null, ["callee:0043be90:8"]]
- 0062ccac bytes 753cf897
+ 0062ccbc bytes 753cf897
- 0062ccbc ["INT_ADD", "register:40f0:8", ["const:62ccbc:8", "const:4:8"]]
- 0062ccbc ["CALL", null, ["callee:0062c3a4:8"]]
+ 0062cccc ["INT_ADD", "register:40f0:8", ["const:62cccc:8", "const:4:8"]]
+ 0062cccc ["CALL", null, ["callee:0062c3a4:8"]]
- 0062ccbc bytes b6fdff97
+ 0062cccc bytes b6fdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a2ff653f5fd76bb65228e754acb33cb"></a>

### [`0062d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d240.md) → [`0062d250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d250.md) FUN_0062d250

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0062f0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062f0ec.md) · 呼出先 9件 [`0062fcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062fcd0.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 1件 [`0062f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062f0fc.md) · 呼出先 9件 [`0062fce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062fce0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062d26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d240.md#insn-0062d26c) · [`0062d27c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d240.md#insn-0062d27c) · [`0062d284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d240.md#insn-0062d284)
- 新版 [`0062d27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d250.md#insn-0062d27c) · [`0062d28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d250.md#insn-0062d28c) · [`0062d294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d250.md#insn-0062d294)

~~~diff
- 0062d26c ["INT_ADD", "register:40f0:8", ["const:62d26c:8", "const:4:8"]]
- 0062d26c ["CALL", null, ["callee:00852654:8"]]
+ 0062d27c ["INT_ADD", "register:40f0:8", ["const:62d27c:8", "const:4:8"]]
+ 0062d27c ["CALL", null, ["callee:00852654:8"]]
- 0062d26c bytes a4940894
+ 0062d27c bytes f6940894
- 0062d27c ["INT_ADD", "register:40f0:8", ["const:62d27c:8", "const:4:8"]]
- 0062d27c ["CALL", null, ["callee:008b8d34:8"]]
+ 0062d28c ["INT_ADD", "register:40f0:8", ["const:62d28c:8", "const:4:8"]]
+ 0062d28c ["CALL", null, ["callee:008b8d34:8"]]
- 0062d27c bytes d42d0a94
+ 0062d28c bytes aa2e0a94
- 0062d284 ["INT_ADD", "register:40f0:8", ["const:62d284:8", "const:4:8"]]
- 0062d284 ["CALL", null, ["callee:00852654:8"]]
+ 0062d294 ["INT_ADD", "register:40f0:8", ["const:62d294:8", "const:4:8"]]
+ 0062d294 ["CALL", null, ["callee:00852654:8"]]
- 0062d284 bytes 9e940894
+ 0062d294 bytes f0940894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f14d4128bbcff84dfa1c90ec4ffb540"></a>

### [`0062d4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d4d4.md) → [`0062d4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d4e4.md) FUN_0062d4e4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0062e4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e4bc.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0062e4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e4cc.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062d4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d4d4.md#insn-0062d4f4) · [`0062d508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d4d4.md#insn-0062d508) · [`0062d510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d4d4.md#insn-0062d510)
- 新版 [`0062d504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d4e4.md#insn-0062d504) · [`0062d518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d4e4.md#insn-0062d518) · [`0062d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d4e4.md#insn-0062d520)

~~~diff
- 0062d4f4 ["INT_ADD", "register:40f0:8", ["const:62d4f4:8", "const:4:8"]]
- 0062d4f4 ["CALL", null, ["callee:00c55020:8"]]
+ 0062d504 ["INT_ADD", "register:40f0:8", ["const:62d504:8", "const:4:8"]]
+ 0062d504 ["CALL", null, ["callee:00c55020:8"]]
- 0062d4f4 bytes 279e1894
+ 0062d504 bytes c79e1894
- 0062d508 ["COPY", "register:0:8", ["register:4040:8"]]
- 0062d508 ["INT_ADD", "register:40f0:8", ["const:62d508:8", "const:4:8"]]
- 0062d508 ["CALLIND", null, ["register:0:8"]]
+ 0062d518 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0062d518 ["INT_ADD", "register:40f0:8", ["const:62d518:8", "const:4:8"]]
+ 0062d518 ["CALLIND", null, ["register:0:8"]]
- 0062d508 bytes 00013fd6
+ 0062d518 bytes 00013fd6
- 0062d510 ["INT_ADD", "register:40f0:8", ["const:62d510:8", "const:4:8"]]
- 0062d510 ["CALL", null, ["callee:00c591b0:8"]]
+ 0062d520 ["INT_ADD", "register:40f0:8", ["const:62d520:8", "const:4:8"]]
+ 0062d520 ["CALL", null, ["callee:00c591b0:8"]]
- 0062d510 bytes 84ae1894
+ 0062d520 bytes 24af1894
~~~


<a id="compare-0b3daf9e5499d6639bd43f8f450c6cbe"></a>

### [`0062d524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d524.md) → [`0062d534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d534.md) FUN_0062d534

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`00629f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f18.md) [`00629f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f78.md) [`0062a0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a0d8.md) [`00630ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00630/00630ecc.md) [`0063104c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/0063104c.md) · 呼出先 9件 [`0062fcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062fcd0.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 6件 [`00629f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f28.md) [`00629f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f88.md) [`0062a0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a0e8.md) [`00630edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00630/00630edc.md) [`0063105c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/0063105c.md) · 呼出先 9件 [`0062fce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062fce0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062d550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d524.md#insn-0062d550) · [`0062d560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d524.md#insn-0062d560) · [`0062d568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d524.md#insn-0062d568)
- 新版 [`0062d560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d534.md#insn-0062d560) · [`0062d570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d534.md#insn-0062d570) · [`0062d578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d534.md#insn-0062d578)

~~~diff
- 0062d550 ["INT_ADD", "register:40f0:8", ["const:62d550:8", "const:4:8"]]
- 0062d550 ["CALL", null, ["callee:00852654:8"]]
+ 0062d560 ["INT_ADD", "register:40f0:8", ["const:62d560:8", "const:4:8"]]
+ 0062d560 ["CALL", null, ["callee:00852654:8"]]
- 0062d550 bytes eb930894
+ 0062d560 bytes 3d940894
- 0062d560 ["INT_ADD", "register:40f0:8", ["const:62d560:8", "const:4:8"]]
- 0062d560 ["CALL", null, ["callee:008b8d34:8"]]
+ 0062d570 ["INT_ADD", "register:40f0:8", ["const:62d570:8", "const:4:8"]]
+ 0062d570 ["CALL", null, ["callee:008b8d34:8"]]
- 0062d560 bytes 1b2d0a94
+ 0062d570 bytes f12d0a94
- 0062d568 ["INT_ADD", "register:40f0:8", ["const:62d568:8", "const:4:8"]]
- 0062d568 ["CALL", null, ["callee:00852654:8"]]
+ 0062d578 ["INT_ADD", "register:40f0:8", ["const:62d578:8", "const:4:8"]]
+ 0062d578 ["CALL", null, ["callee:00852654:8"]]
- 0062d568 bytes e5930894
+ 0062d578 bytes 37940894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3caf463069be9d3a41f6125c2f2563cc"></a>

### [`0062d7b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d7b8.md) → [`0062d7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d7c8.md) FUN_0062d7c8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00629f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f50.md) [`0062a0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a0d8.md) · 呼出先 8件 [`0062fcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062fcd0.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00a842c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a84/00a842c4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 2件 [`00629f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f60.md) [`0062a0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a0e8.md) · 呼出先 8件 [`0062fce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062fce0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00a84548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a84/00a84548.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062d7e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d7b8.md#insn-0062d7e4) · [`0062d7f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d7b8.md#insn-0062d7f4) · [`0062d840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d7b8.md#insn-0062d840)
- 新版 [`0062d7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d7c8.md#insn-0062d7f4) · [`0062d804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d7c8.md#insn-0062d804) · [`0062d850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d7c8.md#insn-0062d850)

~~~diff
- 0062d7e4 ["INT_ADD", "register:40f0:8", ["const:62d7e4:8", "const:4:8"]]
- 0062d7e4 ["CALL", null, ["callee:00852654:8"]]
+ 0062d7f4 ["INT_ADD", "register:40f0:8", ["const:62d7f4:8", "const:4:8"]]
+ 0062d7f4 ["CALL", null, ["callee:00852654:8"]]
- 0062d7e4 bytes 46930894
+ 0062d7f4 bytes 98930894
- 0062d7f4 ["INT_ADD", "register:40f0:8", ["const:62d7f4:8", "const:4:8"]]
- 0062d7f4 ["CALL", null, ["callee:00a84548:8"]]
+ 0062d804 ["INT_ADD", "register:40f0:8", ["const:62d804:8", "const:4:8"]]
+ 0062d804 ["CALL", null, ["callee:00a84548:8"]]
- 0062d7f4 bytes b45a1194
+ 0062d804 bytes 515b1194
- 0062d840 ["INT_ADD", "register:40f0:8", ["const:62d840:8", "const:4:8"]]
- 0062d840 ["CALL", null, ["callee:0062fce0:8"]]
+ 0062d850 ["INT_ADD", "register:40f0:8", ["const:62d850:8", "const:4:8"]]
+ 0062d850 ["CALL", null, ["callee:0062fce0:8"]]
- 0062d840 bytes 24090094
+ 0062d850 bytes 24090094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-739d8b9e833c4fef9e9c7a517b2e5bb4"></a>

### [`0062e32c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e32c.md) → [`0062e33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e33c.md) FUN_0062e33c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0062e4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e4bc.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0062e4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e4cc.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062e34c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e32c.md#insn-0062e34c) · [`0062e360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e32c.md#insn-0062e360) · [`0062e368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e32c.md#insn-0062e368)
- 新版 [`0062e35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e33c.md#insn-0062e35c) · [`0062e370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e33c.md#insn-0062e370) · [`0062e378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e33c.md#insn-0062e378)

~~~diff
- 0062e34c ["INT_ADD", "register:40f0:8", ["const:62e34c:8", "const:4:8"]]
- 0062e34c ["CALL", null, ["callee:00c55020:8"]]
+ 0062e35c ["INT_ADD", "register:40f0:8", ["const:62e35c:8", "const:4:8"]]
+ 0062e35c ["CALL", null, ["callee:00c55020:8"]]
- 0062e34c bytes 919a1894
+ 0062e35c bytes 319b1894
- 0062e360 ["COPY", "register:0:8", ["register:4040:8"]]
- 0062e360 ["INT_ADD", "register:40f0:8", ["const:62e360:8", "const:4:8"]]
- 0062e360 ["CALLIND", null, ["register:0:8"]]
+ 0062e370 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0062e370 ["INT_ADD", "register:40f0:8", ["const:62e370:8", "const:4:8"]]
+ 0062e370 ["CALLIND", null, ["register:0:8"]]
- 0062e360 bytes 00013fd6
+ 0062e370 bytes 00013fd6
- 0062e368 ["INT_ADD", "register:40f0:8", ["const:62e368:8", "const:4:8"]]
- 0062e368 ["CALL", null, ["callee:00c591b0:8"]]
+ 0062e378 ["INT_ADD", "register:40f0:8", ["const:62e378:8", "const:4:8"]]
+ 0062e378 ["CALL", null, ["callee:00c591b0:8"]]
- 0062e368 bytes eeaa1894
+ 0062e378 bytes 8eab1894
~~~


<a id="compare-dba27de8bd8265c546135bd2c5878827"></a>

### [`0062e37c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e37c.md) → [`0062e38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e38c.md) FUN_0062e38c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0062d9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d9f0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0062da00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062da00.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062e3a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e37c.md#insn-0062e3a4) · [`0062e3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e37c.md#insn-0062e3cc) · [`0062e3f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e37c.md#insn-0062e3f4)
- 新版 [`0062e3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e38c.md#insn-0062e3b4) · [`0062e3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e38c.md#insn-0062e3dc) · [`0062e404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e38c.md#insn-0062e404)

~~~diff
- 0062e3a4 ["INT_ADD", "register:40f0:8", ["const:62e3a4:8", "const:4:8"]]
- 0062e3a4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0062e3b4 ["INT_ADD", "register:40f0:8", ["const:62e3b4:8", "const:4:8"]]
+ 0062e3b4 ["CALL", null, ["callee:00c591e0:8"]]
- 0062e3a4 bytes ebaa1894
+ 0062e3b4 bytes 8bab1894
- 0062e3cc ["INT_ADD", "register:40f0:8", ["const:62e3cc:8", "const:4:8"]]
- 0062e3cc ["CALL", null, ["callee:00c591e0:8"]]
+ 0062e3dc ["INT_ADD", "register:40f0:8", ["const:62e3dc:8", "const:4:8"]]
+ 0062e3dc ["CALL", null, ["callee:00c591e0:8"]]
- 0062e3cc bytes e1aa1894
+ 0062e3dc bytes 81ab1894
- 0062e3f4 ["INT_ADD", "register:40f0:8", ["const:62e3f4:8", "const:4:8"]]
- 0062e3f4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0062e404 ["INT_ADD", "register:40f0:8", ["const:62e404:8", "const:4:8"]]
+ 0062e404 ["CALL", null, ["callee:00c591e0:8"]]
- 0062e3f4 bytes d7aa1894
+ 0062e404 bytes 77ab1894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c68f09510aa80ef69edc808f2c85e875"></a>

### [`0062e4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e4bc.md) → [`0062e4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e4cc.md) FUN_0062e4cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0062d4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d4d4.md) [`0062e32c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e32c.md) [`00630f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00630/00630f94.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`0062d4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d4e4.md) [`0062e33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e33c.md) [`00630fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00630/00630fa4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062e508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e4bc.md#insn-0062e508) · [`0062e518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e4bc.md#insn-0062e518) · [`0062e550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e4bc.md#insn-0062e550)
- 新版 [`0062e518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e4cc.md#insn-0062e518) · [`0062e528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e4cc.md#insn-0062e528) · [`0062e560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e4cc.md#insn-0062e560)

~~~diff
- 0062e508 ["INT_ADD", "register:40f0:8", ["const:62e508:8", "const:4:8"]]
- 0062e508 ["CALL", null, ["callee:00c591e0:8"]]
+ 0062e518 ["INT_ADD", "register:40f0:8", ["const:62e518:8", "const:4:8"]]
+ 0062e518 ["CALL", null, ["callee:00c591e0:8"]]
- 0062e508 bytes 92aa1894
+ 0062e518 bytes 32ab1894
- 0062e518 ["INT_ADD", "register:40f0:8", ["const:62e518:8", "const:4:8"]]
- 0062e518 ["CALL", null, ["callee:00c591e0:8"]]
+ 0062e528 ["INT_ADD", "register:40f0:8", ["const:62e528:8", "const:4:8"]]
+ 0062e528 ["CALL", null, ["callee:00c591e0:8"]]
- 0062e518 bytes 8eaa1894
+ 0062e528 bytes 2eab1894
- 0062e550 ["INT_ADD", "register:40f0:8", ["const:62e550:8", "const:4:8"]]
- 0062e550 ["CALL", null, ["callee:00c591e0:8"]]
+ 0062e560 ["INT_ADD", "register:40f0:8", ["const:62e560:8", "const:4:8"]]
+ 0062e560 ["CALL", null, ["callee:00c591e0:8"]]
- 0062e550 bytes 80aa1894
+ 0062e560 bytes 20ab1894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ad3afc7e4dca9fd6b0ee6d231bc36b6"></a>

### [`0062fcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062fcd0.md) → [`0062fce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062fce0.md) FUN_0062fce0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0062d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d240.md) [`0062d524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d524.md) [`0062d7b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d7b8.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00540abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540abc.md)
- 新版 呼出元 3件 [`0062d250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d250.md) [`0062d534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d534.md) [`0062d7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062d7c8.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0062fd08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062fcd0.md#insn-0062fd08) · [`0062fd34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062fcd0.md#insn-0062fd34) · [`0062fd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062fcd0.md#insn-0062fd60)
- 新版 [`0062fd18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062fce0.md#insn-0062fd18) · [`0062fd44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062fce0.md#insn-0062fd44) · [`0062fd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062fce0.md#insn-0062fd70)

~~~diff
- 0062fd08 ["INT_ADD", "register:40f0:8", ["const:62fd08:8", "const:4:8"]]
- 0062fd08 ["CALL", null, ["callee:0043be90:8"]]
+ 0062fd18 ["INT_ADD", "register:40f0:8", ["const:62fd18:8", "const:4:8"]]
+ 0062fd18 ["CALL", null, ["callee:0043be90:8"]]
- 0062fd08 bytes 5e30f897
+ 0062fd18 bytes 5e30f897
- 0062fd34 ["INT_ADD", "register:40f0:8", ["const:62fd34:8", "const:4:8"]]
- 0062fd34 ["CALL", null, ["callee:0043be90:8"]]
+ 0062fd44 ["INT_ADD", "register:40f0:8", ["const:62fd44:8", "const:4:8"]]
+ 0062fd44 ["CALL", null, ["callee:0043be90:8"]]
- 0062fd34 bytes 5330f897
+ 0062fd44 bytes 5330f897
- 0062fd60 ["INT_ADD", "register:40f0:8", ["const:62fd60:8", "const:4:8"]]
- 0062fd60 ["CALL", null, ["callee:0043be90:8"]]
+ 0062fd70 ["INT_ADD", "register:40f0:8", ["const:62fd70:8", "const:4:8"]]
+ 0062fd70 ["CALL", null, ["callee:0043be90:8"]]
- 0062fd60 bytes 4830f897
+ 0062fd70 bytes 4830f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e3b941e70d0193fe3fd2058772e161a"></a>

### [`00630f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00630/00630f94.md) → [`00630fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00630/00630fa4.md) FUN_00630fa4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0062d9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062d/0062d9f0.md) [`00630f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00630/00630f94.md) [`00866cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00866/00866cac.md) · 呼出先 5件 [`0062e4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062e/0062e4bc.md) [`00630f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00630/00630f94.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`0062da00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062d/0062da00.md) [`00630fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00630/00630fa4.md) [`00867014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00867/00867014.md) · 呼出先 5件 [`0062e4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062e/0062e4cc.md) [`00630fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00630/00630fa4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00630fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00630/00630f94.md#insn-00630fb0) · [`00630fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00630/00630f94.md#insn-00630fbc) · [`00630fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00630/00630f94.md#insn-00630fd0)
- 新版 [`00630fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00630/00630fa4.md#insn-00630fc0) · [`00630fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00630/00630fa4.md#insn-00630fcc) · [`00630fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00630/00630fa4.md#insn-00630fe0)

~~~diff
- 00630fb0 ["INT_ADD", "register:40f0:8", ["const:630fb0:8", "const:4:8"]]
- 00630fb0 ["CALL", null, ["local:b0:8"]]
+ 00630fc0 ["INT_ADD", "register:40f0:8", ["const:630fc0:8", "const:4:8"]]
+ 00630fc0 ["CALL", null, ["local:b0:8"]]
- 00630fb0 bytes f9ffff97
+ 00630fc0 bytes f9ffff97
- 00630fbc ["INT_ADD", "register:40f0:8", ["const:630fbc:8", "const:4:8"]]
- 00630fbc ["CALL", null, ["local:b0:8"]]
+ 00630fcc ["INT_ADD", "register:40f0:8", ["const:630fcc:8", "const:4:8"]]
+ 00630fcc ["CALL", null, ["local:b0:8"]]
- 00630fbc bytes f6ffff97
+ 00630fcc bytes f6ffff97
- 00630fd0 ["INT_ADD", "register:40f0:8", ["const:630fd0:8", "const:4:8"]]
- 00630fd0 ["CALL", null, ["callee:00c55020:8"]]
+ 00630fe0 ["INT_ADD", "register:40f0:8", ["const:630fe0:8", "const:4:8"]]
+ 00630fe0 ["CALL", null, ["callee:00c55020:8"]]
- 00630fd0 bytes 708f1894
+ 00630fe0 bytes 10901894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4387abb411abb6ed3f8c77034c6098a"></a>

### [`0063160c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/0063160c.md) → [`0063161c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/0063161c.md) FUN_0063161c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0062a0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a0d8.md) · 呼出先 3件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md)
- 新版 呼出元 1件 [`0062a0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a0e8.md) · 呼出先 3件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00631614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/0063160c.md#insn-00631614) · [`00631624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/0063160c.md#insn-00631624) · [`0063162c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/0063160c.md#insn-0063162c)
- 新版 [`00631624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/0063161c.md#insn-00631624) · [`00631634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/0063161c.md#insn-00631634) · [`0063163c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/0063161c.md#insn-0063163c)

~~~diff
- 00631614 ["INT_ADD", "register:40f0:8", ["const:631614:8", "const:4:8"]]
- 00631614 ["CALL", null, ["callee:00852654:8"]]
+ 00631624 ["INT_ADD", "register:40f0:8", ["const:631624:8", "const:4:8"]]
+ 00631624 ["CALL", null, ["callee:00852654:8"]]
- 00631614 bytes ba830894
+ 00631624 bytes 0c840894
- 00631624 ["INT_ADD", "register:40f0:8", ["const:631624:8", "const:4:8"]]
- 00631624 ["CALL", null, ["callee:008b8d34:8"]]
+ 00631634 ["INT_ADD", "register:40f0:8", ["const:631634:8", "const:4:8"]]
+ 00631634 ["CALL", null, ["callee:008b8d34:8"]]
- 00631624 bytes ea1c0a94
+ 00631634 bytes c01d0a94
- 0063162c ["INT_ADD", "register:40f0:8", ["const:63162c:8", "const:4:8"]]
- 0063162c ["CALL", null, ["callee:00852654:8"]]
+ 0063163c ["INT_ADD", "register:40f0:8", ["const:63163c:8", "const:4:8"]]
+ 0063163c ["CALL", null, ["callee:00852654:8"]]
- 0063162c bytes b4830894
+ 0063163c bytes 06840894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3673786cebb239d09211274e102dabc"></a>

### [`00631654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/00631654.md) → [`00631664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/00631664.md) FUN_00631664

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00629f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f18.md) [`0062a0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a0d8.md) · 呼出先 3件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md)
- 新版 呼出元 2件 [`00629f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f28.md) [`0062a0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a0e8.md) · 呼出先 3件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063165c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/00631654.md#insn-0063165c) · [`0063166c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/00631654.md#insn-0063166c) · [`00631674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/00631654.md#insn-00631674)
- 新版 [`0063166c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/00631664.md#insn-0063166c) · [`0063167c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/00631664.md#insn-0063167c) · [`00631684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/00631664.md#insn-00631684)

~~~diff
- 0063165c ["INT_ADD", "register:40f0:8", ["const:63165c:8", "const:4:8"]]
- 0063165c ["CALL", null, ["callee:00852654:8"]]
+ 0063166c ["INT_ADD", "register:40f0:8", ["const:63166c:8", "const:4:8"]]
+ 0063166c ["CALL", null, ["callee:00852654:8"]]
- 0063165c bytes a8830894
+ 0063166c bytes fa830894
- 0063166c ["INT_ADD", "register:40f0:8", ["const:63166c:8", "const:4:8"]]
- 0063166c ["CALL", null, ["callee:008b8d34:8"]]
+ 0063167c ["INT_ADD", "register:40f0:8", ["const:63167c:8", "const:4:8"]]
+ 0063167c ["CALL", null, ["callee:008b8d34:8"]]
- 0063166c bytes d81c0a94
+ 0063167c bytes ae1d0a94
- 00631674 ["INT_ADD", "register:40f0:8", ["const:631674:8", "const:4:8"]]
- 00631674 ["CALL", null, ["callee:00852654:8"]]
+ 00631684 ["INT_ADD", "register:40f0:8", ["const:631684:8", "const:4:8"]]
+ 00631684 ["CALL", null, ["callee:00852654:8"]]
- 00631674 bytes a2830894
+ 00631684 bytes f4830894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-51fe1a20c30744b8a176dbb1a2d3dbd7"></a>

### [`0063169c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/0063169c.md) → [`006316ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/006316ac.md) FUN_006316ac

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00629f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f50.md) [`00629f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00629/00629f78.md) [`0062a0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a0d8.md) · 呼出先 3件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md)
- 新版 呼出元 3件 [`00629f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f60.md) [`00629f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00629/00629f88.md) [`0062a0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a0e8.md) · 呼出先 3件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006316a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/0063169c.md#insn-006316a4) · [`006316b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/0063169c.md#insn-006316b4) · [`006316bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/0063169c.md#insn-006316bc)
- 新版 [`006316b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/006316ac.md#insn-006316b4) · [`006316c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/006316ac.md#insn-006316c4) · [`006316cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/006316ac.md#insn-006316cc)

~~~diff
- 006316a4 ["INT_ADD", "register:40f0:8", ["const:6316a4:8", "const:4:8"]]
- 006316a4 ["CALL", null, ["callee:00852654:8"]]
+ 006316b4 ["INT_ADD", "register:40f0:8", ["const:6316b4:8", "const:4:8"]]
+ 006316b4 ["CALL", null, ["callee:00852654:8"]]
- 006316a4 bytes 96830894
+ 006316b4 bytes e8830894
- 006316b4 ["INT_ADD", "register:40f0:8", ["const:6316b4:8", "const:4:8"]]
- 006316b4 ["CALL", null, ["callee:008b8d34:8"]]
+ 006316c4 ["INT_ADD", "register:40f0:8", ["const:6316c4:8", "const:4:8"]]
+ 006316c4 ["CALL", null, ["callee:008b8d34:8"]]
- 006316b4 bytes c61c0a94
+ 006316c4 bytes 9c1d0a94
- 006316bc ["INT_ADD", "register:40f0:8", ["const:6316bc:8", "const:4:8"]]
- 006316bc ["CALL", null, ["callee:00852654:8"]]
+ 006316cc ["INT_ADD", "register:40f0:8", ["const:6316cc:8", "const:4:8"]]
+ 006316cc ["CALL", null, ["callee:00852654:8"]]
- 006316bc bytes 90830894
+ 006316cc bytes e2830894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ecb613ecbb899649b35691c1d14bbaa6"></a>

### [`00634d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00634/00634d4c.md) → [`00634d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/00634d5c.md) FUN_00634d5c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0063407c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00634/0063407c.md) [`0066da90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0066d/0066da90.md) [`0069ece4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0069e/0069ece4.md) [`0069ed18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0069e/0069ed18.md) [`00b204b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b20/00b204b8.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 5件 [`0063408c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/0063408c.md) [`0066daa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066d/0066daa0.md) [`0069ecf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069ecf4.md) [`0069ed28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069ed28.md) [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00634d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00634/00634d4c.md#insn-00634d94) · [`00634db4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00634/00634d4c.md#insn-00634db4) · [`00634ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00634/00634d4c.md#insn-00634ddc)
- 新版 [`00634da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/00634d5c.md#insn-00634da4) · [`00634dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/00634d5c.md#insn-00634dc4) · [`00634dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/00634d5c.md#insn-00634dec)

~~~diff
- 00634d94 ["INT_ADD", "register:40f0:8", ["const:634d94:8", "const:4:8"]]
- 00634d94 ["CALL", null, ["callee:00c591c0:8"]]
+ 00634da4 ["INT_ADD", "register:40f0:8", ["const:634da4:8", "const:4:8"]]
+ 00634da4 ["CALL", null, ["callee:00c591c0:8"]]
- 00634d94 bytes 67901894
+ 00634da4 bytes 07911894
- 00634db4 ["INT_ADD", "register:40f0:8", ["const:634db4:8", "const:4:8"]]
- 00634db4 ["CALL", null, ["callee:00c59330:8"]]
+ 00634dc4 ["INT_ADD", "register:40f0:8", ["const:634dc4:8", "const:4:8"]]
+ 00634dc4 ["CALL", null, ["callee:00c59330:8"]]
- 00634db4 bytes bb901894
+ 00634dc4 bytes 5b911894
- 00634ddc ["INT_ADD", "register:40f0:8", ["const:634ddc:8", "const:4:8"]]
- 00634ddc ["CALL", null, ["callee:00441230:8"]]
+ 00634dec ["INT_ADD", "register:40f0:8", ["const:634dec:8", "const:4:8"]]
+ 00634dec ["CALL", null, ["callee:00441230:8"]]
- 00634ddc bytes 1131f897
+ 00634dec bytes 1131f897
~~~


<a id="compare-92ddc1995aa627f461394f37868b2152"></a>

### [`00634e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00634/00634e00.md) → [`00634e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/00634e10.md) FUN_00634e10

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00634e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00634/00634e00.md#insn-00634e1c) · [`00634e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00634/00634e00.md#insn-00634e2c)
- 新版 [`00634e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/00634e10.md#insn-00634e2c) · [`00634e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/00634e10.md#insn-00634e3c)

~~~diff
- 00634e1c ["INT_ADD", "register:40f0:8", ["const:634e1c:8", "const:4:8"]]
- 00634e1c ["CALL", null, ["callee:00c591e0:8"]]
+ 00634e2c ["INT_ADD", "register:40f0:8", ["const:634e2c:8", "const:4:8"]]
+ 00634e2c ["CALL", null, ["callee:00c591e0:8"]]
- 00634e1c bytes 4d901894
+ 00634e2c bytes ed901894
- 00634e2c ["INT_ADD", "register:40f0:8", ["const:634e2c:8", "const:4:8"]]
- 00634e2c ["CALL", null, ["callee:00c591e0:8"]]
+ 00634e3c ["INT_ADD", "register:40f0:8", ["const:634e3c:8", "const:4:8"]]
+ 00634e3c ["CALL", null, ["callee:00c591e0:8"]]
- 00634e2c bytes 49901894
+ 00634e3c bytes e9901894
~~~


<a id="compare-cd0987249e515256e5f90050b7d36e61"></a>

### [`00635a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635a0c.md) → [`00635a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635a1c.md) FUN_00635a1c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00635a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635a0c.md#insn-00635a44) · [`00635a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635a0c.md#insn-00635a54)
- 新版 [`00635a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635a1c.md#insn-00635a54) · [`00635a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635a1c.md#insn-00635a64)

~~~diff
- 00635a44 ["INT_ADD", "register:40f0:8", ["const:635a44:8", "const:4:8"]]
- 00635a44 ["CALL", null, ["callee:00c591e0:8"]]
+ 00635a54 ["INT_ADD", "register:40f0:8", ["const:635a54:8", "const:4:8"]]
+ 00635a54 ["CALL", null, ["callee:00c591e0:8"]]
- 00635a44 bytes 438d1894
+ 00635a54 bytes e38d1894
- 00635a54 ["INT_ADD", "register:40f0:8", ["const:635a54:8", "const:4:8"]]
- 00635a54 ["CALL", null, ["callee:00c591e0:8"]]
+ 00635a64 ["INT_ADD", "register:40f0:8", ["const:635a64:8", "const:4:8"]]
+ 00635a64 ["CALL", null, ["callee:00c591e0:8"]]
- 00635a54 bytes 3f8d1894
+ 00635a64 bytes df8d1894
~~~


<a id="compare-109f1d6858550be499d05078d450e198"></a>

### [`00635c20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635c20.md) → [`00635c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c30.md) FUN_00635c30

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00635c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635c20.md#insn-00635c58) · [`00635c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635c20.md#insn-00635c68)
- 新版 [`00635c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c30.md#insn-00635c68) · [`00635c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c30.md#insn-00635c78)

~~~diff
- 00635c58 ["INT_ADD", "register:40f0:8", ["const:635c58:8", "const:4:8"]]
- 00635c58 ["CALL", null, ["callee:00c591e0:8"]]
+ 00635c68 ["INT_ADD", "register:40f0:8", ["const:635c68:8", "const:4:8"]]
+ 00635c68 ["CALL", null, ["callee:00c591e0:8"]]
- 00635c58 bytes be8c1894
+ 00635c68 bytes 5e8d1894
- 00635c68 ["INT_ADD", "register:40f0:8", ["const:635c68:8", "const:4:8"]]
- 00635c68 ["CALL", null, ["callee:00c591e0:8"]]
+ 00635c78 ["INT_ADD", "register:40f0:8", ["const:635c78:8", "const:4:8"]]
+ 00635c78 ["CALL", null, ["callee:00c591e0:8"]]
- 00635c68 bytes ba8c1894
+ 00635c78 bytes 5a8d1894
~~~


<a id="compare-24a17660c4ce9c4a294dbaad496e83a2"></a>

### [`00635c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635c80.md) → [`00635c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c90.md) FUN_00635c90

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00633764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00633/00633764.md) · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00635ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635c80.md#insn-00635ca8) · [`00635cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635c80.md#insn-00635cc0) · [`00635cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635c80.md#insn-00635cd0)
- 新版 [`00635cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c90.md#insn-00635cb8) · [`00635cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c90.md#insn-00635cd0) · [`00635ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c90.md#insn-00635ce0)

~~~diff
- 00635ca8 ["INT_ADD", "register:40f0:8", ["const:635ca8:8", "const:4:8"]]
- 00635ca8 ["CALL", null, ["callee:00c591b0:8"]]
+ 00635cb8 ["INT_ADD", "register:40f0:8", ["const:635cb8:8", "const:4:8"]]
+ 00635cb8 ["CALL", null, ["callee:00c591b0:8"]]
- 00635ca8 bytes 9e8c1894
+ 00635cb8 bytes 3e8d1894
- 00635cc0 ["INT_ADD", "register:40f0:8", ["const:635cc0:8", "const:4:8"]]
- 00635cc0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00635cd0 ["INT_ADD", "register:40f0:8", ["const:635cd0:8", "const:4:8"]]
+ 00635cd0 ["CALL", null, ["callee:00c591e0:8"]]
- 00635cc0 bytes a48c1894
+ 00635cd0 bytes 448d1894
- 00635cd0 ["INT_ADD", "register:40f0:8", ["const:635cd0:8", "const:4:8"]]
- 00635cd0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00635ce0 ["INT_ADD", "register:40f0:8", ["const:635ce0:8", "const:4:8"]]
+ 00635ce0 ["CALL", null, ["callee:00c591e0:8"]]
- 00635cd0 bytes a08c1894
+ 00635ce0 bytes 408d1894
~~~


<a id="compare-e8c12160c6b880014e26ab3b2f46bc00"></a>

### [`00635d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635d10.md) → [`00635d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635d20.md) FUN_00635d20

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00633764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00633/00633764.md) · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 1件 [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00635d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635d10.md#insn-00635d60) · [`00635d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635d10.md#insn-00635d8c)
- 新版 [`00635d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635d20.md#insn-00635d70) · [`00635d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635d20.md#insn-00635d9c)

~~~diff
- 00635d60 ["INT_ADD", "register:40f0:8", ["const:635d60:8", "const:4:8"]]
- 00635d60 ["CALL", null, ["callee:0043be90:8"]]
+ 00635d70 ["INT_ADD", "register:40f0:8", ["const:635d70:8", "const:4:8"]]
+ 00635d70 ["CALL", null, ["callee:0043be90:8"]]
- 00635d60 bytes 4818f897
+ 00635d70 bytes 4818f897
- 00635d8c ["INT_ADD", "register:40f0:8", ["const:635d8c:8", "const:4:8"]]
- 00635d8c ["CALL", null, ["callee:0043be90:8"]]
+ 00635d9c ["INT_ADD", "register:40f0:8", ["const:635d9c:8", "const:4:8"]]
+ 00635d9c ["CALL", null, ["callee:0043be90:8"]]
- 00635d8c bytes 3d18f897
+ 00635d9c bytes 3d18f897
~~~


<a id="compare-74c36711896ea1550b38f358d1a0e75a"></a>

### [`00635df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635df0.md) → [`00635e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635e00.md) FUN_00635e00

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00635bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635bb4.md) [`00635c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635c08.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 2件 [`00635bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635bc4.md) [`00635c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c18.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00635e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635df0.md#insn-00635e18) · [`00635e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635df0.md#insn-00635e44) · [`00635e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635df0.md#insn-00635e70)
- 新版 [`00635e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635e00.md#insn-00635e28) · [`00635e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635e00.md#insn-00635e54) · [`00635e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635e00.md#insn-00635e80)

~~~diff
- 00635e18 ["INT_ADD", "register:40f0:8", ["const:635e18:8", "const:4:8"]]
- 00635e18 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00635e28 ["INT_ADD", "register:40f0:8", ["const:635e28:8", "const:4:8"]]
+ 00635e28 ["CALL", null, ["callee:00c54ff0:8"]]
- 00635e18 bytes d27b1894
+ 00635e28 bytes 727c1894
- 00635e44 ["INT_ADD", "register:40f0:8", ["const:635e44:8", "const:4:8"]]
- 00635e44 ["CALL", null, ["callee:0043be90:8"]]
+ 00635e54 ["INT_ADD", "register:40f0:8", ["const:635e54:8", "const:4:8"]]
+ 00635e54 ["CALL", null, ["callee:0043be90:8"]]
- 00635e44 bytes 0f18f897
+ 00635e54 bytes 0f18f897
- 00635e70 ["INT_ADD", "register:40f0:8", ["const:635e70:8", "const:4:8"]]
- 00635e70 ["CALL", null, ["callee:0043be90:8"]]
+ 00635e80 ["INT_ADD", "register:40f0:8", ["const:635e80:8", "const:4:8"]]
+ 00635e80 ["CALL", null, ["callee:0043be90:8"]]
- 00635e70 bytes 0418f897
+ 00635e80 bytes 0418f897
~~~


<a id="compare-74d6363dfb31d8d064b0a15584fcdbe2"></a>

### [`00635ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635ed0.md) → [`00635ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635ee0.md) FUN_00635ee0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00635ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635ce0.md) · 呼出先 7件 [`00489524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00489/00489524.md) [`00498a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498a44.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00635cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635cf0.md) · 呼出先 7件 [`00489534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489534.md) [`00498a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00635f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635ed0.md#insn-00635f08) · [`00635f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635ed0.md#insn-00635f34) · [`00635f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635ed0.md#insn-00635f44)
- 新版 [`00635f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635ee0.md#insn-00635f18) · [`00635f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635ee0.md#insn-00635f44) · [`00635f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635ee0.md#insn-00635f54)

~~~diff
- 00635f08 ["INT_ADD", "register:40f0:8", ["const:635f08:8", "const:4:8"]]
- 00635f08 ["CALL", null, ["callee:00c59820:8"]]
+ 00635f18 ["INT_ADD", "register:40f0:8", ["const:635f18:8", "const:4:8"]]
+ 00635f18 ["CALL", null, ["callee:00c59820:8"]]
- 00635f08 bytes a28d1894
+ 00635f18 bytes 428e1894
- 00635f34 ["INT_ADD", "register:40f0:8", ["const:635f34:8", "const:4:8"]]
- 00635f34 ["CALL", null, ["callee:00489534:8"]]
+ 00635f44 ["INT_ADD", "register:40f0:8", ["const:635f44:8", "const:4:8"]]
+ 00635f44 ["CALL", null, ["callee:00489534:8"]]
- 00635f34 bytes 7c4df997
+ 00635f44 bytes 7c4df997
- 00635f44 ["INT_ADD", "register:40f0:8", ["const:635f44:8", "const:4:8"]]
- 00635f44 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00635f54 ["INT_ADD", "register:40f0:8", ["const:635f54:8", "const:4:8"]]
+ 00635f54 ["CALL", null, ["callee:00c54ff0:8"]]
- 00635f44 bytes 877b1894
+ 00635f54 bytes 277c1894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-530db6f5154c2b669bac4a701496450e"></a>

### [`00636014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636014.md) → [`00636024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636024.md) FUN_00636024

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063604c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636014.md#insn-0063604c) · [`0063605c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636014.md#insn-0063605c)
- 新版 [`0063605c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636024.md#insn-0063605c) · [`0063606c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636024.md#insn-0063606c)

~~~diff
- 0063604c ["INT_ADD", "register:40f0:8", ["const:63604c:8", "const:4:8"]]
- 0063604c ["CALL", null, ["callee:00c591e0:8"]]
+ 0063605c ["INT_ADD", "register:40f0:8", ["const:63605c:8", "const:4:8"]]
+ 0063605c ["CALL", null, ["callee:00c591e0:8"]]
- 0063604c bytes c18b1894
+ 0063605c bytes 618c1894
- 0063605c ["INT_ADD", "register:40f0:8", ["const:63605c:8", "const:4:8"]]
- 0063605c ["CALL", null, ["callee:00c591e0:8"]]
+ 0063606c ["INT_ADD", "register:40f0:8", ["const:63606c:8", "const:4:8"]]
+ 0063606c ["CALL", null, ["callee:00c591e0:8"]]
- 0063605c bytes bd8b1894
+ 0063606c bytes 5d8c1894
~~~


<a id="compare-460a79051543af40baf3692ea37a586d"></a>

### [`006361b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006361b8.md) → [`006361c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006361c8.md) FUN_006361c8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006361f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006361b8.md#insn-006361f0) · [`00636200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006361b8.md#insn-00636200)
- 新版 [`00636200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006361c8.md#insn-00636200) · [`00636210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006361c8.md#insn-00636210)

~~~diff
- 006361f0 ["INT_ADD", "register:40f0:8", ["const:6361f0:8", "const:4:8"]]
- 006361f0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00636200 ["INT_ADD", "register:40f0:8", ["const:636200:8", "const:4:8"]]
+ 00636200 ["CALL", null, ["callee:00c591e0:8"]]
- 006361f0 bytes 588b1894
+ 00636200 bytes f88b1894
- 00636200 ["INT_ADD", "register:40f0:8", ["const:636200:8", "const:4:8"]]
- 00636200 ["CALL", null, ["callee:00c591e0:8"]]
+ 00636210 ["INT_ADD", "register:40f0:8", ["const:636210:8", "const:4:8"]]
+ 00636210 ["CALL", null, ["callee:00c591e0:8"]]
- 00636200 bytes 548b1894
+ 00636210 bytes f48b1894
~~~


<a id="compare-0b397899b7b8a9edcb229590234ca53f"></a>

### [`00636218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636218.md) → [`00636228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636228.md) FUN_00636228

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00633bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00633/00633bd4.md) · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00633be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633be4.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00636240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636218.md#insn-00636240) · [`00636258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636218.md#insn-00636258) · [`00636268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636218.md#insn-00636268)
- 新版 [`00636250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636228.md#insn-00636250) · [`00636268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636228.md#insn-00636268) · [`00636278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636228.md#insn-00636278)

~~~diff
- 00636240 ["INT_ADD", "register:40f0:8", ["const:636240:8", "const:4:8"]]
- 00636240 ["CALL", null, ["callee:00c591b0:8"]]
+ 00636250 ["INT_ADD", "register:40f0:8", ["const:636250:8", "const:4:8"]]
+ 00636250 ["CALL", null, ["callee:00c591b0:8"]]
- 00636240 bytes 388b1894
+ 00636250 bytes d88b1894
- 00636258 ["INT_ADD", "register:40f0:8", ["const:636258:8", "const:4:8"]]
- 00636258 ["CALL", null, ["callee:00c591e0:8"]]
+ 00636268 ["INT_ADD", "register:40f0:8", ["const:636268:8", "const:4:8"]]
+ 00636268 ["CALL", null, ["callee:00c591e0:8"]]
- 00636258 bytes 3e8b1894
+ 00636268 bytes de8b1894
- 00636268 ["INT_ADD", "register:40f0:8", ["const:636268:8", "const:4:8"]]
- 00636268 ["CALL", null, ["callee:00c591e0:8"]]
+ 00636278 ["INT_ADD", "register:40f0:8", ["const:636278:8", "const:4:8"]]
+ 00636278 ["CALL", null, ["callee:00c591e0:8"]]
- 00636268 bytes 3a8b1894
+ 00636278 bytes da8b1894
~~~


<a id="compare-81d7d470d3a14a1f4cab7f189b7df486"></a>

### [`006362a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006362a8.md) → [`006362b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006362b8.md) FUN_006362b8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00633bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00633/00633bd4.md) · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 1件 [`00633be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633be4.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006362f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006362a8.md#insn-006362f8) · [`00636324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006362a8.md#insn-00636324)
- 新版 [`00636308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006362b8.md#insn-00636308) · [`00636334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006362b8.md#insn-00636334)

~~~diff
- 006362f8 ["INT_ADD", "register:40f0:8", ["const:6362f8:8", "const:4:8"]]
- 006362f8 ["CALL", null, ["callee:0043be90:8"]]
+ 00636308 ["INT_ADD", "register:40f0:8", ["const:636308:8", "const:4:8"]]
+ 00636308 ["CALL", null, ["callee:0043be90:8"]]
- 006362f8 bytes e216f897
+ 00636308 bytes e216f897
- 00636324 ["INT_ADD", "register:40f0:8", ["const:636324:8", "const:4:8"]]
- 00636324 ["CALL", null, ["callee:0043be90:8"]]
+ 00636334 ["INT_ADD", "register:40f0:8", ["const:636334:8", "const:4:8"]]
+ 00636334 ["CALL", null, ["callee:0043be90:8"]]
- 00636324 bytes d716f897
+ 00636334 bytes d716f897
~~~


<a id="compare-6b7af8ee10010c2b042d49f388806aa7"></a>

### [`00636388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636388.md) → [`00636398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636398.md) FUN_00636398

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0063614c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/0063614c.md) [`006361a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006361a0.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 2件 [`0063615c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/0063615c.md) [`006361b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006361b0.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006363b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636388.md#insn-006363b0) · [`006363dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636388.md#insn-006363dc) · [`00636408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636388.md#insn-00636408)
- 新版 [`006363c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636398.md#insn-006363c0) · [`006363ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636398.md#insn-006363ec) · [`00636418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636398.md#insn-00636418)

~~~diff
- 006363b0 ["INT_ADD", "register:40f0:8", ["const:6363b0:8", "const:4:8"]]
- 006363b0 ["CALL", null, ["callee:00c54ff0:8"]]
+ 006363c0 ["INT_ADD", "register:40f0:8", ["const:6363c0:8", "const:4:8"]]
+ 006363c0 ["CALL", null, ["callee:00c54ff0:8"]]
- 006363b0 bytes 6c7a1894
+ 006363c0 bytes 0c7b1894
- 006363dc ["INT_ADD", "register:40f0:8", ["const:6363dc:8", "const:4:8"]]
- 006363dc ["CALL", null, ["callee:0043be90:8"]]
+ 006363ec ["INT_ADD", "register:40f0:8", ["const:6363ec:8", "const:4:8"]]
+ 006363ec ["CALL", null, ["callee:0043be90:8"]]
- 006363dc bytes a916f897
+ 006363ec bytes a916f897
- 00636408 ["INT_ADD", "register:40f0:8", ["const:636408:8", "const:4:8"]]
- 00636408 ["CALL", null, ["callee:0043be90:8"]]
+ 00636418 ["INT_ADD", "register:40f0:8", ["const:636418:8", "const:4:8"]]
+ 00636418 ["CALL", null, ["callee:0043be90:8"]]
- 00636408 bytes 9e16f897
+ 00636418 bytes 9e16f897
~~~


<a id="compare-0fc6b2aafaf1f91c8594a6fb7e0e1f56"></a>

### [`00636468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636468.md) → [`00636478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636478.md) FUN_00636478

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00636278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636278.md) · 呼出先 7件 [`0048ab94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048ab94.md) [`00498a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498a44.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00636288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636288.md) · 呼出先 7件 [`0048aba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aba4.md) [`00498a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006364a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636468.md#insn-006364a0) · [`006364d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636468.md#insn-006364d0) · [`006364e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636468.md#insn-006364e0)
- 新版 [`006364b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636478.md#insn-006364b0) · [`006364e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636478.md#insn-006364e0) · [`006364f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636478.md#insn-006364f0)

~~~diff
- 006364a0 ["INT_ADD", "register:40f0:8", ["const:6364a0:8", "const:4:8"]]
- 006364a0 ["CALL", null, ["callee:00c59820:8"]]
+ 006364b0 ["INT_ADD", "register:40f0:8", ["const:6364b0:8", "const:4:8"]]
+ 006364b0 ["CALL", null, ["callee:00c59820:8"]]
- 006364a0 bytes 3c8c1894
+ 006364b0 bytes dc8c1894
- 006364d0 ["INT_ADD", "register:40f0:8", ["const:6364d0:8", "const:4:8"]]
- 006364d0 ["CALL", null, ["callee:0048aba4:8"]]
+ 006364e0 ["INT_ADD", "register:40f0:8", ["const:6364e0:8", "const:4:8"]]
+ 006364e0 ["CALL", null, ["callee:0048aba4:8"]]
- 006364d0 bytes b151f997
+ 006364e0 bytes b151f997
- 006364e0 ["INT_ADD", "register:40f0:8", ["const:6364e0:8", "const:4:8"]]
- 006364e0 ["CALL", null, ["callee:00c54ff0:8"]]
+ 006364f0 ["INT_ADD", "register:40f0:8", ["const:6364f0:8", "const:4:8"]]
+ 006364f0 ["CALL", null, ["callee:00c54ff0:8"]]
- 006364e0 bytes 207a1894
+ 006364f0 bytes c07a1894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3aedb5d1418c0f5e9cf5984bae10cf73"></a>

### [`006365b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006365b0.md) → [`006365c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006365c0.md) FUN_006365c0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0063407c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00634/0063407c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0063408c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/0063408c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006365fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006365b0.md#insn-006365fc) · [`0063660c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006365b0.md#insn-0063660c) · [`0063661c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006365b0.md#insn-0063661c)
- 新版 [`0063660c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006365c0.md#insn-0063660c) · [`0063661c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006365c0.md#insn-0063661c) · [`0063662c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006365c0.md#insn-0063662c)

~~~diff
- 006365fc ["INT_ADD", "register:40f0:8", ["const:6365fc:8", "const:4:8"]]
- 006365fc ["CALL", null, ["callee:00c591e0:8"]]
+ 0063660c ["INT_ADD", "register:40f0:8", ["const:63660c:8", "const:4:8"]]
+ 0063660c ["CALL", null, ["callee:00c591e0:8"]]
- 006365fc bytes 558a1894
+ 0063660c bytes f58a1894
- 0063660c ["INT_ADD", "register:40f0:8", ["const:63660c:8", "const:4:8"]]
- 0063660c ["CALL", null, ["callee:00c591e0:8"]]
+ 0063661c ["INT_ADD", "register:40f0:8", ["const:63661c:8", "const:4:8"]]
+ 0063661c ["CALL", null, ["callee:00c591e0:8"]]
- 0063660c bytes 518a1894
+ 0063661c bytes f18a1894
- 0063661c ["INT_ADD", "register:40f0:8", ["const:63661c:8", "const:4:8"]]
- 0063661c ["CALL", null, ["callee:00c591e0:8"]]
+ 0063662c ["INT_ADD", "register:40f0:8", ["const:63662c:8", "const:4:8"]]
+ 0063662c ["CALL", null, ["callee:00c591e0:8"]]
- 0063661c bytes 4d8a1894
+ 0063662c bytes ed8a1894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17b91500b182e4457d7b49c32694d4eb"></a>

### [`00636660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636660.md) → [`00636670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636670.md) FUN_00636670

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0063407c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00634/0063407c.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006368bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006368bc.md) [`006368d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006368d0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0063408c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/0063408c.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006368cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006368cc.md) [`006368e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006368e0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00636700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636660.md#insn-00636700) · [`0063678c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636660.md#insn-0063678c) · [`006367a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636660.md#insn-006367a8)
- 新版 [`00636710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636670.md#insn-00636710) · [`0063679c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636670.md#insn-0063679c) · [`006367b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636670.md#insn-006367b8)

~~~diff
- 00636700 ["INT_ADD", "register:40f0:8", ["const:636700:8", "const:4:8"]]
- 00636700 ["CALL", null, ["callee:00c591c0:8"]]
+ 00636710 ["INT_ADD", "register:40f0:8", ["const:636710:8", "const:4:8"]]
+ 00636710 ["CALL", null, ["callee:00c591c0:8"]]
- 00636700 bytes 0c8a1894
+ 00636710 bytes ac8a1894
- 0063678c ["INT_ADD", "register:40f0:8", ["const:63678c:8", "const:4:8"]]
- 0063678c ["CALL", null, ["callee:006368e0:8"]]
+ 0063679c ["INT_ADD", "register:40f0:8", ["const:63679c:8", "const:4:8"]]
+ 0063679c ["CALL", null, ["callee:006368e0:8"]]
- 0063678c bytes 51000094
+ 0063679c bytes 51000094
- 006367a8 ["INT_ADD", "register:40f0:8", ["const:6367a8:8", "const:4:8"]]
- 006367a8 ["CALL", null, ["callee:00c591e0:8"]]
+ 006367b8 ["INT_ADD", "register:40f0:8", ["const:6367b8:8", "const:4:8"]]
+ 006367b8 ["CALL", null, ["callee:00c591e0:8"]]
- 006367a8 bytes ea891894
+ 006367b8 bytes 8a8a1894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e666764af3ed32d86f1fa06f54b7bbcb"></a>

### [`00636830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636830.md) → [`00636840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636840.md) FUN_00636840

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063686c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636830.md#insn-0063686c) · [`0063687c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636830.md#insn-0063687c) · [`0063688c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636830.md#insn-0063688c)
- 新版 [`0063687c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636840.md#insn-0063687c) · [`0063688c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636840.md#insn-0063688c) · [`0063689c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636840.md#insn-0063689c)

~~~diff
- 0063686c ["INT_ADD", "register:40f0:8", ["const:63686c:8", "const:4:8"]]
- 0063686c ["CALL", null, ["callee:00c591e0:8"]]
+ 0063687c ["INT_ADD", "register:40f0:8", ["const:63687c:8", "const:4:8"]]
+ 0063687c ["CALL", null, ["callee:00c591e0:8"]]
- 0063686c bytes b9891894
+ 0063687c bytes 598a1894
- 0063687c ["INT_ADD", "register:40f0:8", ["const:63687c:8", "const:4:8"]]
- 0063687c ["CALL", null, ["callee:00c591e0:8"]]
+ 0063688c ["INT_ADD", "register:40f0:8", ["const:63688c:8", "const:4:8"]]
+ 0063688c ["CALL", null, ["callee:00c591e0:8"]]
- 0063687c bytes b5891894
+ 0063688c bytes 558a1894
- 0063688c ["INT_ADD", "register:40f0:8", ["const:63688c:8", "const:4:8"]]
- 0063688c ["CALL", null, ["callee:00c591e0:8"]]
+ 0063689c ["INT_ADD", "register:40f0:8", ["const:63689c:8", "const:4:8"]]
+ 0063689c ["CALL", null, ["callee:00c591e0:8"]]
- 0063688c bytes b1891894
+ 0063689c bytes 518a1894
~~~


<a id="compare-b95ec63a8a927f4ae2ac4ae3c7619c77"></a>

### [`006368d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006368d0.md) → [`006368e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006368e0.md) FUN_006368e0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00636660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636660.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00636670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636670.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00636980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006368d0.md#insn-00636980) · [`00636990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006368d0.md#insn-00636990) · [`006369a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006368d0.md#insn-006369a0)
- 新版 [`00636990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006368e0.md#insn-00636990) · [`006369a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006368e0.md#insn-006369a0) · [`006369b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006368e0.md#insn-006369b0)

~~~diff
- 00636980 ["INT_ADD", "register:40f0:8", ["const:636980:8", "const:4:8"]]
- 00636980 ["CALL", null, ["callee:00c591e0:8"]]
+ 00636990 ["INT_ADD", "register:40f0:8", ["const:636990:8", "const:4:8"]]
+ 00636990 ["CALL", null, ["callee:00c591e0:8"]]
- 00636980 bytes 74891894
+ 00636990 bytes 148a1894
- 00636990 ["INT_ADD", "register:40f0:8", ["const:636990:8", "const:4:8"]]
- 00636990 ["CALL", null, ["callee:00c591e0:8"]]
+ 006369a0 ["INT_ADD", "register:40f0:8", ["const:6369a0:8", "const:4:8"]]
+ 006369a0 ["CALL", null, ["callee:00c591e0:8"]]
- 00636990 bytes 70891894
+ 006369a0 bytes 108a1894
- 006369a0 ["INT_ADD", "register:40f0:8", ["const:6369a0:8", "const:4:8"]]
- 006369a0 ["CALL", null, ["callee:00c591e0:8"]]
+ 006369b0 ["INT_ADD", "register:40f0:8", ["const:6369b0:8", "const:4:8"]]
+ 006369b0 ["CALL", null, ["callee:00c591e0:8"]]
- 006369a0 bytes 6c891894
+ 006369b0 bytes 0c8a1894
~~~


<a id="compare-08e7d8e4eacc01b1762576493c284252"></a>

### [`006369b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006369b4.md) → [`006369c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006369c4.md) FUN_006369c4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`0063407c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00634/0063407c.md) [`0066da90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0066d/0066da90.md) [`007b19d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b1/007b19d4.md) [`007cc59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cc/007cc59c.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00636b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636b3c.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 4件 [`0063408c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/0063408c.md) [`0066daa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066d/0066daa0.md) [`007b1b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1b14.md) [`007cc6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cc/007cc6dc.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00636b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636b4c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00636a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006369b4.md#insn-00636a2c) · [`00636a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006369b4.md#insn-00636a50) · [`00636a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/006369b4.md#insn-00636a7c)
- 新版 [`00636a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006369c4.md#insn-00636a3c) · [`00636a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006369c4.md#insn-00636a60) · [`00636a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/006369c4.md#insn-00636a8c)

~~~diff
- 00636a2c ["INT_ADD", "register:40f0:8", ["const:636a2c:8", "const:4:8"]]
- 00636a2c ["CALL", null, ["callee:00c591c0:8"]]
+ 00636a3c ["INT_ADD", "register:40f0:8", ["const:636a3c:8", "const:4:8"]]
+ 00636a3c ["CALL", null, ["callee:00c591c0:8"]]
- 00636a2c bytes 41891894
+ 00636a3c bytes e1891894
- 00636a50 ["INT_ADD", "register:40f0:8", ["const:636a50:8", "const:4:8"]]
- 00636a50 ["CALL", null, ["callee:00c593c0:8"]]
+ 00636a60 ["INT_ADD", "register:40f0:8", ["const:636a60:8", "const:4:8"]]
+ 00636a60 ["CALL", null, ["callee:00c593c0:8"]]
- 00636a50 bytes b8891894
+ 00636a60 bytes 588a1894
- 00636a7c ["INT_ADD", "register:40f0:8", ["const:636a7c:8", "const:4:8"]]
- 00636a7c ["CALL", null, ["callee:00c593c0:8"]]
+ 00636a8c ["INT_ADD", "register:40f0:8", ["const:636a8c:8", "const:4:8"]]
+ 00636a8c ["CALL", null, ["callee:00c593c0:8"]]
- 00636a7c bytes ad891894
+ 00636a8c bytes 4d8a1894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7222aa5e3faf2e30b63e2db20dddd2af"></a>

### [`00637488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637488.md) → [`00637498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637498.md) FUN_00637498

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00637c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637c40.md) · 呼出先 5件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00493e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493e80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00637c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637c50.md) · 呼出先 5件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00493e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493e90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006374fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637488.md#insn-006374fc) · [`00637508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637488.md#insn-00637508) · [`0063751c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637488.md#insn-0063751c)
- 新版 [`0063750c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637498.md#insn-0063750c) · [`00637518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637498.md#insn-00637518) · [`0063752c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637498.md#insn-0063752c)

~~~diff
- 006374fc ["INT_ADD", "register:40f0:8", ["const:6374fc:8", "const:4:8"]]
- 006374fc ["CALL", null, ["callee:00c59270:8"]]
+ 0063750c ["INT_ADD", "register:40f0:8", ["const:63750c:8", "const:4:8"]]
+ 0063750c ["CALL", null, ["callee:00c59270:8"]]
- 006374fc bytes b9861894
+ 0063750c bytes 59871894
- 00637508 ["INT_ADD", "register:40f0:8", ["const:637508:8", "const:4:8"]]
- 00637508 ["CALL", null, ["callee:00493e90:8"]]
+ 00637518 ["INT_ADD", "register:40f0:8", ["const:637518:8", "const:4:8"]]
+ 00637518 ["CALL", null, ["callee:00493e90:8"]]
- 00637508 bytes 5e72f997
+ 00637518 bytes 5e72f997
- 0063751c ["INT_ADD", "register:40f0:8", ["const:63751c:8", "const:4:8"]]
- 0063751c ["CALL", null, ["callee:00c591e0:8"]]
+ 0063752c ["INT_ADD", "register:40f0:8", ["const:63752c:8", "const:4:8"]]
+ 0063752c ["CALL", null, ["callee:00c591e0:8"]]
- 0063751c bytes 8d861894
+ 0063752c bytes 2d871894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1142672cde48d1c642c14db3e95d84a3"></a>

### [`00637920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637920.md) → [`00637930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637930.md) FUN_00637930

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00637a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637a00.md) [`0075ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075ef88.md) · 呼出先 4件 [`0048d6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d6d0.md) [`00493168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493168.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`00637a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637a10.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 4件 [`0048d6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d6e0.md) [`00493178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00637964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637920.md#insn-00637964) · [`00637974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637920.md#insn-00637974) · [`00637984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637920.md#insn-00637984)
- 新版 [`00637974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637930.md#insn-00637974) · [`00637984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637930.md#insn-00637984) · [`00637994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637930.md#insn-00637994)

~~~diff
- 00637964 ["INT_ADD", "register:40f0:8", ["const:637964:8", "const:4:8"]]
- 00637964 ["CALL", null, ["callee:0048d6e0:8"]]
+ 00637974 ["INT_ADD", "register:40f0:8", ["const:637974:8", "const:4:8"]]
+ 00637974 ["CALL", null, ["callee:0048d6e0:8"]]
- 00637964 bytes 5b57f997
+ 00637974 bytes 5b57f997
- 00637974 ["INT_ADD", "register:40f0:8", ["const:637974:8", "const:4:8"]]
- 00637974 ["CALL", null, ["callee:00493178:8"]]
+ 00637984 ["INT_ADD", "register:40f0:8", ["const:637984:8", "const:4:8"]]
+ 00637984 ["CALL", null, ["callee:00493178:8"]]
- 00637974 bytes fd6df997
+ 00637984 bytes fd6df997
- 00637984 ["INT_ADD", "register:40f0:8", ["const:637984:8", "const:4:8"]]
- 00637984 ["CALL", null, ["callee:00c591e0:8"]]
+ 00637994 ["INT_ADD", "register:40f0:8", ["const:637994:8", "const:4:8"]]
+ 00637994 ["CALL", null, ["callee:00c591e0:8"]]
- 00637984 bytes 73851894
+ 00637994 bytes 13861894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de6ff72b26e7685f2f03ea2f94b12e3c"></a>

### [`00637a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637a00.md) → [`00637a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637a10.md) FUN_00637a10

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00637c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637c40.md) [`006391dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006391dc.md) [`0075ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075ef88.md) · 呼出先 5件 [`0043df04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043df04.md) [`00637920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637920.md) [`00637ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637ad8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`00637c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637c50.md) [`006391ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006391ec.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 5件 [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`00637930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637930.md) [`00637ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637ae8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00637a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637a00.md#insn-00637a2c) · [`00637a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637a00.md#insn-00637a38) · [`00637a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637a00.md#insn-00637a48)
- 新版 [`00637a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637a10.md#insn-00637a3c) · [`00637a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637a10.md#insn-00637a48) · [`00637a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637a10.md#insn-00637a58)

~~~diff
- 00637a2c ["INT_ADD", "register:40f0:8", ["const:637a2c:8", "const:4:8"]]
- 00637a2c ["CALL", null, ["callee:00637ae8:8"]]
+ 00637a3c ["INT_ADD", "register:40f0:8", ["const:637a3c:8", "const:4:8"]]
+ 00637a3c ["CALL", null, ["callee:00637ae8:8"]]
- 00637a2c bytes 2b000094
+ 00637a3c bytes 2b000094
- 00637a38 ["INT_ADD", "register:40f0:8", ["const:637a38:8", "const:4:8"]]
- 00637a38 ["CALL", null, ["callee:00637930:8"]]
+ 00637a48 ["INT_ADD", "register:40f0:8", ["const:637a48:8", "const:4:8"]]
+ 00637a48 ["CALL", null, ["callee:00637930:8"]]
- 00637a38 bytes baffff97
+ 00637a48 bytes baffff97
- 00637a48 ["INT_ADD", "register:40f0:8", ["const:637a48:8", "const:4:8"]]
- 00637a48 ["CALL", null, ["callee:0043df14:8"]]
+ 00637a58 ["INT_ADD", "register:40f0:8", ["const:637a58:8", "const:4:8"]]
+ 00637a58 ["CALL", null, ["callee:0043df14:8"]]
- 00637a48 bytes 2f19f897
+ 00637a58 bytes 2f19f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8d7541c27d34d9a8580caced790f397"></a>

### [`00637bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637bb8.md) → [`00637bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637bc8.md) FUN_00637bc8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00637c14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637bb8.md#insn-00637c14) · [`00637c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637bb8.md#insn-00637c24) · [`00637c38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637bb8.md#insn-00637c38)
- 新版 [`00637c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637bc8.md#insn-00637c24) · [`00637c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637bc8.md#insn-00637c34) · [`00637c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637bc8.md#insn-00637c48)

~~~diff
- 00637c14 ["INT_ADD", "register:40f0:8", ["const:637c14:8", "const:4:8"]]
- 00637c14 ["CALL", null, ["callee:00c591e0:8"]]
+ 00637c24 ["INT_ADD", "register:40f0:8", ["const:637c24:8", "const:4:8"]]
+ 00637c24 ["CALL", null, ["callee:00c591e0:8"]]
- 00637c14 bytes cf841894
+ 00637c24 bytes 6f851894
- 00637c24 ["INT_ADD", "register:40f0:8", ["const:637c24:8", "const:4:8"]]
- 00637c24 ["CALL", null, ["callee:00c591e0:8"]]
+ 00637c34 ["INT_ADD", "register:40f0:8", ["const:637c34:8", "const:4:8"]]
+ 00637c34 ["CALL", null, ["callee:00c591e0:8"]]
- 00637c24 bytes cb841894
+ 00637c34 bytes 6b851894
- 00637c38 ["INT_ADD", "register:40f0:8", ["const:637c38:8", "const:4:8"]]
- 00637c38 ["CALL", null, ["callee:00c591e0:8"]]
+ 00637c48 ["INT_ADD", "register:40f0:8", ["const:637c48:8", "const:4:8"]]
+ 00637c48 ["CALL", null, ["callee:00c591e0:8"]]
- 00637c38 bytes c6841894
+ 00637c48 bytes 66851894
~~~


<a id="compare-e37f3d5e25efe415c80d7b89376378c6"></a>

### [`00639178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639178.md) → [`00639188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639188.md) FUN_00639188

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006391b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639178.md#insn-006391b0) · [`006391c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639178.md#insn-006391c0)
- 新版 [`006391c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639188.md#insn-006391c0) · [`006391d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639188.md#insn-006391d0)

~~~diff
- 006391b0 ["INT_ADD", "register:40f0:8", ["const:6391b0:8", "const:4:8"]]
- 006391b0 ["CALL", null, ["callee:00c591e0:8"]]
+ 006391c0 ["INT_ADD", "register:40f0:8", ["const:6391c0:8", "const:4:8"]]
+ 006391c0 ["CALL", null, ["callee:00c591e0:8"]]
- 006391b0 bytes 687f1894
+ 006391c0 bytes 08801894
- 006391c0 ["INT_ADD", "register:40f0:8", ["const:6391c0:8", "const:4:8"]]
- 006391c0 ["CALL", null, ["callee:00c591e0:8"]]
+ 006391d0 ["INT_ADD", "register:40f0:8", ["const:6391d0:8", "const:4:8"]]
+ 006391d0 ["CALL", null, ["callee:00c591e0:8"]]
- 006391c0 bytes 647f1894
+ 006391d0 bytes 04801894
~~~


<a id="compare-6ab35f1cf1c9b5cb5907f3de6dad8539"></a>

### [`006396c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006396c4.md) → [`006396d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006396d4.md) FUN_006396d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006396e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006396c4.md#insn-006396e4) · [`0063970c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006396c4.md#insn-0063970c) · [`00639714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006396c4.md#insn-00639714)
- 新版 [`006396f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006396d4.md#insn-006396f4) · [`0063971c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006396d4.md#insn-0063971c) · [`00639724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006396d4.md#insn-00639724)

~~~diff
- 006396e4 ["INT_ADD", "register:40f0:8", ["const:6396e4:8", "const:4:8"]]
- 006396e4 ["CALL", null, ["callee:00c55020:8"]]
+ 006396f4 ["INT_ADD", "register:40f0:8", ["const:6396f4:8", "const:4:8"]]
+ 006396f4 ["CALL", null, ["callee:00c55020:8"]]
- 006396e4 bytes ab6d1894
+ 006396f4 bytes 4b6e1894
- 0063970c ["COPY", "register:0:8", ["register:4040:8"]]
- 0063970c ["INT_ADD", "register:40f0:8", ["const:63970c:8", "const:4:8"]]
- 0063970c ["CALLIND", null, ["register:0:8"]]
+ 0063971c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0063971c ["INT_ADD", "register:40f0:8", ["const:63971c:8", "const:4:8"]]
+ 0063971c ["CALLIND", null, ["register:0:8"]]
- 0063970c bytes 00013fd6
+ 0063971c bytes 00013fd6
- 00639714 ["INT_ADD", "register:40f0:8", ["const:639714:8", "const:4:8"]]
- 00639714 ["CALL", null, ["callee:00c591b0:8"]]
+ 00639724 ["INT_ADD", "register:40f0:8", ["const:639724:8", "const:4:8"]]
+ 00639724 ["CALL", null, ["callee:00c591b0:8"]]
- 00639714 bytes 037e1894
+ 00639724 bytes a37e1894
~~~


<a id="compare-03d7be45272bb83f7c7e8e4e30bbfb78"></a>

### [`00639730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639730.md) → [`00639740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639740.md) FUN_00639740

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063974c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639730.md#insn-0063974c) · [`0063976c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639730.md#insn-0063976c)
- 新版 [`0063975c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639740.md#insn-0063975c) · [`0063977c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639740.md#insn-0063977c)

~~~diff
- 0063974c ["INT_ADD", "register:40f0:8", ["const:63974c:8", "const:4:8"]]
- 0063974c ["CALL", null, ["callee:00c55020:8"]]
+ 0063975c ["INT_ADD", "register:40f0:8", ["const:63975c:8", "const:4:8"]]
+ 0063975c ["CALL", null, ["callee:00c55020:8"]]
- 0063974c bytes 916d1894
+ 0063975c bytes 316e1894
- 0063976c ["COPY", "register:0:8", ["register:4040:8"]]
- 0063976c ["INT_ADD", "register:40f0:8", ["const:63976c:8", "const:4:8"]]
- 0063976c ["CALLIND", null, ["register:0:8"]]
+ 0063977c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0063977c ["INT_ADD", "register:40f0:8", ["const:63977c:8", "const:4:8"]]
+ 0063977c ["CALLIND", null, ["register:0:8"]]
- 0063976c bytes 00013fd6
+ 0063977c bytes 00013fd6
~~~


<a id="compare-b2a974aebaa43334f376e0a23a12896d"></a>

### [`00639780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639780.md) → [`00639790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639790.md) FUN_00639790

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`00637c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637c40.md) [`00733c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00733/00733c4c.md) [`0073434c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00734/0073434c.md) [`007384ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00738/007384ec.md) [`0088d874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0088d/0088d874.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`006398ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006398ac.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 6件 [`00637c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637c50.md) [`00733c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00733/00733c58.md) [`00734358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/00734358.md) [`007384f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/007384f8.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`006398bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006398bc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006397b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639780.md#insn-006397b4) · [`006397d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639780.md#insn-006397d4) · [`00639810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639780.md#insn-00639810)
- 新版 [`006397c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639790.md#insn-006397c4) · [`006397e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639790.md#insn-006397e4) · [`00639820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639790.md#insn-00639820)

~~~diff
- 006397b4 ["INT_ADD", "register:40f0:8", ["const:6397b4:8", "const:4:8"]]
- 006397b4 ["CALL", null, ["callee:006398bc:8"]]
+ 006397c4 ["INT_ADD", "register:40f0:8", ["const:6397c4:8", "const:4:8"]]
+ 006397c4 ["CALL", null, ["callee:006398bc:8"]]
- 006397b4 bytes 3e000094
+ 006397c4 bytes 3e000094
- 006397d4 ["INT_ADD", "register:40f0:8", ["const:6397d4:8", "const:4:8"]]
- 006397d4 ["CALL", null, ["callee:00c591c0:8"]]
+ 006397e4 ["INT_ADD", "register:40f0:8", ["const:6397e4:8", "const:4:8"]]
+ 006397e4 ["CALL", null, ["callee:00c591c0:8"]]
- 006397d4 bytes d77d1894
+ 006397e4 bytes 777e1894
- 00639810 ["INT_ADD", "register:40f0:8", ["const:639810:8", "const:4:8"]]
- 00639810 ["CALL", null, ["callee:0043be90:8"]]
+ 00639820 ["INT_ADD", "register:40f0:8", ["const:639820:8", "const:4:8"]]
+ 00639820 ["CALL", null, ["callee:0043be90:8"]]
- 00639810 bytes 9c09f897
+ 00639820 bytes 9c09f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-605d6e38f8089f39bf2ef489edafe917"></a>

### [`006398ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006398ac.md) → [`006398bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006398bc.md) FUN_006398bc

採用 · 移動量 `+0x10` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`00637c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637c40.md) [`00639780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639780.md) [`007398ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00739/007398ac.md) [`0073a470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0073a/0073a470.md) [`008900c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00890/008900c4.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 8件 [`00637c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637c50.md) [`00639790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639790.md) [`007398b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00739/007398b8.md) [`0073a47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a47c.md) [`0089042c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089042c.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00639930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006398ac.md#insn-00639930) · [`0063995c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006398ac.md#insn-0063995c)
- 新版 [`00639940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006398bc.md#insn-00639940) · [`0063996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006398bc.md#insn-0063996c)

~~~diff
- 00639930 ["INT_ADD", "register:40f0:8", ["const:639930:8", "const:4:8"]]
- 00639930 ["CALL", null, ["callee:00c59380:8"]]
+ 00639940 ["INT_ADD", "register:40f0:8", ["const:639940:8", "const:4:8"]]
+ 00639940 ["CALL", null, ["callee:00c59380:8"]]
- 00639930 bytes f07d1894
+ 00639940 bytes 907e1894
- 0063995c ["INT_ADD", "register:40f0:8", ["const:63995c:8", "const:4:8"]]
- 0063995c ["CALL", null, ["callee:00c59380:8"]]
+ 0063996c ["INT_ADD", "register:40f0:8", ["const:63996c:8", "const:4:8"]]
+ 0063996c ["CALL", null, ["callee:00c59380:8"]]
- 0063995c bytes e57d1894
+ 0063996c bytes 857e1894
~~~


<a id="compare-b59dbd86836806c271328ee45a8a7ea8"></a>

### [`006399b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006399b0.md) → [`006399c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006399c0.md) FUN_006399c0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006399e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006399b0.md#insn-006399e8)
- 新版 [`006399f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006399c0.md#insn-006399f8)

~~~diff
- 006399e8 ["INT_ADD", "register:40f0:8", ["const:6399e8:8", "const:4:8"]]
- 006399e8 ["CALL", null, ["callee:00c591e0:8"]]
+ 006399f8 ["INT_ADD", "register:40f0:8", ["const:6399f8:8", "const:4:8"]]
+ 006399f8 ["CALL", null, ["callee:00c591e0:8"]]
- 006399e8 bytes 5a7d1894
+ 006399f8 bytes fa7d1894
~~~


<a id="compare-49ece5e5bf4ca9ac8824a3985bcdd801"></a>

### [`00639a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639a00.md) → [`00639a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639a10.md) FUN_00639a10

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00637c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637c40.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00639c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639c30.md) [`00639e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639e28.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00637c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637c50.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00639c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639c40.md) [`00639e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639e38.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00639aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639a00.md#insn-00639aa0) · [`00639b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639a00.md#insn-00639b38) · [`00639b7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639a00.md#insn-00639b7c)
- 新版 [`00639ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639a10.md#insn-00639ab0) · [`00639b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639a10.md#insn-00639b48) · [`00639b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639a10.md#insn-00639b8c)

~~~diff
- 00639aa0 ["INT_ADD", "register:40f0:8", ["const:639aa0:8", "const:4:8"]]
- 00639aa0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00639ab0 ["INT_ADD", "register:40f0:8", ["const:639ab0:8", "const:4:8"]]
+ 00639ab0 ["CALL", null, ["callee:00c591c0:8"]]
- 00639aa0 bytes 247d1894
+ 00639ab0 bytes c47d1894
- 00639b38 ["INT_ADD", "register:40f0:8", ["const:639b38:8", "const:4:8"]]
- 00639b38 ["CALL", null, ["callee:00639c40:8"]]
+ 00639b48 ["INT_ADD", "register:40f0:8", ["const:639b48:8", "const:4:8"]]
+ 00639b48 ["CALL", null, ["callee:00639c40:8"]]
- 00639b38 bytes 3e000094
+ 00639b48 bytes 3e000094
- 00639b7c ["INT_ADD", "register:40f0:8", ["const:639b7c:8", "const:4:8"]]
- 00639b7c ["CALL", null, ["callee:00c591e0:8"]]
+ 00639b8c ["INT_ADD", "register:40f0:8", ["const:639b8c:8", "const:4:8"]]
+ 00639b8c ["CALL", null, ["callee:00c591e0:8"]]
- 00639b7c bytes f57c1894
+ 00639b8c bytes 957d1894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90c155de504b831677f5dccb2289d3bc"></a>

### [`00639c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639c30.md) → [`00639c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639c40.md) FUN_00639c40

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00639a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639a00.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00639a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639a10.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00639d14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639c30.md#insn-00639d14) · [`00639d24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639c30.md#insn-00639d24) · [`00639d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639c30.md#insn-00639d34)
- 新版 [`00639d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639c40.md#insn-00639d24) · [`00639d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639c40.md#insn-00639d34) · [`00639d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639c40.md#insn-00639d44)

~~~diff
- 00639d14 ["INT_ADD", "register:40f0:8", ["const:639d14:8", "const:4:8"]]
- 00639d14 ["CALL", null, ["callee:00c591e0:8"]]
+ 00639d24 ["INT_ADD", "register:40f0:8", ["const:639d24:8", "const:4:8"]]
+ 00639d24 ["CALL", null, ["callee:00c591e0:8"]]
- 00639d14 bytes 8f7c1894
+ 00639d24 bytes 2f7d1894
- 00639d24 ["INT_ADD", "register:40f0:8", ["const:639d24:8", "const:4:8"]]
- 00639d24 ["CALL", null, ["callee:00c591e0:8"]]
+ 00639d34 ["INT_ADD", "register:40f0:8", ["const:639d34:8", "const:4:8"]]
+ 00639d34 ["CALL", null, ["callee:00c591e0:8"]]
- 00639d24 bytes 8b7c1894
+ 00639d34 bytes 2b7d1894
- 00639d34 ["INT_ADD", "register:40f0:8", ["const:639d34:8", "const:4:8"]]
- 00639d34 ["CALL", null, ["callee:00c591e0:8"]]
+ 00639d44 ["INT_ADD", "register:40f0:8", ["const:639d44:8", "const:4:8"]]
+ 00639d44 ["CALL", null, ["callee:00c591e0:8"]]
- 00639d34 bytes 877c1894
+ 00639d44 bytes 277d1894
~~~


<a id="compare-f4c5e353ec3bd489c56ec1937248632f"></a>

### [`00639d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639d88.md) → [`00639d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639d98.md) FUN_00639d98

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00639dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639d88.md#insn-00639dd8) · [`00639de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639d88.md#insn-00639de8) · [`00639df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639d88.md#insn-00639df8)
- 新版 [`00639de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639d98.md#insn-00639de8) · [`00639df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639d98.md#insn-00639df8) · [`00639e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639d98.md#insn-00639e08)

~~~diff
- 00639dd8 ["INT_ADD", "register:40f0:8", ["const:639dd8:8", "const:4:8"]]
- 00639dd8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00639de8 ["INT_ADD", "register:40f0:8", ["const:639de8:8", "const:4:8"]]
+ 00639de8 ["CALL", null, ["callee:00c591e0:8"]]
- 00639dd8 bytes 5e7c1894
+ 00639de8 bytes fe7c1894
- 00639de8 ["INT_ADD", "register:40f0:8", ["const:639de8:8", "const:4:8"]]
- 00639de8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00639df8 ["INT_ADD", "register:40f0:8", ["const:639df8:8", "const:4:8"]]
+ 00639df8 ["CALL", null, ["callee:00c591e0:8"]]
- 00639de8 bytes 5a7c1894
+ 00639df8 bytes fa7c1894
- 00639df8 ["INT_ADD", "register:40f0:8", ["const:639df8:8", "const:4:8"]]
- 00639df8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00639e08 ["INT_ADD", "register:40f0:8", ["const:639e08:8", "const:4:8"]]
+ 00639e08 ["CALL", null, ["callee:00c591e0:8"]]
- 00639df8 bytes 567c1894
+ 00639e08 bytes f67c1894
~~~


<a id="compare-94f583e3631c51e3584dbfc8f5a46a24"></a>

### [`00639e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639e3c.md) → [`00639e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639e4c.md) FUN_00639e4c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00637c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637c40.md) · 呼出先 3件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00639ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639ee4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00637c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637c50.md) · 呼出先 3件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00639ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639ef4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00639e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639e3c.md#insn-00639e4c) · [`00639eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639e3c.md#insn-00639eb8) · [`00639ec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639e3c.md#insn-00639ec8)
- 新版 [`00639e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639e4c.md#insn-00639e5c) · [`00639ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639e4c.md#insn-00639ec8) · [`00639ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639e4c.md#insn-00639ed8)

~~~diff
- 00639e4c ["INT_ADD", "register:40f0:8", ["const:639e4c:8", "const:4:8"]]
- 00639e4c ["CALL", null, ["callee:00639ef4:8"]]
+ 00639e5c ["INT_ADD", "register:40f0:8", ["const:639e5c:8", "const:4:8"]]
+ 00639e5c ["CALL", null, ["callee:00639ef4:8"]]
- 00639e4c bytes 26000094
+ 00639e5c bytes 26000094
- 00639eb8 ["INT_ADD", "register:40f0:8", ["const:639eb8:8", "const:4:8"]]
- 00639eb8 ["CALL", null, ["callee:00494980:8"]]
+ 00639ec8 ["INT_ADD", "register:40f0:8", ["const:639ec8:8", "const:4:8"]]
+ 00639ec8 ["CALL", null, ["callee:00494980:8"]]
- 00639eb8 bytes ae6af997
+ 00639ec8 bytes ae6af997
- 00639ec8 ["INT_ADD", "register:40f0:8", ["const:639ec8:8", "const:4:8"]]
- 00639ec8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00639ed8 ["INT_ADD", "register:40f0:8", ["const:639ed8:8", "const:4:8"]]
+ 00639ed8 ["CALL", null, ["callee:00c591e0:8"]]
- 00639ec8 bytes 227c1894
+ 00639ed8 bytes c27c1894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46d3052af726caadb6060819367d49cc"></a>

### [`00639ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639ee4.md) → [`00639ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639ef4.md) FUN_00639ef4

採用 · 移動量 `+0x10` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00639e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639e3c.md) [`00b776cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b776cc.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`00639e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639e4c.md) [`00b77950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77950.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00639f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639ee4.md#insn-00639f50) · [`00639fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639ee4.md#insn-00639fac)
- 新版 [`00639f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639ef4.md#insn-00639f60) · [`00639fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639ef4.md#insn-00639fbc)

~~~diff
- 00639f50 ["INT_ADD", "register:40f0:8", ["const:639f50:8", "const:4:8"]]
- 00639f50 ["CALL", null, ["callee:00c59380:8"]]
+ 00639f60 ["INT_ADD", "register:40f0:8", ["const:639f60:8", "const:4:8"]]
+ 00639f60 ["CALL", null, ["callee:00c59380:8"]]
- 00639f50 bytes 687c1894
+ 00639f60 bytes 087d1894
- 00639fac ["INT_ADD", "register:40f0:8", ["const:639fac:8", "const:4:8"]]
- 00639fac ["CALL", null, ["callee:00c59380:8"]]
+ 00639fbc ["INT_ADD", "register:40f0:8", ["const:639fbc:8", "const:4:8"]]
+ 00639fbc ["CALL", null, ["callee:00c59380:8"]]
- 00639fac bytes 517c1894
+ 00639fbc bytes f17c1894
~~~


<a id="compare-703e3667e48c3cf29d27838d817981ce"></a>

### [`0063a190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a190.md) → [`0063a1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a1a0.md) FUN_0063a1a0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006391dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006391dc.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`006391ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006391ec.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063a1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a190.md#insn-0063a1ac) · [`0063a1cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a190.md#insn-0063a1cc)
- 新版 [`0063a1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a1a0.md#insn-0063a1bc) · [`0063a1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a1a0.md#insn-0063a1dc)

~~~diff
- 0063a1ac ["INT_ADD", "register:40f0:8", ["const:63a1ac:8", "const:4:8"]]
- 0063a1ac ["CALL", null, ["callee:00c55020:8"]]
+ 0063a1bc ["INT_ADD", "register:40f0:8", ["const:63a1bc:8", "const:4:8"]]
+ 0063a1bc ["CALL", null, ["callee:00c55020:8"]]
- 0063a1ac bytes f96a1894
+ 0063a1bc bytes 996b1894
- 0063a1cc ["COPY", "register:0:8", ["register:4040:8"]]
- 0063a1cc ["INT_ADD", "register:40f0:8", ["const:63a1cc:8", "const:4:8"]]
- 0063a1cc ["CALLIND", null, ["register:0:8"]]
+ 0063a1dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0063a1dc ["INT_ADD", "register:40f0:8", ["const:63a1dc:8", "const:4:8"]]
+ 0063a1dc ["CALLIND", null, ["register:0:8"]]
- 0063a1cc bytes 00013fd6
+ 0063a1dc bytes 00013fd6
~~~


<a id="compare-31346fea671867c69e02461cb3fe236c"></a>

### [`0063a1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a1e0.md) → [`0063a1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a1f0.md) FUN_0063a1f0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006391dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006391dc.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`006391ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006391ec.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063a200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a1e0.md#insn-0063a200) · [`0063a214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a1e0.md#insn-0063a214) · [`0063a21c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a1e0.md#insn-0063a21c)
- 新版 [`0063a210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a1f0.md#insn-0063a210) · [`0063a224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a1f0.md#insn-0063a224) · [`0063a22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a1f0.md#insn-0063a22c)

~~~diff
- 0063a200 ["INT_ADD", "register:40f0:8", ["const:63a200:8", "const:4:8"]]
- 0063a200 ["CALL", null, ["callee:00c55020:8"]]
+ 0063a210 ["INT_ADD", "register:40f0:8", ["const:63a210:8", "const:4:8"]]
+ 0063a210 ["CALL", null, ["callee:00c55020:8"]]
- 0063a200 bytes e46a1894
+ 0063a210 bytes 846b1894
- 0063a214 ["COPY", "register:0:8", ["register:4040:8"]]
- 0063a214 ["INT_ADD", "register:40f0:8", ["const:63a214:8", "const:4:8"]]
- 0063a214 ["CALLIND", null, ["register:0:8"]]
+ 0063a224 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0063a224 ["INT_ADD", "register:40f0:8", ["const:63a224:8", "const:4:8"]]
+ 0063a224 ["CALLIND", null, ["register:0:8"]]
- 0063a214 bytes 00013fd6
+ 0063a224 bytes 00013fd6
- 0063a21c ["INT_ADD", "register:40f0:8", ["const:63a21c:8", "const:4:8"]]
- 0063a21c ["CALL", null, ["callee:00c591b0:8"]]
+ 0063a22c ["INT_ADD", "register:40f0:8", ["const:63a22c:8", "const:4:8"]]
+ 0063a22c ["CALL", null, ["callee:00c591b0:8"]]
- 0063a21c bytes 417b1894
+ 0063a22c bytes e17b1894
~~~


<a id="compare-2e5dcdc161cd8aaf02895ef33c16faf5"></a>

### [`0063a230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a230.md) → [`0063a240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a240.md) FUN_0063a240

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063a264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a230.md#insn-0063a264) · [`0063a278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a230.md#insn-0063a278) · [`0063a28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a230.md#insn-0063a28c)
- 新版 [`0063a274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a240.md#insn-0063a274) · [`0063a288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a240.md#insn-0063a288) · [`0063a29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a240.md#insn-0063a29c)

~~~diff
- 0063a264 ["INT_ADD", "register:40f0:8", ["const:63a264:8", "const:4:8"]]
- 0063a264 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0063a274 ["INT_ADD", "register:40f0:8", ["const:63a274:8", "const:4:8"]]
+ 0063a274 ["CALL", null, ["callee:00c54ff0:8"]]
- 0063a264 bytes bf6a1894
+ 0063a274 bytes 5f6b1894
- 0063a278 ["COPY", "register:0:8", ["register:4040:8"]]
- 0063a278 ["INT_ADD", "register:40f0:8", ["const:63a278:8", "const:4:8"]]
- 0063a278 ["CALLIND", null, ["register:0:8"]]
+ 0063a288 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0063a288 ["INT_ADD", "register:40f0:8", ["const:63a288:8", "const:4:8"]]
+ 0063a288 ["CALLIND", null, ["register:0:8"]]
- 0063a278 bytes 00013fd6
+ 0063a288 bytes 00013fd6
- 0063a28c ["INT_ADD", "register:40f0:8", ["const:63a28c:8", "const:4:8"]]
- 0063a28c ["CALL", null, ["callee:00c55020:8"]]
+ 0063a29c ["INT_ADD", "register:40f0:8", ["const:63a29c:8", "const:4:8"]]
+ 0063a29c ["CALL", null, ["callee:00c55020:8"]]
- 0063a28c bytes c16a1894
+ 0063a29c bytes 616b1894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83aaf4ecfd155480bcd2cbe5a14661f3"></a>

### [`0063a518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a518.md) → [`0063a528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a528.md) FUN_0063a528

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063a538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a518.md#insn-0063a538) · [`0063a560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a518.md#insn-0063a560) · [`0063a568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a518.md#insn-0063a568)
- 新版 [`0063a548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a528.md#insn-0063a548) · [`0063a570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a528.md#insn-0063a570) · [`0063a578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a528.md#insn-0063a578)

~~~diff
- 0063a538 ["INT_ADD", "register:40f0:8", ["const:63a538:8", "const:4:8"]]
- 0063a538 ["CALL", null, ["callee:00c55020:8"]]
+ 0063a548 ["INT_ADD", "register:40f0:8", ["const:63a548:8", "const:4:8"]]
+ 0063a548 ["CALL", null, ["callee:00c55020:8"]]
- 0063a538 bytes 166a1894
+ 0063a548 bytes b66a1894
- 0063a560 ["COPY", "register:0:8", ["register:4040:8"]]
- 0063a560 ["INT_ADD", "register:40f0:8", ["const:63a560:8", "const:4:8"]]
- 0063a560 ["CALLIND", null, ["register:0:8"]]
+ 0063a570 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0063a570 ["INT_ADD", "register:40f0:8", ["const:63a570:8", "const:4:8"]]
+ 0063a570 ["CALLIND", null, ["register:0:8"]]
- 0063a560 bytes 00013fd6
+ 0063a570 bytes 00013fd6
- 0063a568 ["INT_ADD", "register:40f0:8", ["const:63a568:8", "const:4:8"]]
- 0063a568 ["CALL", null, ["callee:00c591b0:8"]]
+ 0063a578 ["INT_ADD", "register:40f0:8", ["const:63a578:8", "const:4:8"]]
+ 0063a578 ["CALL", null, ["callee:00c591b0:8"]]
- 0063a568 bytes 6e7a1894
+ 0063a578 bytes 0e7b1894
~~~


<a id="compare-3dd2eeaa67ec0b5c2aadb01fdca72998"></a>

### [`0063a584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a584.md) → [`0063a594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a594.md) FUN_0063a594

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006391dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006391dc.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`006391ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006391ec.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063a5a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a584.md#insn-0063a5a4) · [`0063a5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a584.md#insn-0063a5b8) · [`0063a5d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063a/0063a584.md#insn-0063a5d8)
- 新版 [`0063a5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a594.md#insn-0063a5b4) · [`0063a5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a594.md#insn-0063a5c8) · [`0063a5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a594.md#insn-0063a5e8)

~~~diff
- 0063a5a4 ["INT_ADD", "register:40f0:8", ["const:63a5a4:8", "const:4:8"]]
- 0063a5a4 ["CALL", null, ["callee:00c55020:8"]]
+ 0063a5b4 ["INT_ADD", "register:40f0:8", ["const:63a5b4:8", "const:4:8"]]
+ 0063a5b4 ["CALL", null, ["callee:00c55020:8"]]
- 0063a5a4 bytes fb691894
+ 0063a5b4 bytes 9b6a1894
- 0063a5b8 ["INT_ADD", "register:40f0:8", ["const:63a5b8:8", "const:4:8"]]
- 0063a5b8 ["CALL", null, ["callee:00c591e0:8"]]
+ 0063a5c8 ["INT_ADD", "register:40f0:8", ["const:63a5c8:8", "const:4:8"]]
+ 0063a5c8 ["CALL", null, ["callee:00c591e0:8"]]
- 0063a5b8 bytes 667a1894
+ 0063a5c8 bytes 067b1894
- 0063a5d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0063a5d8 ["INT_ADD", "register:40f0:8", ["const:63a5d8:8", "const:4:8"]]
- 0063a5d8 ["CALLIND", null, ["register:0:8"]]
+ 0063a5e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0063a5e8 ["INT_ADD", "register:40f0:8", ["const:63a5e8:8", "const:4:8"]]
+ 0063a5e8 ["CALLIND", null, ["register:0:8"]]
- 0063a5d8 bytes 00013fd6
+ 0063a5e8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b11eb3b744457d5e844abd9a46586a4"></a>

### [`0063c848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063c/0063c848.md) → [`0063c858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063c/0063c858.md) FUN_0063c858

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0063d534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063d/0063d534.md) · 呼出先 7件 [`00467bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467bc0.md) [`00467e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e8c.md) [`0046c0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0b4.md) [`0046eb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046eb00.md) [`00470414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470414.md)
- 新版 呼出元 1件 [`0063d544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063d544.md) · 呼出先 7件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) [`0046eb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb10.md) [`00470424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470424.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063c864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063c/0063c848.md#insn-0063c864) · [`0063c878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063c/0063c848.md#insn-0063c878) · [`0063c8b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063c/0063c848.md#insn-0063c8b0)
- 新版 [`0063c874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063c/0063c858.md#insn-0063c874) · [`0063c888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063c/0063c858.md#insn-0063c888) · [`0063c8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063c/0063c858.md#insn-0063c8c0)

~~~diff
- 0063c864 ["INT_ADD", "register:40f0:8", ["const:63c864:8", "const:4:8"]]
- 0063c864 ["CALL", null, ["callee:00852654:8"]]
+ 0063c874 ["INT_ADD", "register:40f0:8", ["const:63c874:8", "const:4:8"]]
+ 0063c874 ["CALL", null, ["callee:00852654:8"]]
- 0063c864 bytes 26570894
+ 0063c874 bytes 78570894
- 0063c878 ["INT_ADD", "register:40f0:8", ["const:63c878:8", "const:4:8"]]
- 0063c878 ["CALL", null, ["callee:00470450:8"]]
+ 0063c888 ["INT_ADD", "register:40f0:8", ["const:63c888:8", "const:4:8"]]
+ 0063c888 ["CALL", null, ["callee:00470450:8"]]
- 0063c878 bytes f2cef897
+ 0063c888 bytes f2cef897
- 0063c8b0 ["INT_ADD", "register:40f0:8", ["const:63c8b0:8", "const:4:8"]]
- 0063c8b0 ["CALL", null, ["callee:0046eb10:8"]]
+ 0063c8c0 ["INT_ADD", "register:40f0:8", ["const:63c8c0:8", "const:4:8"]]
+ 0063c8c0 ["CALL", null, ["callee:0046eb10:8"]]
- 0063c8b0 bytes 94c8f897
+ 0063c8c0 bytes 94c8f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7859e5c63fb5dbb52e351ee2c5c29a67"></a>

### [`0063c9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063c/0063c9bc.md) → [`0063c9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063c/0063c9cc.md) FUN_0063c9cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`006ea990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ea/006ea990.md) [`006eeb48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ee/006eeb48.md) [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) [`006fb5fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006fb/006fb5fc.md) [`006fde34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006fd/006fde34.md) · 呼出先 13件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`0063ba24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063b/0063ba24.md) [`0063d10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063d/0063d10c.md) [`00652efc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00652/00652efc.md)
- 新版 呼出元 5件 [`006ea99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ea/006ea99c.md) [`006eeb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ee/006eeb54.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`006fb608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb608.md) [`006fde40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fde40.md) · 呼出先 13件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0063ba34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063b/0063ba34.md) [`0063d11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063d11c.md) [`00652f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/00652f0c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063c9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063c/0063c9bc.md#insn-0063c9e4) · [`0063c9f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063c/0063c9bc.md#insn-0063c9f4) · [`0063ca10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063c/0063c9bc.md#insn-0063ca10)
- 新版 [`0063c9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063c/0063c9cc.md#insn-0063c9f4) · [`0063ca04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063c/0063c9cc.md#insn-0063ca04) · [`0063ca20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063c/0063c9cc.md#insn-0063ca20)

~~~diff
- 0063c9e4 ["INT_ADD", "register:40f0:8", ["const:63c9e4:8", "const:4:8"]]
- 0063c9e4 ["CALL", null, ["callee:0071c2ec:8"]]
+ 0063c9f4 ["INT_ADD", "register:40f0:8", ["const:63c9f4:8", "const:4:8"]]
+ 0063c9f4 ["CALL", null, ["callee:0071c2ec:8"]]
- 0063c9e4 bytes 3f7e0394
+ 0063c9f4 bytes 3e7e0394
- 0063c9f4 ["INT_ADD", "register:40f0:8", ["const:63c9f4:8", "const:4:8"]]
- 0063c9f4 ["CALL", null, ["callee:0063d11c:8"]]
+ 0063ca04 ["INT_ADD", "register:40f0:8", ["const:63ca04:8", "const:4:8"]]
+ 0063ca04 ["CALL", null, ["callee:0063d11c:8"]]
- 0063c9f4 bytes c6010094
+ 0063ca04 bytes c6010094
- 0063ca10 ["INT_ADD", "register:40f0:8", ["const:63ca10:8", "const:4:8"]]
- 0063ca10 ["CALL", null, ["callee:00c59270:8"]]
+ 0063ca20 ["INT_ADD", "register:40f0:8", ["const:63ca20:8", "const:4:8"]]
+ 0063ca20 ["CALL", null, ["callee:00c59270:8"]]
- 0063ca10 bytes 74711894
+ 0063ca20 bytes 14721894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86ba283b11e421cfd7e12b83f8c14d1f"></a>

### [`0063d10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063d/0063d10c.md) → [`0063d11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063d11c.md) FUN_0063d11c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0063c9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063c/0063c9bc.md) [`0064e76c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064e/0064e76c.md) [`0064e930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064e/0064e930.md) [`006ea990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ea/006ea990.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`0063ba24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063b/0063ba24.md) [`00652efc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00652/00652efc.md) [`0071c2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0071c/0071c2e0.md)
- 新版 呼出元 4件 [`0063c9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063c/0063c9cc.md) [`0064e77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064e/0064e77c.md) [`0064e940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064e/0064e940.md) [`006ea99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ea/006ea99c.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0063ba34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063b/0063ba34.md) [`00652f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/00652f0c.md) [`0071c2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071c/0071c2ec.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063d138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063d/0063d10c.md#insn-0063d138) · [`0063d198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063d/0063d10c.md#insn-0063d198) · [`0063d1a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063d/0063d10c.md#insn-0063d1a4)
- 新版 [`0063d148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063d11c.md#insn-0063d148) · [`0063d1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063d11c.md#insn-0063d1a8) · [`0063d1b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063d11c.md#insn-0063d1b4)

~~~diff
- 0063d138 ["INT_ADD", "register:40f0:8", ["const:63d138:8", "const:4:8"]]
- 0063d138 ["CALL", null, ["callee:0071c2ec:8"]]
+ 0063d148 ["INT_ADD", "register:40f0:8", ["const:63d148:8", "const:4:8"]]
+ 0063d148 ["CALL", null, ["callee:0071c2ec:8"]]
- 0063d138 bytes 6a7c0394
+ 0063d148 bytes 697c0394
- 0063d198 ["INT_ADD", "register:40f0:8", ["const:63d198:8", "const:4:8"]]
- 0063d198 ["CALL", null, ["callee:0063ba34:8"]]
+ 0063d1a8 ["INT_ADD", "register:40f0:8", ["const:63d1a8:8", "const:4:8"]]
+ 0063d1a8 ["CALL", null, ["callee:0063ba34:8"]]
- 0063d198 bytes 23faff97
+ 0063d1a8 bytes 23faff97
- 0063d1a4 ["INT_ADD", "register:40f0:8", ["const:63d1a4:8", "const:4:8"]]
- 0063d1a4 ["CALL", null, ["callee:0071c2ec:8"]]
+ 0063d1b4 ["INT_ADD", "register:40f0:8", ["const:63d1b4:8", "const:4:8"]]
+ 0063d1b4 ["CALL", null, ["callee:0071c2ec:8"]]
- 0063d1a4 bytes 4f7c0394
+ 0063d1b4 bytes 4e7c0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81beb177dbcd2306a6163368285dcd33"></a>

### [`0063d44c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063d/0063d44c.md) → [`0063d45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063d45c.md) FUN_0063d45c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`0064f0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064f/0064f0a8.md) [`006bc0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bc/006bc0a0.md) [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) [`00720498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00720/00720498.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 6件 [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`007204a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00720/007204a4.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063d46c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063d/0063d44c.md#insn-0063d46c) · [`0063d48c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063d/0063d44c.md#insn-0063d48c)
- 新版 [`0063d47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063d45c.md#insn-0063d47c) · [`0063d49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063d45c.md#insn-0063d49c)

~~~diff
- 0063d46c ["INT_ADD", "register:40f0:8", ["const:63d46c:8", "const:4:8"]]
- 0063d46c ["CALL", null, ["callee:00c55020:8"]]
+ 0063d47c ["INT_ADD", "register:40f0:8", ["const:63d47c:8", "const:4:8"]]
+ 0063d47c ["CALL", null, ["callee:00c55020:8"]]
- 0063d46c bytes 495e1894
+ 0063d47c bytes e95e1894
- 0063d48c ["COPY", "register:0:8", ["register:4040:8"]]
- 0063d48c ["INT_ADD", "register:40f0:8", ["const:63d48c:8", "const:4:8"]]
- 0063d48c ["CALLIND", null, ["register:0:8"]]
+ 0063d49c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0063d49c ["INT_ADD", "register:40f0:8", ["const:63d49c:8", "const:4:8"]]
+ 0063d49c ["CALLIND", null, ["register:0:8"]]
- 0063d48c bytes 00013fd6
+ 0063d49c bytes 00013fd6
~~~


<a id="compare-bd6aa7ab91d035900867f4b9a2c43a9f"></a>

### [`0063d4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063d/0063d4a0.md) → [`0063d4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063d4b0.md) FUN_0063d4b0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006b2f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b2f64.md) · 呼出先 1件 [`0063c088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063c/0063c088.md)
- 新版 呼出元 1件 [`006b2f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2f74.md) · 呼出先 1件 [`0063c098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063c/0063c098.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063d4fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063d/0063d4a0.md#insn-0063d4fc)
- 新版 [`0063d50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063d4b0.md#insn-0063d50c)

~~~diff
- 0063d4fc ["INT_ADD", "register:40f0:8", ["const:63d4fc:8", "const:4:8"]]
- 0063d4fc ["CALL", null, ["callee:0063c098:8"]]
+ 0063d50c ["INT_ADD", "register:40f0:8", ["const:63d50c:8", "const:4:8"]]
+ 0063d50c ["CALL", null, ["callee:0063c098:8"]]
- 0063d4fc bytes e3faff97
+ 0063d50c bytes e3faff97
~~~


<a id="compare-7f43e9f608c6fd7f3ac3be78ca124d5c"></a>

### [`00640d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00640/00640d04.md) → [`00640d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00640/00640d14.md) FUN_00640d14

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0064f0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064f/0064f0a8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00640d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00640/00640d04.md#insn-00640d50) · [`00640d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00640/00640d04.md#insn-00640d60) · [`00640d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00640/00640d04.md#insn-00640d70)
- 新版 [`00640d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00640/00640d14.md#insn-00640d60) · [`00640d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00640/00640d14.md#insn-00640d70) · [`00640d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00640/00640d14.md#insn-00640d80)

~~~diff
- 00640d50 ["INT_ADD", "register:40f0:8", ["const:640d50:8", "const:4:8"]]
- 00640d50 ["CALL", null, ["callee:00c591e0:8"]]
+ 00640d60 ["INT_ADD", "register:40f0:8", ["const:640d60:8", "const:4:8"]]
+ 00640d60 ["CALL", null, ["callee:00c591e0:8"]]
- 00640d50 bytes 80601894
+ 00640d60 bytes 20611894
- 00640d60 ["INT_ADD", "register:40f0:8", ["const:640d60:8", "const:4:8"]]
- 00640d60 ["CALL", null, ["callee:00c591e0:8"]]
+ 00640d70 ["INT_ADD", "register:40f0:8", ["const:640d70:8", "const:4:8"]]
+ 00640d70 ["CALL", null, ["callee:00c591e0:8"]]
- 00640d60 bytes 7c601894
+ 00640d70 bytes 1c611894
- 00640d70 ["INT_ADD", "register:40f0:8", ["const:640d70:8", "const:4:8"]]
- 00640d70 ["CALL", null, ["callee:00c591e0:8"]]
+ 00640d80 ["INT_ADD", "register:40f0:8", ["const:640d80:8", "const:4:8"]]
+ 00640d80 ["CALL", null, ["callee:00c591e0:8"]]
- 00640d70 bytes 78601894
+ 00640d80 bytes 18611894
~~~


<a id="compare-d6b42c12a183313c8c90d5bb148bcdc8"></a>

### [`00641564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/00641564.md) → [`00641574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641574.md) FUN_00641574

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`006469a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00646/006469a0.md) [`0064c278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064c/0064c278.md) [`0064dfb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064d/0064dfb8.md) [`0064e300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064e/0064e300.md) [`0064e58c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064e/0064e58c.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`006416ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/006416ec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 6件 [`006469b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00646/006469b0.md) [`0064c288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064c/0064c288.md) [`0064dfc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064d/0064dfc8.md) [`0064e310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064e/0064e310.md) [`0064e59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064e/0064e59c.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`006416fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/006416fc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006415d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/00641564.md#insn-006415d4) · [`00641618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/00641564.md#insn-00641618) · [`00641670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/00641564.md#insn-00641670)
- 新版 [`006415e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641574.md#insn-006415e4) · [`00641628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641574.md#insn-00641628) · [`00641680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641574.md#insn-00641680)

~~~diff
- 006415d4 ["INT_ADD", "register:40f0:8", ["const:6415d4:8", "const:4:8"]]
- 006415d4 ["CALL", null, ["callee:00c591c0:8"]]
+ 006415e4 ["INT_ADD", "register:40f0:8", ["const:6415e4:8", "const:4:8"]]
+ 006415e4 ["CALL", null, ["callee:00c591c0:8"]]
- 006415d4 bytes 575e1894
+ 006415e4 bytes f75e1894
- 00641618 ["INT_ADD", "register:40f0:8", ["const:641618:8", "const:4:8"]]
- 00641618 ["CALL", null, ["callee:0043bf14:8"]]
+ 00641628 ["INT_ADD", "register:40f0:8", ["const:641628:8", "const:4:8"]]
+ 00641628 ["CALL", null, ["callee:0043bf14:8"]]
- 00641618 bytes 3beaf797
+ 00641628 bytes 3beaf797
- 00641670 ["INT_ADD", "register:40f0:8", ["const:641670:8", "const:4:8"]]
- 00641670 ["CALL", null, ["callee:00c591c0:8"]]
+ 00641680 ["INT_ADD", "register:40f0:8", ["const:641680:8", "const:4:8"]]
+ 00641680 ["CALL", null, ["callee:00c591c0:8"]]
- 00641670 bytes 305e1894
+ 00641680 bytes d05e1894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e929a628353fb45245f3cb86fc8029b7"></a>

### [`006416ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/006416ec.md) → [`006416fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/006416fc.md) FUN_006416fc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00641564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/00641564.md) [`00652ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00652/00652ad4.md) · 呼出先 9件 [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`006162bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162bc.md) [`006528b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00652/006528b0.md) [`0065293c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00652/0065293c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md)
- 新版 呼出元 2件 [`00641574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641574.md) [`00652ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/00652ae4.md) · 呼出先 9件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`006162cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162cc.md) [`006528c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/006528c0.md) [`0065294c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/0065294c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00641748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/006416ec.md#insn-00641748) · [`00641760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/006416ec.md#insn-00641760) · [`00641788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/006416ec.md#insn-00641788)
- 新版 [`00641758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/006416fc.md#insn-00641758) · [`00641770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/006416fc.md#insn-00641770) · [`00641798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/006416fc.md#insn-00641798)

~~~diff
- 00641748 ["INT_ADD", "register:40f0:8", ["const:641748:8", "const:4:8"]]
- 00641748 ["CALL", null, ["callee:00c591c0:8"]]
+ 00641758 ["INT_ADD", "register:40f0:8", ["const:641758:8", "const:4:8"]]
+ 00641758 ["CALL", null, ["callee:00c591c0:8"]]
- 00641748 bytes fa5d1894
+ 00641758 bytes 9a5e1894
- 00641760 ["INT_ADD", "register:40f0:8", ["const:641760:8", "const:4:8"]]
- 00641760 ["CALL", null, ["callee:00c59330:8"]]
+ 00641770 ["INT_ADD", "register:40f0:8", ["const:641770:8", "const:4:8"]]
+ 00641770 ["CALL", null, ["callee:00c59330:8"]]
- 00641760 bytes 505e1894
+ 00641770 bytes f05e1894
- 00641788 ["INT_ADD", "register:40f0:8", ["const:641788:8", "const:4:8"]]
- 00641788 ["CALL", null, ["callee:00c591c0:8"]]
+ 00641798 ["INT_ADD", "register:40f0:8", ["const:641798:8", "const:4:8"]]
+ 00641798 ["CALL", null, ["callee:00c591c0:8"]]
- 00641788 bytes ea5d1894
+ 00641798 bytes 8a5e1894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f2ad54aeb1dd95b7ec92cbeeba7dc36"></a>

### [`0064191c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/0064191c.md) → [`0064192c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/0064192c.md) FUN_0064192c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0064f0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064f/0064f0a8.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00641984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/0064191c.md#insn-00641984) · [`006419c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/0064191c.md#insn-006419c0)
- 新版 [`00641994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/0064192c.md#insn-00641994) · [`006419d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/0064192c.md#insn-006419d0)

~~~diff
- 00641984 ["INT_ADD", "register:40f0:8", ["const:641984:8", "const:4:8"]]
- 00641984 ["CALL", null, ["callee:00c591c0:8"]]
+ 00641994 ["INT_ADD", "register:40f0:8", ["const:641994:8", "const:4:8"]]
+ 00641994 ["CALL", null, ["callee:00c591c0:8"]]
- 00641984 bytes 6b5d1894
+ 00641994 bytes 0b5e1894
- 006419c0 ["INT_ADD", "register:40f0:8", ["const:6419c0:8", "const:4:8"]]
- 006419c0 ["CALL", null, ["callee:0043bf14:8"]]
+ 006419d0 ["INT_ADD", "register:40f0:8", ["const:6419d0:8", "const:4:8"]]
+ 006419d0 ["CALL", null, ["callee:0043bf14:8"]]
- 006419c0 bytes 51e9f797
+ 006419d0 bytes 51e9f797
~~~


