# v16.0.3 → v16.0.4 · 要調査の変更候補 (9)

[一覧の目次](README.md)

<a id="compare-60b29514c0fe39fae12b7258f8d3466a"></a>

### [`0050f718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f718.md) → [`0050f728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f728.md) _ZNK5Botan10Extensions3getERKNS_3OIDE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ab60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5adf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5adf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050f728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f718.md#insn-0050f728) · [`0050f738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f718.md#insn-0050f738)
- 新版 [`0050f738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f728.md#insn-0050f738) · [`0050f748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f728.md#insn-0050f748)

~~~diff
- 0050f728 ["INT_ADD", "register:40f0:8", ["const:50f728:8", "const:4:8"]]
- 0050f728 ["CALL", null, ["callee:00c5adf0:8"]]
+ 0050f738 ["INT_ADD", "register:40f0:8", ["const:50f738:8", "const:4:8"]]
+ 0050f738 ["CALL", null, ["callee:00c5adf0:8"]]
- 0050f728 bytes 0e2d1d94
+ 0050f738 bytes ae2d1d94
- 0050f738 ["COPY", "register:0:8", ["register:4040:8"]]
- 0050f738 ["INT_ADD", "register:40f0:8", ["const:50f738:8", "const:4:8"]]
- 0050f738 ["CALLIND", null, ["register:0:8"]]
+ 0050f748 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0050f748 ["INT_ADD", "register:40f0:8", ["const:50f748:8", "const:4:8"]]
+ 0050f748 ["CALLIND", null, ["register:0:8"]]
- 0050f738 bytes 00013fd6
+ 0050f748 bytes 00013fd6
~~~


<a id="compare-f7ba7509b4d9c69eaf891507f355c3ba"></a>

### [`00510270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00510/00510270.md) → [`00510280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510280.md) _ZNK5Botan16X509_Certificate10is_CA_certEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00510278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00510/00510270.md#insn-00510278)
- 新版 [`00510288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510280.md#insn-00510288)

~~~diff
- 00510278 ["INT_ADD", "register:40f0:8", ["const:510278:8", "const:4:8"]]
- 00510278 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00510288 ["INT_ADD", "register:40f0:8", ["const:510288:8", "const:4:8"]]
+ 00510288 ["CALL", null, ["callee:00c5ad20:8"]]
- 00510278 bytes 062a1d94
+ 00510288 bytes a62a1d94
~~~


<a id="compare-a5e440357bc34858082ba8ed1e2bd549"></a>

### [`00510288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00510/00510288.md) → [`00510298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510298.md) FUN_00510298

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0050fda8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050fda8.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`0050fdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fdb8.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005102ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00510/00510288.md#insn-005102ac) · [`005102f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00510/00510288.md#insn-005102f4) · [`00510314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00510/00510288.md#insn-00510314)
- 新版 [`005102bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510298.md#insn-005102bc) · [`00510304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510298.md#insn-00510304) · [`00510324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510298.md#insn-00510324)

~~~diff
- 005102ac ["INT_ADD", "register:40f0:8", ["const:5102ac:8", "const:4:8"]]
- 005102ac ["CALL", null, ["callee:00c59310:8"]]
+ 005102bc ["INT_ADD", "register:40f0:8", ["const:5102bc:8", "const:4:8"]]
+ 005102bc ["CALL", null, ["callee:00c59310:8"]]
- 005102ac bytes 75231d94
+ 005102bc bytes 15241d94
- 005102f4 ["INT_ADD", "register:40f0:8", ["const:5102f4:8", "const:4:8"]]
- 005102f4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00510304 ["INT_ADD", "register:40f0:8", ["const:510304:8", "const:4:8"]]
+ 00510304 ["CALL", null, ["callee:00c591c0:8"]]
- 005102f4 bytes 0f231d94
+ 00510304 bytes af231d94
- 00510314 ["INT_ADD", "register:40f0:8", ["const:510314:8", "const:4:8"]]
- 00510314 ["CALL", null, ["callee:00c59270:8"]]
+ 00510324 ["INT_ADD", "register:40f0:8", ["const:510324:8", "const:4:8"]]
+ 00510324 ["CALL", null, ["callee:00c59270:8"]]
- 00510314 bytes 33231d94
+ 00510324 bytes d3231d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e133034b49622c21dd6684581b18ec7"></a>

### [`0051037c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00510/0051037c.md) → [`0051038c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/0051038c.md) FUN_0051038c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0061491c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/0061491c.md) [`0064f0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064f/0064f0a8.md) [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) [`0073dbac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0073d/0073dbac.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 9件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`0073dbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073d/0073dbb8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00510398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00510/0051037c.md#insn-00510398)
- 新版 [`005103a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/0051038c.md#insn-005103a8)

~~~diff
- 00510398 ["INT_ADD", "register:40f0:8", ["const:510398:8", "const:4:8"]]
- 00510398 ["CALL", null, ["callee:00c591e0:8"]]
+ 005103a8 ["INT_ADD", "register:40f0:8", ["const:5103a8:8", "const:4:8"]]
+ 005103a8 ["CALL", null, ["callee:00c591e0:8"]]
- 00510398 bytes ee221d94
+ 005103a8 bytes 8e231d94
~~~


<a id="compare-0df392585e4b04c370a2e69dfe4db276"></a>

### [`00511998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00511/00511998.md) → [`005119a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005119a8.md) FUN_005119a8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005110b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00511/005110b8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005110c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005110c8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005119e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00511/00511998.md#insn-005119e0)
- 新版 [`005119f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005119a8.md#insn-005119f0)

~~~diff
- 005119e0 ["INT_ADD", "register:40f0:8", ["const:5119e0:8", "const:4:8"]]
- 005119e0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005119f0 ["INT_ADD", "register:40f0:8", ["const:5119f0:8", "const:4:8"]]
+ 005119f0 ["CALL", null, ["callee:00c591e0:8"]]
- 005119e0 bytes 5c1d1d94
+ 005119f0 bytes fc1d1d94
~~~


<a id="compare-dabd80c57b619459a6534aa0bb9c5d16"></a>

### [`00512024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512024.md) → [`00512034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512034.md) _ZNK5Botan7X509_CA7new_crlERNS_21RandomNumberGeneratorEj

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59620.md) [`00c5ae10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae10.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md) [`00c5b0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512024.md#insn-00512058) · [`00512080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512024.md#insn-00512080) · [`005120d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512024.md#insn-005120d0)
- 新版 [`00512068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512034.md#insn-00512068) · [`00512090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512034.md#insn-00512090) · [`005120e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512034.md#insn-005120e0)

~~~diff
- 00512058 ["INT_ADD", "register:40f0:8", ["const:512058:8", "const:4:8"]]
- 00512058 ["CALL", null, ["callee:00c598b0:8"]]
+ 00512068 ["INT_ADD", "register:40f0:8", ["const:512068:8", "const:4:8"]]
+ 00512068 ["CALL", null, ["callee:00c598b0:8"]]
- 00512058 bytes 721d1d94
+ 00512068 bytes 121e1d94
- 00512080 ["INT_ADD", "register:40f0:8", ["const:512080:8", "const:4:8"]]
- 00512080 ["CALL", null, ["callee:00c5b0a0:8"]]
+ 00512090 ["INT_ADD", "register:40f0:8", ["const:512090:8", "const:4:8"]]
+ 00512090 ["CALL", null, ["callee:00c5b0a0:8"]]
- 00512080 bytes 64231d94
+ 00512090 bytes 04241d94
- 005120d0 ["INT_ADD", "register:40f0:8", ["const:5120d0:8", "const:4:8"]]
- 005120d0 ["CALL", null, ["callee:00c59210:8"]]
+ 005120e0 ["INT_ADD", "register:40f0:8", ["const:5120e0:8", "const:4:8"]]
+ 005120e0 ["CALL", null, ["callee:00c59210:8"]]
- 005120d0 bytes ac1b1d94
+ 005120e0 bytes 4c1c1d94
~~~


<a id="compare-21a2a71df949d37e28b44f80fea1d823"></a>

### [`005120d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/005120d4.md) → [`005120e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/005120e4.md) _ZNK5Botan7X509_CA7new_crlERNS_21RandomNumberGeneratorENSt6__ndk16chrono10time_pointINS4_12system_clockENS4_8durationIxNS3_5ratioILl1ELl1000

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5ae10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae10.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051210c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/005120d4.md#insn-0051210c) · [`00512158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/005120d4.md#insn-00512158)
- 新版 [`0051211c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/005120e4.md#insn-0051211c) · [`00512168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/005120e4.md#insn-00512168)

~~~diff
- 0051210c ["INT_ADD", "register:40f0:8", ["const:51210c:8", "const:4:8"]]
- 0051210c ["CALL", null, ["callee:00c5b0a0:8"]]
+ 0051211c ["INT_ADD", "register:40f0:8", ["const:51211c:8", "const:4:8"]]
+ 0051211c ["CALL", null, ["callee:00c5b0a0:8"]]
- 0051210c bytes 41231d94
+ 0051211c bytes e1231d94
- 00512158 ["INT_ADD", "register:40f0:8", ["const:512158:8", "const:4:8"]]
- 00512158 ["CALL", null, ["callee:00c59210:8"]]
+ 00512168 ["INT_ADD", "register:40f0:8", ["const:512168:8", "const:4:8"]]
+ 00512168 ["CALL", null, ["callee:00c59210:8"]]
- 00512158 bytes 8a1b1d94
+ 00512168 bytes 2a1c1d94
~~~


<a id="compare-4faa688b3dc0105f76937f748873c03c"></a>

### [`0051215c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/0051215c.md) → [`0051216c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/0051216c.md) _ZNK5Botan7X509_CA10update_crlERKNS_8X509_CRLERKNSt6__ndk16vectorINS_9CRL_EntryENS4_9allocatorIS6_EEEERNS_21RandomNumberGeneratorEj

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59620.md) [`00c5ae20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md) [`00c5b0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/0051215c.md#insn-00512188)
- 新版 [`00512198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/0051216c.md#insn-00512198)

~~~diff
- 00512188 ["INT_ADD", "register:40f0:8", ["const:512188:8", "const:4:8"]]
- 00512188 ["CALL", null, ["callee:00c598b0:8"]]
+ 00512198 ["INT_ADD", "register:40f0:8", ["const:512198:8", "const:4:8"]]
+ 00512198 ["CALL", null, ["callee:00c598b0:8"]]
- 00512188 bytes 261d1d94
+ 00512198 bytes c61d1d94
~~~


<a id="compare-cda6913c72b90ad30fada350c80f1255"></a>

### [`005129f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/005129f0.md) → [`00512a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512a00.md) FUN_00512a00

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/005129f0.md#insn-00512a3c) · [`00512a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/005129f0.md#insn-00512a50) · [`00512a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/005129f0.md#insn-00512a58)
- 新版 [`00512a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512a00.md#insn-00512a4c) · [`00512a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512a00.md#insn-00512a60) · [`00512a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512a00.md#insn-00512a68)

~~~diff
- 00512a3c ["INT_ADD", "register:40f0:8", ["const:512a3c:8", "const:4:8"]]
- 00512a3c ["CALL", null, ["callee:00c55020:8"]]
+ 00512a4c ["INT_ADD", "register:40f0:8", ["const:512a4c:8", "const:4:8"]]
+ 00512a4c ["CALL", null, ["callee:00c55020:8"]]
- 00512a3c bytes d5081d94
+ 00512a4c bytes 75091d94
- 00512a50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00512a50 ["INT_ADD", "register:40f0:8", ["const:512a50:8", "const:4:8"]]
- 00512a50 ["CALLIND", null, ["register:0:8"]]
+ 00512a60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00512a60 ["INT_ADD", "register:40f0:8", ["const:512a60:8", "const:4:8"]]
+ 00512a60 ["CALLIND", null, ["register:0:8"]]
- 00512a50 bytes 00013fd6
+ 00512a60 bytes 00013fd6
- 00512a58 ["INT_ADD", "register:40f0:8", ["const:512a58:8", "const:4:8"]]
- 00512a58 ["CALL", null, ["callee:00c591b0:8"]]
+ 00512a68 ["INT_ADD", "register:40f0:8", ["const:512a68:8", "const:4:8"]]
+ 00512a68 ["CALL", null, ["callee:00c591b0:8"]]
- 00512a58 bytes 32191d94
+ 00512a68 bytes d2191d94
~~~


<a id="compare-443f812c2b5ff9b2dd2269493b6c0467"></a>

### [`00512a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512a88.md) → [`00512a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512a98.md) _ZNK5Botan8X509_CRL11get_revokedEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aaf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aaf0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512a88.md#insn-00512a90)
- 新版 [`00512aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512a98.md#insn-00512aa0)

~~~diff
- 00512a90 ["INT_ADD", "register:40f0:8", ["const:512a90:8", "const:4:8"]]
- 00512a90 ["CALL", null, ["callee:00c5ad80:8"]]
+ 00512aa0 ["INT_ADD", "register:40f0:8", ["const:512aa0:8", "const:4:8"]]
+ 00512aa0 ["CALL", null, ["callee:00c5ad80:8"]]
- 00512a90 bytes 18201d94
+ 00512aa0 bytes b8201d94
~~~


<a id="compare-dc1c13bdba78c1ae0b0b45f2b31a9398"></a>

### [`00512aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512aa0.md) → [`00512ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512ab0.md) _ZNK5Botan8X509_CRL10crl_numberEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aaf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aaf0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512aa0.md#insn-00512aa8)
- 新版 [`00512ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512ab0.md#insn-00512ab8)

~~~diff
- 00512aa8 ["INT_ADD", "register:40f0:8", ["const:512aa8:8", "const:4:8"]]
- 00512aa8 ["CALL", null, ["callee:00c5ad80:8"]]
+ 00512ab8 ["INT_ADD", "register:40f0:8", ["const:512ab8:8", "const:4:8"]]
+ 00512ab8 ["CALL", null, ["callee:00c5ad80:8"]]
- 00512aa8 bytes 12201d94
+ 00512ab8 bytes b2201d94
~~~


<a id="compare-c7566e81f2321324f61e5176e9d9cb93"></a>

### [`00512b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512b0c.md) → [`00512b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512b1c.md) _ZN5Botan17choose_sig_formatERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorI

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`005103c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00510/005103c0.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`005103d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/005103d0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512b0c.md#insn-00512b48) · [`00512b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512b0c.md#insn-00512b58) · [`00512ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512b0c.md#insn-00512ba8)
- 新版 [`00512b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512b1c.md#insn-00512b58) · [`00512b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512b1c.md#insn-00512b68) · [`00512bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512b1c.md#insn-00512bb8)

~~~diff
- 00512b48 ["INT_ADD", "register:40f0:8", ["const:512b48:8", "const:4:8"]]
- 00512b48 ["CALL", null, ["callee:005103d0:8"]]
+ 00512b58 ["INT_ADD", "register:40f0:8", ["const:512b58:8", "const:4:8"]]
+ 00512b58 ["CALL", null, ["callee:005103d0:8"]]
- 00512b48 bytes 1ef6ff97
+ 00512b58 bytes 1ef6ff97
- 00512b58 ["INT_ADD", "register:40f0:8", ["const:512b58:8", "const:4:8"]]
- 00512b58 ["CALL", null, ["callee:0046d800:8"]]
+ 00512b68 ["INT_ADD", "register:40f0:8", ["const:512b68:8", "const:4:8"]]
+ 00512b68 ["CALL", null, ["callee:0046d800:8"]]
- 00512b58 bytes 266bfd97
+ 00512b68 bytes 266bfd97
- 00512ba8 ["INT_ADD", "register:40f0:8", ["const:512ba8:8", "const:4:8"]]
- 00512ba8 ["CALL", null, ["callee:00c59210:8"]]
+ 00512bb8 ["INT_ADD", "register:40f0:8", ["const:512bb8:8", "const:4:8"]]
+ 00512bb8 ["CALL", null, ["callee:00c59210:8"]]
- 00512ba8 bytes f6181d94
+ 00512bb8 bytes 96191d94
~~~


<a id="compare-9e6ca07a4c08af826c1410a6fe9ece45"></a>

### [`00512bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512bd0.md) → [`00512be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512be0.md) _ZNK5Botan8X509_CRL20alternate_PEM_labelsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512bd0.md#insn-00512c0c) · [`00512c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512bd0.md#insn-00512c1c) · [`00512c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512bd0.md#insn-00512c6c)
- 新版 [`00512c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512be0.md#insn-00512c1c) · [`00512c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512be0.md#insn-00512c2c) · [`00512c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512be0.md#insn-00512c7c)

~~~diff
- 00512c0c ["INT_ADD", "register:40f0:8", ["const:512c0c:8", "const:4:8"]]
- 00512c0c ["CALL", null, ["callee:004738b0:8"]]
+ 00512c1c ["INT_ADD", "register:40f0:8", ["const:512c1c:8", "const:4:8"]]
+ 00512c1c ["CALL", null, ["callee:004738b0:8"]]
- 00512c0c bytes 2583fd97
+ 00512c1c bytes 2583fd97
- 00512c1c ["INT_ADD", "register:40f0:8", ["const:512c1c:8", "const:4:8"]]
- 00512c1c ["CALL", null, ["callee:00c591e0:8"]]
+ 00512c2c ["INT_ADD", "register:40f0:8", ["const:512c2c:8", "const:4:8"]]
+ 00512c2c ["CALL", null, ["callee:00c591e0:8"]]
- 00512c1c bytes cd181d94
+ 00512c2c bytes 6d191d94
- 00512c6c ["INT_ADD", "register:40f0:8", ["const:512c6c:8", "const:4:8"]]
- 00512c6c ["CALL", null, ["callee:00c59210:8"]]
+ 00512c7c ["INT_ADD", "register:40f0:8", ["const:512c7c:8", "const:4:8"]]
+ 00512c7c ["CALL", null, ["callee:00c59210:8"]]
- 00512c6c bytes c5181d94
+ 00512c7c bytes 65191d94
~~~


<a id="compare-1bfce9e7c847e0db5688f36132ebe9b0"></a>

### [`00512d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512d74.md) → [`00512d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512d84.md) FUN_00512d84

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00512d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512d74.md#insn-00512d90) · [`00512db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/00512d74.md#insn-00512db0)
- 新版 [`00512da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512d84.md#insn-00512da0) · [`00512dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512d84.md#insn-00512dc0)

~~~diff
- 00512d90 ["INT_ADD", "register:40f0:8", ["const:512d90:8", "const:4:8"]]
- 00512d90 ["CALL", null, ["callee:00c55020:8"]]
+ 00512da0 ["INT_ADD", "register:40f0:8", ["const:512da0:8", "const:4:8"]]
+ 00512da0 ["CALL", null, ["callee:00c55020:8"]]
- 00512d90 bytes 00081d94
+ 00512da0 bytes a0081d94
- 00512db0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00512db0 ["INT_ADD", "register:40f0:8", ["const:512db0:8", "const:4:8"]]
- 00512db0 ["CALLIND", null, ["register:0:8"]]
+ 00512dc0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00512dc0 ["INT_ADD", "register:40f0:8", ["const:512dc0:8", "const:4:8"]]
+ 00512dc0 ["CALLIND", null, ["register:0:8"]]
- 00512db0 bytes 00013fd6
+ 00512dc0 bytes 00013fd6
~~~


<a id="compare-4730ea304621757f397b4c0b6ad76779"></a>

### [`005132e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00513/005132e8.md) → [`005132f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/005132f8.md) _ZNK5Botan8X509_CRL10is_revokedERKNS_16X509_CertificateE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ae40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae40.md) · 呼出先 10件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5b0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0d0.md) · 呼出先 10件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00513320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00513/005132e8.md#insn-00513320) · [`0051332c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00513/005132e8.md#insn-0051332c) · [`00513338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00513/005132e8.md#insn-00513338)
- 新版 [`00513330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/005132f8.md#insn-00513330) · [`0051333c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/005132f8.md#insn-0051333c) · [`00513348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/005132f8.md#insn-00513348)

~~~diff
- 00513320 ["INT_ADD", "register:40f0:8", ["const:513320:8", "const:4:8"]]
- 00513320 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00513330 ["INT_ADD", "register:40f0:8", ["const:513330:8", "const:4:8"]]
+ 00513330 ["CALL", null, ["callee:00c5ad20:8"]]
- 00513320 bytes dc1d1d94
+ 00513330 bytes 7c1e1d94
- 0051332c ["INT_ADD", "register:40f0:8", ["const:51332c:8", "const:4:8"]]
- 0051332c ["CALL", null, ["callee:00c5ad80:8"]]
+ 0051333c ["INT_ADD", "register:40f0:8", ["const:51333c:8", "const:4:8"]]
+ 0051333c ["CALL", null, ["callee:00c5ad80:8"]]
- 0051332c bytes f11d1d94
+ 0051333c bytes 911e1d94
- 00513338 ["INT_ADD", "register:40f0:8", ["const:513338:8", "const:4:8"]]
- 00513338 ["CALL", null, ["callee:00c5ad40:8"]]
+ 00513348 ["INT_ADD", "register:40f0:8", ["const:513348:8", "const:4:8"]]
+ 00513348 ["CALL", null, ["callee:00c5ad40:8"]]
- 00513338 bytes de1d1d94
+ 00513348 bytes 7e1e1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b16cd22ea16bc509f0307e5d4a936372"></a>

### [`00514174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514174.md) → [`00514184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514184.md) FUN_00514184

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054adac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054a/0054adac.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054adbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054adbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00514190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514174.md#insn-00514190)
- 新版 [`005141a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514184.md#insn-005141a0)

~~~diff
- 00514190 ["INT_ADD", "register:40f0:8", ["const:514190:8", "const:4:8"]]
- 00514190 ["CALL", null, ["callee:0054adbc:8"]]
+ 005141a0 ["INT_ADD", "register:40f0:8", ["const:5141a0:8", "const:4:8"]]
+ 005141a0 ["CALL", null, ["callee:0054adbc:8"]]
- 00514190 bytes 07db0094
+ 005141a0 bytes 07db0094
~~~


<a id="compare-9341c30274a28dbcccaa0363d4d062ba"></a>

### [`005142ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/005142ac.md) → [`005142bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005142bc.md) _ZNK5Botan8X509_CRL10extensionsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aaf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aaf0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005142b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/005142ac.md#insn-005142b4)
- 新版 [`005142c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005142bc.md#insn-005142c4)

~~~diff
- 005142b4 ["INT_ADD", "register:40f0:8", ["const:5142b4:8", "const:4:8"]]
- 005142b4 ["CALL", null, ["callee:00c5ad80:8"]]
+ 005142c4 ["INT_ADD", "register:40f0:8", ["const:5142c4:8", "const:4:8"]]
+ 005142c4 ["CALL", null, ["callee:00c5ad80:8"]]
- 005142b4 bytes 0f1a1d94
+ 005142c4 bytes af1a1d94
~~~


<a id="compare-7d4758c8d39451e63c6be65e92d2bbaa"></a>

### [`005142c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/005142c4.md) → [`005142d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005142d4.md) _ZNK5Botan8X509_CRL11next_updateEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aaf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aaf0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005142cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/005142c4.md#insn-005142cc)
- 新版 [`005142dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005142d4.md#insn-005142dc)

~~~diff
- 005142cc ["INT_ADD", "register:40f0:8", ["const:5142cc:8", "const:4:8"]]
- 005142cc ["CALL", null, ["callee:00c5ad80:8"]]
+ 005142dc ["INT_ADD", "register:40f0:8", ["const:5142dc:8", "const:4:8"]]
+ 005142dc ["CALL", null, ["callee:00c5ad80:8"]]
- 005142cc bytes 091a1d94
+ 005142dc bytes a91a1d94
~~~


<a id="compare-6080d76e3b88bfb33ca7492f623657d8"></a>

### [`005142dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/005142dc.md) → [`005142ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005142ec.md) _ZNK5Botan8X509_CRL30crl_issuing_distribution_pointEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c5aaf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aaf0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005142ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/005142dc.md#insn-005142ec)
- 新版 [`005142fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005142ec.md#insn-005142fc)

~~~diff
- 005142ec ["INT_ADD", "register:40f0:8", ["const:5142ec:8", "const:4:8"]]
- 005142ec ["CALL", null, ["callee:00c5ad80:8"]]
+ 005142fc ["INT_ADD", "register:40f0:8", ["const:5142fc:8", "const:4:8"]]
+ 005142fc ["CALL", null, ["callee:00c5ad80:8"]]
- 005142ec bytes 011a1d94
+ 005142fc bytes a11a1d94
~~~


<a id="compare-ba0b70446a1a29ccb4894061907d503b"></a>

### [`00514418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514418.md) → [`00514428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514428.md) _ZN5Botan7X509_DN13add_attributeERKNS_3OIDERKNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aba0.md) · 呼出先 6件 [`004ff6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff6dc.md) [`0054b20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054b/0054b20c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5ae30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae30.md) · 呼出先 6件 [`004ff6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md) [`0054b21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b21c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00514468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514418.md#insn-00514468) · [`005144fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514418.md#insn-005144fc) · [`0051453c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514418.md#insn-0051453c)
- 新版 [`00514478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514428.md#insn-00514478) · [`0051450c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514428.md#insn-0051450c) · [`0051454c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514428.md#insn-0051454c)

~~~diff
- 00514468 ["INT_ADD", "register:40f0:8", ["const:514468:8", "const:4:8"]]
- 00514468 ["CALL", null, ["callee:0054b21c:8"]]
+ 00514478 ["INT_ADD", "register:40f0:8", ["const:514478:8", "const:4:8"]]
+ 00514478 ["CALL", null, ["callee:0054b21c:8"]]
- 00514468 bytes 69db0094
+ 00514478 bytes 69db0094
- 005144fc ["INT_ADD", "register:40f0:8", ["const:5144fc:8", "const:4:8"]]
- 005144fc ["CALL", null, ["callee:00c59380:8"]]
+ 0051450c ["INT_ADD", "register:40f0:8", ["const:51450c:8", "const:4:8"]]
+ 0051450c ["CALL", null, ["callee:00c59380:8"]]
- 005144fc bytes fd121d94
+ 0051450c bytes 9d131d94
- 0051453c ["INT_ADD", "register:40f0:8", ["const:51453c:8", "const:4:8"]]
- 0051453c ["CALL", null, ["callee:00c59c20:8"]]
+ 0051454c ["INT_ADD", "register:40f0:8", ["const:51454c:8", "const:4:8"]]
+ 0051454c ["CALL", null, ["callee:00c59c20:8"]]
- 0051453c bytes 15151d94
+ 0051454c bytes b5151d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8eac65541f19293df157bf61fd33f8ca"></a>

### [`0051472c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/0051472c.md) → [`0051473c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051473c.md) _ZNK5Botan7X509_DN8contentsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aa50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa50.md) · 呼出先 5件 [`004ff500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff500.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c598a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c598a0.md) [`00c59950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59950.md)
- 新版 呼出元 1件 [`00c5ace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ace0.md) · 呼出先 5件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b30.md) [`00c59be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59be0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005147a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/0051472c.md#insn-005147a8) · [`005147cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/0051472c.md#insn-005147cc) · [`005147dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/0051472c.md#insn-005147dc)
- 新版 [`005147b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051473c.md#insn-005147b8) · [`005147dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051473c.md#insn-005147dc) · [`005147ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051473c.md#insn-005147ec)

~~~diff
- 005147a8 ["INT_ADD", "register:40f0:8", ["const:5147a8:8", "const:4:8"]]
- 005147a8 ["CALL", null, ["callee:00c59be0:8"]]
+ 005147b8 ["INT_ADD", "register:40f0:8", ["const:5147b8:8", "const:4:8"]]
+ 005147b8 ["CALL", null, ["callee:00c59be0:8"]]
- 005147a8 bytes 6a141d94
+ 005147b8 bytes 0a151d94
- 005147cc ["INT_ADD", "register:40f0:8", ["const:5147cc:8", "const:4:8"]]
- 005147cc ["CALL", null, ["callee:00c59b30:8"]]
+ 005147dc ["INT_ADD", "register:40f0:8", ["const:5147dc:8", "const:4:8"]]
+ 005147dc ["CALL", null, ["callee:00c59b30:8"]]
- 005147cc bytes 35141d94
+ 005147dc bytes d5141d94
- 005147dc ["INT_ADD", "register:40f0:8", ["const:5147dc:8", "const:4:8"]]
- 005147dc ["CALL", null, ["callee:00c591e0:8"]]
+ 005147ec ["INT_ADD", "register:40f0:8", ["const:5147ec:8", "const:4:8"]]
+ 005147ec ["CALL", null, ["callee:00c591e0:8"]]
- 005147dc bytes dd111d94
+ 005147ec bytes 7d121d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9a5e73b201e91909bb59322591b8d5a"></a>

### [`00514888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514888.md) → [`00514898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514898.md) _ZNK5Botan7X509_DN9has_fieldERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ae60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae60.md) · 呼出先 5件 [`0054b5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054b/0054b5d4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59720.md) [`00c5ac10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ac10.md)
- 新版 呼出元 1件 [`00c5b0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0f0.md) · 呼出先 5件 [`0054b5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b5e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5aea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aea0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005148b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514888.md#insn-005148b4) · [`005148c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514888.md#insn-005148c0) · [`005148d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514888.md#insn-005148d0)
- 新版 [`005148c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514898.md#insn-005148c4) · [`005148d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514898.md#insn-005148d0) · [`005148e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514898.md#insn-005148e0)

~~~diff
- 005148b4 ["INT_ADD", "register:40f0:8", ["const:5148b4:8", "const:4:8"]]
- 005148b4 ["CALL", null, ["callee:00c5aea0:8"]]
+ 005148c4 ["INT_ADD", "register:40f0:8", ["const:5148c4:8", "const:4:8"]]
+ 005148c4 ["CALL", null, ["callee:00c5aea0:8"]]
- 005148b4 bytes d7181d94
+ 005148c4 bytes 77191d94
- 005148c0 ["INT_ADD", "register:40f0:8", ["const:5148c0:8", "const:4:8"]]
- 005148c0 ["CALL", null, ["callee:00c599b0:8"]]
+ 005148d0 ["INT_ADD", "register:40f0:8", ["const:5148d0:8", "const:4:8"]]
+ 005148d0 ["CALL", null, ["callee:00c599b0:8"]]
- 005148c0 bytes 98131d94
+ 005148d0 bytes 38141d94
- 005148d0 ["INT_ADD", "register:40f0:8", ["const:5148d0:8", "const:4:8"]]
- 005148d0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005148e0 ["INT_ADD", "register:40f0:8", ["const:5148e0:8", "const:4:8"]]
+ 005148e0 ["CALL", null, ["callee:00c591e0:8"]]
- 005148d0 bytes a0111d94
+ 005148e0 bytes 40121d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5083cbeffe1da560123e52a62d1be684"></a>

### [`00514ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514ca4.md) → [`00514cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514cb4.md) _ZNK5Botan7X509_DN19get_first_attributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59720.md) [`00c5ac10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ac10.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5aea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aea0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00514cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514ca4.md#insn-00514cd4) · [`00514ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514ca4.md#insn-00514ce0) · [`00514cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514ca4.md#insn-00514cf0)
- 新版 [`00514ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514cb4.md#insn-00514ce4) · [`00514cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514cb4.md#insn-00514cf0) · [`00514d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514cb4.md#insn-00514d00)

~~~diff
- 00514cd4 ["INT_ADD", "register:40f0:8", ["const:514cd4:8", "const:4:8"]]
- 00514cd4 ["CALL", null, ["callee:00c5aea0:8"]]
+ 00514ce4 ["INT_ADD", "register:40f0:8", ["const:514ce4:8", "const:4:8"]]
+ 00514ce4 ["CALL", null, ["callee:00c5aea0:8"]]
- 00514cd4 bytes cf171d94
+ 00514ce4 bytes 6f181d94
- 00514ce0 ["INT_ADD", "register:40f0:8", ["const:514ce0:8", "const:4:8"]]
- 00514ce0 ["CALL", null, ["callee:00c599b0:8"]]
+ 00514cf0 ["INT_ADD", "register:40f0:8", ["const:514cf0:8", "const:4:8"]]
+ 00514cf0 ["CALL", null, ["callee:00c599b0:8"]]
- 00514ce0 bytes 90121d94
+ 00514cf0 bytes 30131d94
- 00514cf0 ["INT_ADD", "register:40f0:8", ["const:514cf0:8", "const:4:8"]]
- 00514cf0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00514d00 ["INT_ADD", "register:40f0:8", ["const:514d00:8", "const:4:8"]]
+ 00514d00 ["CALL", null, ["callee:00c591e0:8"]]
- 00514cf0 bytes 98101d94
+ 00514d00 bytes 38111d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b4030d6d283314d6221dddc69b1e6e2"></a>

### [`00514e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514e68.md) → [`00514e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514e78.md) _ZN5BotanltERKNS_7X509_DNES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`005499c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00549/005499c8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5aac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aac0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`005499d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005499d8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5ad50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00514e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514e68.md#insn-00514e9c) · [`00514ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514e68.md#insn-00514ea8) · [`00515004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514e68.md#insn-00515004)
- 新版 [`00514eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514e78.md#insn-00514eac) · [`00514eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514e78.md#insn-00514eb8) · [`00515014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514e78.md#insn-00515014)

~~~diff
- 00514e9c ["INT_ADD", "register:40f0:8", ["const:514e9c:8", "const:4:8"]]
- 00514e9c ["CALL", null, ["callee:00c5ad50:8"]]
+ 00514eac ["INT_ADD", "register:40f0:8", ["const:514eac:8", "const:4:8"]]
+ 00514eac ["CALL", null, ["callee:00c5ad50:8"]]
- 00514e9c bytes 09171d94
+ 00514eac bytes a9171d94
- 00514ea8 ["INT_ADD", "register:40f0:8", ["const:514ea8:8", "const:4:8"]]
- 00514ea8 ["CALL", null, ["callee:00c5ad50:8"]]
+ 00514eb8 ["INT_ADD", "register:40f0:8", ["const:514eb8:8", "const:4:8"]]
+ 00514eb8 ["CALL", null, ["callee:00c5ad50:8"]]
- 00514ea8 bytes 06171d94
+ 00514eb8 bytes a6171d94
- 00515004 ["INT_ADD", "register:40f0:8", ["const:515004:8", "const:4:8"]]
- 00515004 ["CALL", null, ["callee:00c59380:8"]]
+ 00515014 ["INT_ADD", "register:40f0:8", ["const:515014:8", "const:4:8"]]
+ 00515014 ["CALL", null, ["callee:00c59380:8"]]
- 00515004 bytes 3b101d94
+ 00515014 bytes db101d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90d4d83c4c0e686283478db721294c0e"></a>

### [`00515460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/00515460.md) → [`00515470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515470.md) FUN_00515470

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00515104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/00515104.md) · 呼出先 7件 [`0053d70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053d/0053d70c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59720.md) [`00c59750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59750.md)
- 新版 呼出元 1件 [`00515114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515114.md) · 呼出先 7件 [`0053d71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053d71c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00515498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/00515460.md#insn-00515498) · [`00515578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/00515460.md#insn-00515578) · [`00515598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/00515460.md#insn-00515598)
- 新版 [`005154a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515470.md#insn-005154a8) · [`00515588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515470.md#insn-00515588) · [`005155a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515470.md#insn-005155a8)

~~~diff
- 00515498 ["INT_ADD", "register:40f0:8", ["const:515498:8", "const:4:8"]]
- 00515498 ["CALL", null, ["callee:00c599b0:8"]]
+ 005154a8 ["INT_ADD", "register:40f0:8", ["const:5154a8:8", "const:4:8"]]
+ 005154a8 ["CALL", null, ["callee:00c599b0:8"]]
- 00515498 bytes a2101d94
+ 005154a8 bytes 42111d94
- 00515578 ["INT_ADD", "register:40f0:8", ["const:515578:8", "const:4:8"]]
- 00515578 ["CALL", null, ["callee:0053d71c:8"]]
+ 00515588 ["INT_ADD", "register:40f0:8", ["const:515588:8", "const:4:8"]]
+ 00515588 ["CALL", null, ["callee:0053d71c:8"]]
- 00515578 bytes 65a00094
+ 00515588 bytes 65a00094
- 00515598 ["INT_ADD", "register:40f0:8", ["const:515598:8", "const:4:8"]]
- 00515598 ["CALL", null, ["callee:00c591e0:8"]]
+ 005155a8 ["INT_ADD", "register:40f0:8", ["const:5155a8:8", "const:4:8"]]
+ 005155a8 ["CALL", null, ["callee:00c591e0:8"]]
- 00515598 bytes 6e0e1d94
+ 005155a8 bytes 0e0f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c1de2ab1056aeb3d57db24bcac33990"></a>

### [`005156d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/005156d0.md) → [`005156e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/005156e0.md) FUN_005156e0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00508a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00508/00508a88.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 1件 [`00508a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508a98.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00515704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/005156d0.md#insn-00515704) · [`00515744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/005156d0.md#insn-00515744) · [`0051576c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/005156d0.md#insn-0051576c)
- 新版 [`00515714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/005156e0.md#insn-00515714) · [`00515754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/005156e0.md#insn-00515754) · [`0051577c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/005156e0.md#insn-0051577c)

~~~diff
- 00515704 ["INT_ADD", "register:40f0:8", ["const:515704:8", "const:4:8"]]
- 00515704 ["CALL", null, ["callee:00c5b100:8"]]
+ 00515714 ["INT_ADD", "register:40f0:8", ["const:515714:8", "const:4:8"]]
+ 00515714 ["CALL", null, ["callee:00c5b100:8"]]
- 00515704 bytes db151d94
+ 00515714 bytes 7b161d94
- 00515744 ["COPY", "register:0:8", ["register:4040:8"]]
- 00515744 ["INT_ADD", "register:40f0:8", ["const:515744:8", "const:4:8"]]
- 00515744 ["CALLIND", null, ["register:0:8"]]
+ 00515754 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00515754 ["INT_ADD", "register:40f0:8", ["const:515754:8", "const:4:8"]]
+ 00515754 ["CALLIND", null, ["register:0:8"]]
- 00515744 bytes 00013fd6
+ 00515754 bytes 00013fd6
- 0051576c ["INT_ADD", "register:40f0:8", ["const:51576c:8", "const:4:8"]]
- 0051576c ["CALL", null, ["callee:00c595d0:8"]]
+ 0051577c ["INT_ADD", "register:40f0:8", ["const:51577c:8", "const:4:8"]]
+ 0051577c ["CALL", null, ["callee:00c595d0:8"]]
- 0051576c bytes f50e1d94
+ 0051577c bytes 950f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ea5b2e5c96ede9a0c4d1a6b62de7b87"></a>

### [`00515814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/00515814.md) → [`00515824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515824.md) FUN_00515824

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054f790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054f/0054f790.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0054b794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054b/0054b794.md) [`0054bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054b/0054bb30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0054f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f7a0.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054b7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b7a4.md) [`0054bb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bb40.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00515864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/00515814.md#insn-00515864) · [`00515894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/00515814.md#insn-00515894) · [`005158b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/00515814.md#insn-005158b0)
- 新版 [`00515874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515824.md#insn-00515874) · [`005158a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515824.md#insn-005158a4) · [`005158c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515824.md#insn-005158c0)

~~~diff
- 00515864 ["INT_ADD", "register:40f0:8", ["const:515864:8", "const:4:8"]]
- 00515864 ["CALL", null, ["callee:0043bf14:8"]]
+ 00515874 ["INT_ADD", "register:40f0:8", ["const:515874:8", "const:4:8"]]
+ 00515874 ["CALL", null, ["callee:0043bf14:8"]]
- 00515864 bytes a899fc97
+ 00515874 bytes a899fc97
- 00515894 ["INT_ADD", "register:40f0:8", ["const:515894:8", "const:4:8"]]
- 00515894 ["CALL", null, ["callee:0054b7a4:8"]]
+ 005158a4 ["INT_ADD", "register:40f0:8", ["const:5158a4:8", "const:4:8"]]
+ 005158a4 ["CALL", null, ["callee:0054b7a4:8"]]
- 00515894 bytes c0d70094
+ 005158a4 bytes c0d70094
- 005158b0 ["INT_ADD", "register:40f0:8", ["const:5158b0:8", "const:4:8"]]
- 005158b0 ["CALL", null, ["callee:0054bb40:8"]]
+ 005158c0 ["INT_ADD", "register:40f0:8", ["const:5158c0:8", "const:4:8"]]
+ 005158c0 ["CALL", null, ["callee:0054bb40:8"]]
- 005158b0 bytes a0d80094
+ 005158c0 bytes a0d80094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c8c6e7813c7b866f970ad9d1171757c"></a>

### [`00516a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00516/00516a68.md) → [`00516a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516a78.md) FUN_00516a78

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00515a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/00515a24.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59730.md)
- 新版 呼出元 1件 [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00516aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00516/00516a68.md#insn-00516aac) · [`00516abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00516/00516a68.md#insn-00516abc) · [`00516b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00516/00516a68.md#insn-00516b0c)
- 新版 [`00516abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516a78.md#insn-00516abc) · [`00516acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516a78.md#insn-00516acc) · [`00516b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516a78.md#insn-00516b1c)

~~~diff
- 00516aac ["INT_ADD", "register:40f0:8", ["const:516aac:8", "const:4:8"]]
- 00516aac ["CALL", null, ["callee:00c599c0:8"]]
+ 00516abc ["INT_ADD", "register:40f0:8", ["const:516abc:8", "const:4:8"]]
+ 00516abc ["CALL", null, ["callee:00c599c0:8"]]
- 00516aac bytes 210b1d94
+ 00516abc bytes c10b1d94
- 00516abc ["INT_ADD", "register:40f0:8", ["const:516abc:8", "const:4:8"]]
- 00516abc ["CALL", null, ["callee:00c591e0:8"]]
+ 00516acc ["INT_ADD", "register:40f0:8", ["const:516acc:8", "const:4:8"]]
+ 00516acc ["CALL", null, ["callee:00c591e0:8"]]
- 00516abc bytes 25091d94
+ 00516acc bytes c5091d94
- 00516b0c ["INT_ADD", "register:40f0:8", ["const:516b0c:8", "const:4:8"]]
- 00516b0c ["CALL", null, ["callee:00c59210:8"]]
+ 00516b1c ["INT_ADD", "register:40f0:8", ["const:516b1c:8", "const:4:8"]]
+ 00516b1c ["CALL", null, ["callee:00c59210:8"]]
- 00516b0c bytes 1d091d94
+ 00516b1c bytes bd091d94
~~~


<a id="compare-6ddea45e88f57db0567cf0ac837df9be"></a>

### [`00516f24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00516/00516f24.md) → [`00516f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516f34.md) FUN_00516f34

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00503424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503424.md) [`0051172c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00511/0051172c.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00503434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503434.md) [`0051173c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/0051173c.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00516f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00516/00516f24.md#insn-00516f40) · [`00516f54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00516/00516f24.md#insn-00516f54) · [`00516f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00516/00516f24.md#insn-00516f74)
- 新版 [`00516f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516f34.md#insn-00516f50) · [`00516f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516f34.md#insn-00516f64) · [`00516f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516f34.md#insn-00516f84)

~~~diff
- 00516f40 ["INT_ADD", "register:40f0:8", ["const:516f40:8", "const:4:8"]]
- 00516f40 ["CALL", null, ["callee:00c591e0:8"]]
+ 00516f50 ["INT_ADD", "register:40f0:8", ["const:516f50:8", "const:4:8"]]
+ 00516f50 ["CALL", null, ["callee:00c591e0:8"]]
- 00516f40 bytes 04081d94
+ 00516f50 bytes a4081d94
- 00516f54 ["INT_ADD", "register:40f0:8", ["const:516f54:8", "const:4:8"]]
- 00516f54 ["CALL", null, ["callee:00c55020:8"]]
+ 00516f64 ["INT_ADD", "register:40f0:8", ["const:516f64:8", "const:4:8"]]
+ 00516f64 ["CALL", null, ["callee:00c55020:8"]]
- 00516f54 bytes 8ff71c94
+ 00516f64 bytes 2ff81c94
- 00516f74 ["COPY", "register:0:8", ["register:4040:8"]]
- 00516f74 ["INT_ADD", "register:40f0:8", ["const:516f74:8", "const:4:8"]]
- 00516f74 ["CALLIND", null, ["register:0:8"]]
+ 00516f84 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00516f84 ["INT_ADD", "register:40f0:8", ["const:516f84:8", "const:4:8"]]
+ 00516f84 ["CALLIND", null, ["register:0:8"]]
- 00516f74 bytes 00013fd6
+ 00516f84 bytes 00013fd6
~~~


<a id="compare-353e1ab7faca629ff326dea256a998db"></a>

### [`005173f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00517/005173f4.md) → [`00517404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517404.md) FUN_00517404

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00517440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00517/005173f4.md#insn-00517440)
- 新版 [`00517450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517404.md#insn-00517450)

~~~diff
- 00517440 ["COPY", "register:0:8", ["register:4040:8"]]
- 00517440 ["INT_ADD", "register:40f0:8", ["const:517440:8", "const:4:8"]]
- 00517440 ["CALLIND", null, ["register:0:8"]]
+ 00517450 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00517450 ["INT_ADD", "register:40f0:8", ["const:517450:8", "const:4:8"]]
+ 00517450 ["CALLIND", null, ["register:0:8"]]
- 00517440 bytes 00013fd6
+ 00517450 bytes 00013fd6
~~~


<a id="compare-d82ea3dc5fd343863fa2f5f2ac258541"></a>

### [`00517470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00517/00517470.md) → [`00517480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517480.md) _ZNK5Botan10Extensions14extensions_rawEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0054c5f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054c/0054c5f8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0054c608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c608.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00517514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00517/00517470.md#insn-00517514) · [`0051752c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00517/00517470.md#insn-0051752c) · [`00517548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00517/00517470.md#insn-00517548)
- 新版 [`00517524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517480.md#insn-00517524) · [`0051753c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517480.md#insn-0051753c) · [`00517558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517480.md#insn-00517558)

~~~diff
- 00517514 ["INT_ADD", "register:40f0:8", ["const:517514:8", "const:4:8"]]
- 00517514 ["CALL", null, ["callee:00c591c0:8"]]
+ 00517524 ["INT_ADD", "register:40f0:8", ["const:517524:8", "const:4:8"]]
+ 00517524 ["CALL", null, ["callee:00c591c0:8"]]
- 00517514 bytes 87061d94
+ 00517524 bytes 27071d94
- 0051752c ["INT_ADD", "register:40f0:8", ["const:51752c:8", "const:4:8"]]
- 0051752c ["CALL", null, ["callee:00c59330:8"]]
+ 0051753c ["INT_ADD", "register:40f0:8", ["const:51753c:8", "const:4:8"]]
+ 0051753c ["CALL", null, ["callee:00c59330:8"]]
- 0051752c bytes dd061d94
+ 0051753c bytes 7d071d94
- 00517548 ["INT_ADD", "register:40f0:8", ["const:517548:8", "const:4:8"]]
- 00517548 ["CALL", null, ["callee:0054c608:8"]]
+ 00517558 ["INT_ADD", "register:40f0:8", ["const:517558:8", "const:4:8"]]
+ 00517558 ["CALL", null, ["callee:0054c608:8"]]
- 00517548 bytes 2cd40094
+ 00517558 bytes 2cd40094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57fd412cda8bb15f46a722681684a85a"></a>

### [`00517934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00517/00517934.md) → [`00517944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517944.md) FUN_00517944

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00517950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00517/00517934.md#insn-00517950) · [`00517964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00517/00517934.md#insn-00517964) · [`00517990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00517/00517934.md#insn-00517990)
- 新版 [`00517960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517944.md#insn-00517960) · [`00517974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517944.md#insn-00517974) · [`005179a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517944.md#insn-005179a0)

~~~diff
- 00517950 ["INT_ADD", "register:40f0:8", ["const:517950:8", "const:4:8"]]
- 00517950 ["CALL", null, ["callee:00c591e0:8"]]
+ 00517960 ["INT_ADD", "register:40f0:8", ["const:517960:8", "const:4:8"]]
+ 00517960 ["CALL", null, ["callee:00c591e0:8"]]
- 00517950 bytes 80051d94
+ 00517960 bytes 20061d94
- 00517964 ["INT_ADD", "register:40f0:8", ["const:517964:8", "const:4:8"]]
- 00517964 ["CALL", null, ["callee:00c55020:8"]]
+ 00517974 ["INT_ADD", "register:40f0:8", ["const:517974:8", "const:4:8"]]
+ 00517974 ["CALL", null, ["callee:00c55020:8"]]
- 00517964 bytes 0bf51c94
+ 00517974 bytes abf51c94
- 00517990 ["COPY", "register:0:8", ["register:4040:8"]]
- 00517990 ["INT_ADD", "register:40f0:8", ["const:517990:8", "const:4:8"]]
- 00517990 ["CALLIND", null, ["register:0:8"]]
+ 005179a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005179a0 ["INT_ADD", "register:40f0:8", ["const:5179a0:8", "const:4:8"]]
+ 005179a0 ["CALLIND", null, ["register:0:8"]]
- 00517990 bytes 00013fd6
+ 005179a0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2099747eab0c3ffcc6a365b0bf779613"></a>

### [`00519d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00519/00519d5c.md) → [`00519d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519d6c.md) _ZNK5Botan14Cert_Extension24Subject_Alternative_Name11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053bed0.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5aa10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa10.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00519d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00519/00519d5c.md#insn-00519d8c) · [`00519da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00519/00519d5c.md#insn-00519da8) · [`00519de4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00519/00519d5c.md#insn-00519de4)
- 新版 [`00519d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519d6c.md#insn-00519d9c) · [`00519db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519d6c.md#insn-00519db8) · [`00519df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519d6c.md#insn-00519df4)

~~~diff
- 00519d8c ["INT_ADD", "register:40f0:8", ["const:519d8c:8", "const:4:8"]]
- 00519d8c ["CALL", null, ["callee:00c5aca0:8"]]
+ 00519d9c ["INT_ADD", "register:40f0:8", ["const:519d9c:8", "const:4:8"]]
+ 00519d9c ["CALL", null, ["callee:00c5aca0:8"]]
- 00519d8c bytes 21031d94
+ 00519d9c bytes c1031d94
- 00519da8 ["INT_ADD", "register:40f0:8", ["const:519da8:8", "const:4:8"]]
- 00519da8 ["CALL", null, ["callee:0046d800:8"]]
+ 00519db8 ["INT_ADD", "register:40f0:8", ["const:519db8:8", "const:4:8"]]
+ 00519db8 ["CALL", null, ["callee:0046d800:8"]]
- 00519da8 bytes 924efd97
+ 00519db8 bytes 924efd97
- 00519de4 ["INT_ADD", "register:40f0:8", ["const:519de4:8", "const:4:8"]]
- 00519de4 ["CALL", null, ["callee:0053bee0:8"]]
+ 00519df4 ["INT_ADD", "register:40f0:8", ["const:519df4:8", "const:4:8"]]
+ 00519df4 ["CALL", null, ["callee:0053bee0:8"]]
- 00519de4 bytes 3b880094
+ 00519df4 bytes 3b880094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b216a0fe6ecf6b34de5473d5ffd63c4"></a>

### [`00519e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00519/00519e44.md) → [`00519e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519e54.md) _ZNK5Botan14Cert_Extension23Issuer_Alternative_Name11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053bed0.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5aa10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa10.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00519e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00519/00519e44.md#insn-00519e74) · [`00519e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00519/00519e44.md#insn-00519e90) · [`00519ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00519/00519e44.md#insn-00519ecc)
- 新版 [`00519e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519e54.md#insn-00519e84) · [`00519ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519e54.md#insn-00519ea0) · [`00519edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519e54.md#insn-00519edc)

~~~diff
- 00519e74 ["INT_ADD", "register:40f0:8", ["const:519e74:8", "const:4:8"]]
- 00519e74 ["CALL", null, ["callee:00c5aca0:8"]]
+ 00519e84 ["INT_ADD", "register:40f0:8", ["const:519e84:8", "const:4:8"]]
+ 00519e84 ["CALL", null, ["callee:00c5aca0:8"]]
- 00519e74 bytes e7021d94
+ 00519e84 bytes 87031d94
- 00519e90 ["INT_ADD", "register:40f0:8", ["const:519e90:8", "const:4:8"]]
- 00519e90 ["CALL", null, ["callee:0046d800:8"]]
+ 00519ea0 ["INT_ADD", "register:40f0:8", ["const:519ea0:8", "const:4:8"]]
+ 00519ea0 ["CALL", null, ["callee:0046d800:8"]]
- 00519e90 bytes 584efd97
+ 00519ea0 bytes 584efd97
- 00519ecc ["INT_ADD", "register:40f0:8", ["const:519ecc:8", "const:4:8"]]
- 00519ecc ["CALL", null, ["callee:0053bee0:8"]]
+ 00519edc ["INT_ADD", "register:40f0:8", ["const:519edc:8", "const:4:8"]]
+ 00519edc ["CALL", null, ["callee:0053bee0:8"]]
- 00519ecc bytes 01880094
+ 00519edc bytes 01880094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-949bb30d18b0ed4b094e4ae20822f066"></a>

### [`0051ad34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051ad34.md) → [`0051ad44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051ad44.md) FUN_0051ad44

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0051a5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051a5e0.md) · 呼出先 7件 [`0051b104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051b104.md) [`0053dac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053d/0053dac0.md) [`0053db58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053d/0053db58.md) [`0053db6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053d/0053db6c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md)
- 新版 呼出元 1件 [`0051a5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a5f0.md) · 呼出先 7件 [`0051b114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b114.md) [`0053dad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dad0.md) [`0053db68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053db68.md) [`0053db7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053db7c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051adac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051ad34.md#insn-0051adac) · [`0051add0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051ad34.md#insn-0051add0) · [`0051ae1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051ad34.md#insn-0051ae1c)
- 新版 [`0051adbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051ad44.md#insn-0051adbc) · [`0051ade0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051ad44.md#insn-0051ade0) · [`0051ae2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051ad44.md#insn-0051ae2c)

~~~diff
- 0051adac ["INT_ADD", "register:40f0:8", ["const:51adac:8", "const:4:8"]]
- 0051adac ["CALL", null, ["callee:00c591c0:8"]]
+ 0051adbc ["INT_ADD", "register:40f0:8", ["const:51adbc:8", "const:4:8"]]
+ 0051adbc ["CALL", null, ["callee:00c591c0:8"]]
- 0051adac bytes 61f81c94
+ 0051adbc bytes 01f91c94
- 0051add0 ["INT_ADD", "register:40f0:8", ["const:51add0:8", "const:4:8"]]
- 0051add0 ["CALL", null, ["callee:0053db7c:8"]]
+ 0051ade0 ["INT_ADD", "register:40f0:8", ["const:51ade0:8", "const:4:8"]]
+ 0051ade0 ["CALL", null, ["callee:0053db7c:8"]]
- 0051add0 bytes 678b0094
+ 0051ade0 bytes 678b0094
- 0051ae1c ["INT_ADD", "register:40f0:8", ["const:51ae1c:8", "const:4:8"]]
- 0051ae1c ["CALL", null, ["callee:00c591c0:8"]]
+ 0051ae2c ["INT_ADD", "register:40f0:8", ["const:51ae2c:8", "const:4:8"]]
+ 0051ae2c ["CALL", null, ["callee:00c591c0:8"]]
- 0051ae1c bytes 45f81c94
+ 0051ae2c bytes e5f81c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-881e65c13bbb2f6dc316d99fb394a354"></a>

### [`0051aefc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051aefc.md) → [`0051af0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051af0c.md) FUN_0051af0c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0051a5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051a5e0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0051a5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a5f0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051af4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051aefc.md#insn-0051af4c) · [`0051af5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051aefc.md#insn-0051af5c) · [`0051af6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051aefc.md#insn-0051af6c)
- 新版 [`0051af5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051af0c.md#insn-0051af5c) · [`0051af6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051af0c.md#insn-0051af6c) · [`0051af7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051af0c.md#insn-0051af7c)

~~~diff
- 0051af4c ["INT_ADD", "register:40f0:8", ["const:51af4c:8", "const:4:8"]]
- 0051af4c ["CALL", null, ["callee:00c591e0:8"]]
+ 0051af5c ["INT_ADD", "register:40f0:8", ["const:51af5c:8", "const:4:8"]]
+ 0051af5c ["CALL", null, ["callee:00c591e0:8"]]
- 0051af4c bytes 01f81c94
+ 0051af5c bytes a1f81c94
- 0051af5c ["INT_ADD", "register:40f0:8", ["const:51af5c:8", "const:4:8"]]
- 0051af5c ["CALL", null, ["callee:00c591e0:8"]]
+ 0051af6c ["INT_ADD", "register:40f0:8", ["const:51af6c:8", "const:4:8"]]
+ 0051af6c ["CALL", null, ["callee:00c591e0:8"]]
- 0051af5c bytes fdf71c94
+ 0051af6c bytes 9df81c94
- 0051af6c ["INT_ADD", "register:40f0:8", ["const:51af6c:8", "const:4:8"]]
- 0051af6c ["CALL", null, ["callee:00c591e0:8"]]
+ 0051af7c ["INT_ADD", "register:40f0:8", ["const:51af7c:8", "const:4:8"]]
+ 0051af7c ["CALL", null, ["callee:00c591e0:8"]]
- 0051af6c bytes f9f71c94
+ 0051af7c bytes 99f81c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0a088b4a0499f0d6bba1dc0095dd0db"></a>

### [`0051b024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051b024.md) → [`0051b034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b034.md) FUN_0051b034

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0051a5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051a5e0.md) [`0053208c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/0053208c.md) [`00532094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532094.md) [`0054d804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054d/0054d804.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`0051a5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a5f0.md) [`0053209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/0053209c.md) [`005320a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005320a4.md) [`0054d814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d814.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051b06c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051b024.md#insn-0051b06c) · [`0051b07c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051b024.md#insn-0051b07c) · [`0051b08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051b024.md#insn-0051b08c)
- 新版 [`0051b07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b034.md#insn-0051b07c) · [`0051b08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b034.md#insn-0051b08c) · [`0051b09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b034.md#insn-0051b09c)

~~~diff
- 0051b06c ["INT_ADD", "register:40f0:8", ["const:51b06c:8", "const:4:8"]]
- 0051b06c ["CALL", null, ["callee:00c591e0:8"]]
+ 0051b07c ["INT_ADD", "register:40f0:8", ["const:51b07c:8", "const:4:8"]]
+ 0051b07c ["CALL", null, ["callee:00c591e0:8"]]
- 0051b06c bytes b9f71c94
+ 0051b07c bytes 59f81c94
- 0051b07c ["INT_ADD", "register:40f0:8", ["const:51b07c:8", "const:4:8"]]
- 0051b07c ["CALL", null, ["callee:00c591e0:8"]]
+ 0051b08c ["INT_ADD", "register:40f0:8", ["const:51b08c:8", "const:4:8"]]
+ 0051b08c ["CALL", null, ["callee:00c591e0:8"]]
- 0051b07c bytes b5f71c94
+ 0051b08c bytes 55f81c94
- 0051b08c ["INT_ADD", "register:40f0:8", ["const:51b08c:8", "const:4:8"]]
- 0051b08c ["CALL", null, ["callee:00c591e0:8"]]
+ 0051b09c ["INT_ADD", "register:40f0:8", ["const:51b09c:8", "const:4:8"]]
+ 0051b09c ["CALL", null, ["callee:00c591e0:8"]]
- 0051b08c bytes b1f71c94
+ 0051b09c bytes 51f81c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9ab8917b934d601187730c890069d4d"></a>

### [`0051b104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051b104.md) → [`0051b114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b114.md) FUN_0051b114

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0051ad34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051ad34.md) [`0053fc70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053f/0053fc70.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`0051ad44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051ad44.md) [`0053fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc80.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051b14c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051b104.md#insn-0051b14c) · [`0051b15c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051b104.md#insn-0051b15c)
- 新版 [`0051b15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b114.md#insn-0051b15c) · [`0051b16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b114.md#insn-0051b16c)

~~~diff
- 0051b14c ["INT_ADD", "register:40f0:8", ["const:51b14c:8", "const:4:8"]]
- 0051b14c ["CALL", null, ["callee:00c591e0:8"]]
+ 0051b15c ["INT_ADD", "register:40f0:8", ["const:51b15c:8", "const:4:8"]]
+ 0051b15c ["CALL", null, ["callee:00c591e0:8"]]
- 0051b14c bytes 81f71c94
+ 0051b15c bytes 21f81c94
- 0051b15c ["INT_ADD", "register:40f0:8", ["const:51b15c:8", "const:4:8"]]
- 0051b15c ["CALL", null, ["callee:00c591e0:8"]]
+ 0051b16c ["INT_ADD", "register:40f0:8", ["const:51b16c:8", "const:4:8"]]
+ 0051b16c ["CALL", null, ["callee:00c591e0:8"]]
- 0051b15c bytes 7df71c94
+ 0051b16c bytes 1df81c94
~~~


<a id="compare-216a7a259eb85f714593103de11731d7"></a>

### [`0051bbc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051bbc8.md) → [`0051bbd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bbd8.md) _ZNK5Botan16X509_Certificate11is_criticalERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aef0.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59720.md) [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 1件 [`00c5b180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b180.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051bbec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051bbc8.md#insn-0051bbec) · [`0051bbfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051bbc8.md#insn-0051bbfc) · [`0051bcfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051bbc8.md#insn-0051bcfc)
- 新版 [`0051bbfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bbd8.md#insn-0051bbfc) · [`0051bc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bbd8.md#insn-0051bc0c) · [`0051bd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bbd8.md#insn-0051bd0c)

~~~diff
- 0051bbec ["INT_ADD", "register:40f0:8", ["const:51bbec:8", "const:4:8"]]
- 0051bbec ["CALL", null, ["callee:00c5ad20:8"]]
+ 0051bbfc ["INT_ADD", "register:40f0:8", ["const:51bbfc:8", "const:4:8"]]
+ 0051bbfc ["CALL", null, ["callee:00c5ad20:8"]]
- 0051bbec bytes a9fb1c94
+ 0051bbfc bytes 49fc1c94
- 0051bbfc ["INT_ADD", "register:40f0:8", ["const:51bbfc:8", "const:4:8"]]
- 0051bbfc ["CALL", null, ["callee:00c599b0:8"]]
+ 0051bc0c ["INT_ADD", "register:40f0:8", ["const:51bc0c:8", "const:4:8"]]
+ 0051bc0c ["CALL", null, ["callee:00c599b0:8"]]
- 0051bbfc bytes c9f61c94
+ 0051bc0c bytes 69f71c94
- 0051bcfc ["INT_ADD", "register:40f0:8", ["const:51bcfc:8", "const:4:8"]]
- 0051bcfc ["CALL", null, ["callee:00c591e0:8"]]
+ 0051bd0c ["INT_ADD", "register:40f0:8", ["const:51bd0c:8", "const:4:8"]]
+ 0051bd0c ["CALL", null, ["callee:00c591e0:8"]]
- 0051bcfc bytes 95f41c94
+ 0051bd0c bytes 35f51c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c32f306a717aa554b7a1e8ab7cd66bd5"></a>

### [`0051bd34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051bd34.md) → [`0051bd44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bd44.md) FUN_0051bd44

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051bd9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051bd34.md#insn-0051bd9c) · [`0051bdd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051bd34.md#insn-0051bdd0)
- 新版 [`0051bdac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bd44.md#insn-0051bdac) · [`0051bde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051bd44.md#insn-0051bde0)

~~~diff
- 0051bd9c ["INT_ADD", "register:40f0:8", ["const:51bd9c:8", "const:4:8"]]
- 0051bd9c ["CALL", null, ["callee:00c591c0:8"]]
+ 0051bdac ["INT_ADD", "register:40f0:8", ["const:51bdac:8", "const:4:8"]]
+ 0051bdac ["CALL", null, ["callee:00c591c0:8"]]
- 0051bd9c bytes 65f41c94
+ 0051bdac bytes 05f51c94
- 0051bdd0 ["INT_ADD", "register:40f0:8", ["const:51bdd0:8", "const:4:8"]]
- 0051bdd0 ["CALL", null, ["callee:0043bf14:8"]]
+ 0051bde0 ["INT_ADD", "register:40f0:8", ["const:51bde0:8", "const:4:8"]]
+ 0051bde0 ["CALL", null, ["callee:0043bf14:8"]]
- 0051bdd0 bytes 4d80fc97
+ 0051bde0 bytes 4d80fc97
~~~


<a id="compare-d3a9ccad603dbe16a4ae00cac71612c8"></a>

### [`0051be04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051be04.md) → [`0051be14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051be14.md) FUN_0051be14

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051be20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051be04.md#insn-0051be20)
- 新版 [`0051be30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051be14.md#insn-0051be30)

~~~diff
- 0051be20 ["INT_ADD", "register:40f0:8", ["const:51be20:8", "const:4:8"]]
- 0051be20 ["CALL", null, ["callee:00c591e0:8"]]
+ 0051be30 ["INT_ADD", "register:40f0:8", ["const:51be30:8", "const:4:8"]]
+ 0051be30 ["CALL", null, ["callee:00c591e0:8"]]
- 0051be20 bytes 4cf41c94
+ 0051be30 bytes ecf41c94
~~~


<a id="compare-e85387701d3c75dd79a4fefb6be4b17f"></a>

### [`0051c350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051c350.md) → [`0051c360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051c360.md) FUN_0051c360

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051c398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051c350.md#insn-0051c398)
- 新版 [`0051c3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051c360.md#insn-0051c3a8)

~~~diff
- 0051c398 ["INT_ADD", "register:40f0:8", ["const:51c398:8", "const:4:8"]]
- 0051c398 ["CALL", null, ["callee:00c591e0:8"]]
+ 0051c3a8 ["INT_ADD", "register:40f0:8", ["const:51c3a8:8", "const:4:8"]]
+ 0051c3a8 ["CALL", null, ["callee:00c591e0:8"]]
- 0051c398 bytes eef21c94
+ 0051c3a8 bytes 8ef31c94
~~~


<a id="compare-277cf70e55817c30af0ac8a590618f1a"></a>

### [`0051cb6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051cb6c.md) → [`0051cb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cb7c.md) _ZN5Botan14Cert_Extension20Certificate_Policies8validateERKNS_16X509_CertificateES4_RKNSt6__ndk16vectorINS5_10shared_ptrIS3_EENS5_9allocator

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0051ccf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051ccf4.md) [`00540c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c1c.md) [`0054d44c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054d/0054d44c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0051cd04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cd04.md) [`00540c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c2c.md) [`0054d45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d45c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051cba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051cb6c.md#insn-0051cba4) · [`0051cc38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051cb6c.md#insn-0051cc38) · [`0051cc6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051cb6c.md#insn-0051cc6c)
- 新版 [`0051cbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cb7c.md#insn-0051cbb4) · [`0051cc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cb7c.md#insn-0051cc48) · [`0051cc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cb7c.md#insn-0051cc7c)

~~~diff
- 0051cba4 ["INT_ADD", "register:40f0:8", ["const:51cba4:8", "const:4:8"]]
- 0051cba4 ["CALL", null, ["callee:0051cd04:8"]]
+ 0051cbb4 ["INT_ADD", "register:40f0:8", ["const:51cbb4:8", "const:4:8"]]
+ 0051cbb4 ["CALL", null, ["callee:0051cd04:8"]]
- 0051cba4 bytes 54000094
+ 0051cbb4 bytes 54000094
- 0051cc38 ["INT_ADD", "register:40f0:8", ["const:51cc38:8", "const:4:8"]]
- 0051cc38 ["CALL", null, ["callee:00c591c0:8"]]
+ 0051cc48 ["INT_ADD", "register:40f0:8", ["const:51cc48:8", "const:4:8"]]
+ 0051cc48 ["CALL", null, ["callee:00c591c0:8"]]
- 0051cc38 bytes bef01c94
+ 0051cc48 bytes 5ef11c94
- 0051cc6c ["INT_ADD", "register:40f0:8", ["const:51cc6c:8", "const:4:8"]]
- 0051cc6c ["CALL", null, ["callee:0043bf14:8"]]
+ 0051cc7c ["INT_ADD", "register:40f0:8", ["const:51cc7c:8", "const:4:8"]]
+ 0051cc7c ["CALL", null, ["callee:0043bf14:8"]]
- 0051cc6c bytes a67cfc97
+ 0051cc7c bytes a67cfc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-162d37817c3c88787f682b679cca4593"></a>

### [`0051ccf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051ccf4.md) → [`0051cd04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cd04.md) FUN_0051cd04

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0051cb6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051cb6c.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0054cf94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054c/0054cf94.md) [`0054d330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054d/0054d330.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0051cb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cb7c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054cfa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cfa4.md) [`0054d340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d340.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051cd44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051ccf4.md#insn-0051cd44) · [`0051cd74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051ccf4.md#insn-0051cd74) · [`0051cd90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051ccf4.md#insn-0051cd90)
- 新版 [`0051cd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cd04.md#insn-0051cd54) · [`0051cd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cd04.md#insn-0051cd84) · [`0051cda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051cd04.md#insn-0051cda0)

~~~diff
- 0051cd44 ["INT_ADD", "register:40f0:8", ["const:51cd44:8", "const:4:8"]]
- 0051cd44 ["CALL", null, ["callee:0043bf14:8"]]
+ 0051cd54 ["INT_ADD", "register:40f0:8", ["const:51cd54:8", "const:4:8"]]
+ 0051cd54 ["CALL", null, ["callee:0043bf14:8"]]
- 0051cd44 bytes 707cfc97
+ 0051cd54 bytes 707cfc97
- 0051cd74 ["INT_ADD", "register:40f0:8", ["const:51cd74:8", "const:4:8"]]
- 0051cd74 ["CALL", null, ["callee:0054cfa4:8"]]
+ 0051cd84 ["INT_ADD", "register:40f0:8", ["const:51cd84:8", "const:4:8"]]
+ 0051cd84 ["CALL", null, ["callee:0054cfa4:8"]]
- 0051cd74 bytes 88c00094
+ 0051cd84 bytes 88c00094
- 0051cd90 ["INT_ADD", "register:40f0:8", ["const:51cd90:8", "const:4:8"]]
- 0051cd90 ["CALL", null, ["callee:0054d340:8"]]
+ 0051cda0 ["INT_ADD", "register:40f0:8", ["const:51cda0:8", "const:4:8"]]
+ 0051cda0 ["CALL", null, ["callee:0054d340:8"]]
- 0051cd90 bytes 68c10094
+ 0051cda0 bytes 68c10094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4cfd4e2d6664670e8018f40389a65440"></a>

### [`0051f3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f3a8.md) → [`0051f3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f3b8.md) _ZNK5Botan14Cert_Extension17Unknown_Extension12encode_innerEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051f3d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f3a8.md#insn-0051f3d8) · [`0051f3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f3a8.md#insn-0051f3f0) · [`0051f40c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f3a8.md#insn-0051f40c)
- 新版 [`0051f3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f3b8.md#insn-0051f3e8) · [`0051f400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f3b8.md#insn-0051f400) · [`0051f41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f3b8.md#insn-0051f41c)

~~~diff
- 0051f3d8 ["INT_ADD", "register:40f0:8", ["const:51f3d8:8", "const:4:8"]]
- 0051f3d8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0051f3e8 ["INT_ADD", "register:40f0:8", ["const:51f3e8:8", "const:4:8"]]
+ 0051f3e8 ["CALL", null, ["callee:00c591c0:8"]]
- 0051f3d8 bytes d6e61c94
+ 0051f3e8 bytes 76e71c94
- 0051f3f0 ["INT_ADD", "register:40f0:8", ["const:51f3f0:8", "const:4:8"]]
- 0051f3f0 ["CALL", null, ["callee:00c59330:8"]]
+ 0051f400 ["INT_ADD", "register:40f0:8", ["const:51f400:8", "const:4:8"]]
+ 0051f400 ["CALL", null, ["callee:00c59330:8"]]
- 0051f3f0 bytes 2ce71c94
+ 0051f400 bytes cce71c94
- 0051f40c ["INT_ADD", "register:40f0:8", ["const:51f40c:8", "const:4:8"]]
- 0051f40c ["CALL", null, ["callee:0049f79c:8"]]
+ 0051f41c ["INT_ADD", "register:40f0:8", ["const:51f41c:8", "const:4:8"]]
+ 0051f41c ["CALL", null, ["callee:0049f79c:8"]]
- 0051f40c bytes e000fe97
+ 0051f41c bytes e000fe97
~~~


<a id="compare-9b91a5a1d2e08b8118df1eb8e3d9dd52"></a>

### [`0051f454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f454.md) → [`0051f464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f464.md) _ZNK5Botan11X509_Object11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59750.md) [`00c59760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59760.md) [`00c59770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59770.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md) [`00c599f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599f0.md) [`00c59a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051f47c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f454.md#insn-0051f47c) · [`0051f48c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f454.md#insn-0051f48c) · [`0051f4a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f454.md#insn-0051f4a8)
- 新版 [`0051f48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f464.md#insn-0051f48c) · [`0051f49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f464.md#insn-0051f49c) · [`0051f4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f464.md#insn-0051f4b8)

~~~diff
- 0051f47c ["INT_ADD", "register:40f0:8", ["const:51f47c:8", "const:4:8"]]
- 0051f47c ["CALL", null, ["callee:00c599e0:8"]]
+ 0051f48c ["INT_ADD", "register:40f0:8", ["const:51f48c:8", "const:4:8"]]
+ 0051f48c ["CALL", null, ["callee:00c599e0:8"]]
- 0051f47c bytes b5e81c94
+ 0051f48c bytes 55e91c94
- 0051f48c ["INT_ADD", "register:40f0:8", ["const:51f48c:8", "const:4:8"]]
- 0051f48c ["CALL", null, ["callee:00c599e0:8"]]
+ 0051f49c ["INT_ADD", "register:40f0:8", ["const:51f49c:8", "const:4:8"]]
+ 0051f49c ["CALL", null, ["callee:00c599e0:8"]]
- 0051f48c bytes b1e81c94
+ 0051f49c bytes 51e91c94
- 0051f4a8 ["INT_ADD", "register:40f0:8", ["const:51f4a8:8", "const:4:8"]]
- 0051f4a8 ["CALL", null, ["callee:00c599f0:8"]]
+ 0051f4b8 ["INT_ADD", "register:40f0:8", ["const:51f4b8:8", "const:4:8"]]
+ 0051f4b8 ["CALL", null, ["callee:00c599f0:8"]]
- 0051f4a8 bytes aee81c94
+ 0051f4b8 bytes 4ee91c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89b8e5835673bb000e9db4008be1075e"></a>

### [`0051f7f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f7f4.md) → [`0051f804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f804.md) _ZNK5Botan11X509_Object10PEM_encodeEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a530.md) [`00c5af20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5af20.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7c0.md) [`00c5b1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b1b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0051f820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f7f4.md#insn-0051f820) · [`0051f834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f7f4.md#insn-0051f834) · [`0051f84c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f7f4.md#insn-0051f84c)
- 新版 [`0051f830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f804.md#insn-0051f830) · [`0051f844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f804.md#insn-0051f844) · [`0051f85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f804.md#insn-0051f85c)

~~~diff
- 0051f820 ["INT_ADD", "register:40f0:8", ["const:51f820:8", "const:4:8"]]
- 0051f820 ["CALL", null, ["callee:00c5b1b0:8"]]
+ 0051f830 ["INT_ADD", "register:40f0:8", ["const:51f830:8", "const:4:8"]]
+ 0051f830 ["CALL", null, ["callee:00c5b1b0:8"]]
- 0051f820 bytes c0ed1c94
+ 0051f830 bytes 60ee1c94
- 0051f834 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051f834 ["INT_ADD", "register:40f0:8", ["const:51f834:8", "const:4:8"]]
- 0051f834 ["CALLIND", null, ["register:0:8"]]
+ 0051f844 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051f844 ["INT_ADD", "register:40f0:8", ["const:51f844:8", "const:4:8"]]
+ 0051f844 ["CALLIND", null, ["register:0:8"]]
- 0051f834 bytes 20013fd6
+ 0051f844 bytes 20013fd6
- 0051f84c ["INT_ADD", "register:40f0:8", ["const:51f84c:8", "const:4:8"]]
- 0051f84c ["CALL", null, ["callee:00c5a7c0:8"]]
+ 0051f85c ["INT_ADD", "register:40f0:8", ["const:51f85c:8", "const:4:8"]]
+ 0051f85c ["CALL", null, ["callee:00c5a7c0:8"]]
- 0051f84c bytes 39eb1c94
+ 0051f85c bytes d9eb1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e5afabeba0e0591c61b77bf43e3f212"></a>

### [`00520310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00520/00520310.md) → [`00520320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520320.md) FUN_00520320

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052032c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00520/00520310.md#insn-0052032c) · [`0052033c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00520/00520310.md#insn-0052033c) · [`0052034c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00520/00520310.md#insn-0052034c)
- 新版 [`0052033c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520320.md#insn-0052033c) · [`0052034c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520320.md#insn-0052034c) · [`0052035c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520320.md#insn-0052035c)

~~~diff
- 0052032c ["INT_ADD", "register:40f0:8", ["const:52032c:8", "const:4:8"]]
- 0052032c ["CALL", null, ["callee:00c591e0:8"]]
+ 0052033c ["INT_ADD", "register:40f0:8", ["const:52033c:8", "const:4:8"]]
+ 0052033c ["CALL", null, ["callee:00c591e0:8"]]
- 0052032c bytes 09e31c94
+ 0052033c bytes a9e31c94
- 0052033c ["INT_ADD", "register:40f0:8", ["const:52033c:8", "const:4:8"]]
- 0052033c ["CALL", null, ["callee:00c591e0:8"]]
+ 0052034c ["INT_ADD", "register:40f0:8", ["const:52034c:8", "const:4:8"]]
+ 0052034c ["CALL", null, ["callee:00c591e0:8"]]
- 0052033c bytes 05e31c94
+ 0052034c bytes a5e31c94
- 0052034c ["INT_ADD", "register:40f0:8", ["const:52034c:8", "const:4:8"]]
- 0052034c ["CALL", null, ["callee:00c591e0:8"]]
+ 0052035c ["INT_ADD", "register:40f0:8", ["const:52035c:8", "const:4:8"]]
+ 0052035c ["CALL", null, ["callee:00c591e0:8"]]
- 0052034c bytes 01e31c94
+ 0052035c bytes a1e31c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cad863e89781712b1000029a9382f4cc"></a>

### [`00520394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00520/00520394.md) → [`005203a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/005203a4.md) _ZNK5Botan11X509_Object15check_signatureERKNS_10Public_KeyE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ad50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5afe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5afe0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052039c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00520/00520394.md#insn-0052039c)
- 新版 [`005203ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/005203a4.md#insn-005203ac)

~~~diff
- 0052039c ["INT_ADD", "register:40f0:8", ["const:52039c:8", "const:4:8"]]
- 0052039c ["CALL", null, ["callee:00c5afe0:8"]]
+ 005203ac ["INT_ADD", "register:40f0:8", ["const:5203ac:8", "const:4:8"]]
+ 005203ac ["CALL", null, ["callee:00c5afe0:8"]]
- 0052039c bytes 6dea1c94
+ 005203ac bytes 0deb1c94
~~~


<a id="compare-dedcbc1e36ef40f951a4e97915fc6c81"></a>

### [`00520f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00520/00520f1c.md) → [`00520f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520f2c.md) FUN_00520f2c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00520f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00520/00520f1c.md#insn-00520f38) · [`00520f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00520/00520f1c.md#insn-00520f58)
- 新版 [`00520f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520f2c.md#insn-00520f48) · [`00520f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520f2c.md#insn-00520f68)

~~~diff
- 00520f38 ["INT_ADD", "register:40f0:8", ["const:520f38:8", "const:4:8"]]
- 00520f38 ["CALL", null, ["callee:00c55020:8"]]
+ 00520f48 ["INT_ADD", "register:40f0:8", ["const:520f48:8", "const:4:8"]]
+ 00520f48 ["CALL", null, ["callee:00c55020:8"]]
- 00520f38 bytes 96cf1c94
+ 00520f48 bytes 36d01c94
- 00520f58 ["COPY", "register:0:8", ["register:4040:8"]]
- 00520f58 ["INT_ADD", "register:40f0:8", ["const:520f58:8", "const:4:8"]]
- 00520f58 ["CALLIND", null, ["register:0:8"]]
+ 00520f68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00520f68 ["INT_ADD", "register:40f0:8", ["const:520f68:8", "const:4:8"]]
+ 00520f68 ["CALLIND", null, ["register:0:8"]]
- 00520f58 bytes 00013fd6
+ 00520f68 bytes 00013fd6
~~~


<a id="compare-8a16e587abe00911d59d8820357ec35c"></a>

### [`00522b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522b88.md) → [`00522b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522b98.md) FUN_00522b98

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054d804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054d/0054d804.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054d814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d814.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522b88.md#insn-00522ba4)
- 新版 [`00522bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522b98.md#insn-00522bb4)

~~~diff
- 00522ba4 ["INT_ADD", "register:40f0:8", ["const:522ba4:8", "const:4:8"]]
- 00522ba4 ["CALL", null, ["callee:0054d814:8"]]
+ 00522bb4 ["INT_ADD", "register:40f0:8", ["const:522bb4:8", "const:4:8"]]
+ 00522bb4 ["CALL", null, ["callee:0054d814:8"]]
- 00522ba4 bytes 18ab0094
+ 00522bb4 bytes 18ab0094
~~~


<a id="compare-569ab31bbcadd32386d1ab8534da2c47"></a>

### [`00522cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522cc0.md) → [`00522cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522cd0.md) _ZNK5Botan16X509_Certificate12x509_versionEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522cc0.md#insn-00522cc8)
- 新版 [`00522cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522cd0.md#insn-00522cd8)

~~~diff
- 00522cc8 ["INT_ADD", "register:40f0:8", ["const:522cc8:8", "const:4:8"]]
- 00522cc8 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522cd8 ["INT_ADD", "register:40f0:8", ["const:522cd8:8", "const:4:8"]]
+ 00522cd8 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522cc8 bytes 72df1c94
+ 00522cd8 bytes 12e01c94
~~~


<a id="compare-054a33c08d07923a00522143cdb8ff80"></a>

### [`00522cd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522cd8.md) → [`00522ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522ce8.md) _ZNK5Botan16X509_Certificate14is_self_signedEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522cd8.md#insn-00522ce0)
- 新版 [`00522cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522ce8.md#insn-00522cf0)

~~~diff
- 00522ce0 ["INT_ADD", "register:40f0:8", ["const:522ce0:8", "const:4:8"]]
- 00522ce0 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522cf0 ["INT_ADD", "register:40f0:8", ["const:522cf0:8", "const:4:8"]]
+ 00522cf0 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522ce0 bytes 6cdf1c94
+ 00522cf0 bytes 0ce01c94
~~~


<a id="compare-53e5c30646d89838aa39d9d073bf60b1"></a>

### [`00522cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522cf0.md) → [`00522d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d00.md) _ZNK5Botan16X509_Certificate10not_beforeEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522cf0.md#insn-00522cf8)
- 新版 [`00522d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d00.md#insn-00522d08)

~~~diff
- 00522cf8 ["INT_ADD", "register:40f0:8", ["const:522cf8:8", "const:4:8"]]
- 00522cf8 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522d08 ["INT_ADD", "register:40f0:8", ["const:522d08:8", "const:4:8"]]
+ 00522d08 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522cf8 bytes 66df1c94
+ 00522d08 bytes 06e01c94
~~~


<a id="compare-45bb2c79ec9913dde914f86d4d1f872d"></a>

### [`00522d08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d08.md) → [`00522d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d18.md) _ZNK5Botan16X509_Certificate9not_afterEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d08.md#insn-00522d10)
- 新版 [`00522d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d18.md#insn-00522d20)

~~~diff
- 00522d10 ["INT_ADD", "register:40f0:8", ["const:522d10:8", "const:4:8"]]
- 00522d10 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522d20 ["INT_ADD", "register:40f0:8", ["const:522d20:8", "const:4:8"]]
+ 00522d20 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522d10 bytes 60df1c94
+ 00522d20 bytes 00e01c94
~~~


<a id="compare-db069dca399d92f98f5d54b78e74ce4a"></a>

### [`00522d20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d20.md) → [`00522d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d30.md) _ZNK5Botan16X509_Certificate23subject_public_key_algoEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d20.md#insn-00522d28)
- 新版 [`00522d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d30.md#insn-00522d38)

~~~diff
- 00522d28 ["INT_ADD", "register:40f0:8", ["const:522d28:8", "const:4:8"]]
- 00522d28 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522d38 ["INT_ADD", "register:40f0:8", ["const:522d38:8", "const:4:8"]]
+ 00522d38 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522d28 bytes 5adf1c94
+ 00522d38 bytes fadf1c94
~~~


<a id="compare-3913d812b05a9824bb18acfa33646deb"></a>

### [`00522d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d38.md) → [`00522d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d48.md) _ZNK5Botan16X509_Certificate16v2_issuer_key_idEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d38.md#insn-00522d40)
- 新版 [`00522d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d48.md#insn-00522d50)

~~~diff
- 00522d40 ["INT_ADD", "register:40f0:8", ["const:522d40:8", "const:4:8"]]
- 00522d40 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522d50 ["INT_ADD", "register:40f0:8", ["const:522d50:8", "const:4:8"]]
+ 00522d50 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522d40 bytes 54df1c94
+ 00522d50 bytes f4df1c94
~~~


<a id="compare-0a0be08ffe3189037bf485bd36138391"></a>

### [`00522d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d50.md) → [`00522d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d60.md) _ZNK5Botan16X509_Certificate17v2_subject_key_idEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d50.md#insn-00522d58)
- 新版 [`00522d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d60.md#insn-00522d68)

~~~diff
- 00522d58 ["INT_ADD", "register:40f0:8", ["const:522d58:8", "const:4:8"]]
- 00522d58 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522d68 ["INT_ADD", "register:40f0:8", ["const:522d68:8", "const:4:8"]]
+ 00522d68 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522d58 bytes 4edf1c94
+ 00522d68 bytes eedf1c94
~~~


<a id="compare-e5302eb26a7412d98513a91ad31262e8"></a>

### [`00522d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d68.md) → [`00522d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d78.md) _ZNK5Botan16X509_Certificate23subject_public_key_bitsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d68.md#insn-00522d70)
- 新版 [`00522d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d78.md#insn-00522d80)

~~~diff
- 00522d70 ["INT_ADD", "register:40f0:8", ["const:522d70:8", "const:4:8"]]
- 00522d70 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522d80 ["INT_ADD", "register:40f0:8", ["const:522d80:8", "const:4:8"]]
+ 00522d80 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522d70 bytes 48df1c94
+ 00522d80 bytes e8df1c94
~~~


<a id="compare-726cac42a98238015a7b118073cf4dc8"></a>

### [`00522d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d80.md) → [`00522d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d90.md) _ZNK5Botan16X509_Certificate18is_serial_negativeEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d80.md#insn-00522d88)
- 新版 [`00522d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d90.md#insn-00522d98)

~~~diff
- 00522d88 ["INT_ADD", "register:40f0:8", ["const:522d88:8", "const:4:8"]]
- 00522d88 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522d98 ["INT_ADD", "register:40f0:8", ["const:522d98:8", "const:4:8"]]
+ 00522d98 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522d88 bytes 42df1c94
+ 00522d98 bytes e2df1c94
~~~


<a id="compare-d748d28624c7038cc5b9549da510fc09"></a>

### [`00522d98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d98.md) → [`00522da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522da8.md) _ZNK5Botan16X509_Certificate10path_limitEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522d98.md#insn-00522da0)
- 新版 [`00522db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522da8.md#insn-00522db0)

~~~diff
- 00522da0 ["INT_ADD", "register:40f0:8", ["const:522da0:8", "const:4:8"]]
- 00522da0 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522db0 ["INT_ADD", "register:40f0:8", ["const:522db0:8", "const:4:8"]]
+ 00522db0 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522da0 bytes 3cdf1c94
+ 00522db0 bytes dcdf1c94
~~~


<a id="compare-a4dbff1209f8661b02c432011a04a75b"></a>

### [`00522db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522db0.md) → [`00522dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522dc0.md) _ZNK5Botan16X509_Certificate11constraintsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522db0.md#insn-00522db8)
- 新版 [`00522dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522dc0.md#insn-00522dc8)

~~~diff
- 00522db8 ["INT_ADD", "register:40f0:8", ["const:522db8:8", "const:4:8"]]
- 00522db8 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522dc8 ["INT_ADD", "register:40f0:8", ["const:522dc8:8", "const:4:8"]]
+ 00522dc8 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522db8 bytes 36df1c94
+ 00522dc8 bytes d6df1c94
~~~


<a id="compare-f1c3aec62fc0528279c3c5529afa5c28"></a>

### [`00522dc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522dc8.md) → [`00522dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522dd8.md) _ZNK5Botan16X509_Certificate18extended_key_usageEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522dc8.md#insn-00522dd0)
- 新版 [`00522de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522dd8.md#insn-00522de0)

~~~diff
- 00522dd0 ["INT_ADD", "register:40f0:8", ["const:522dd0:8", "const:4:8"]]
- 00522dd0 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522de0 ["INT_ADD", "register:40f0:8", ["const:522de0:8", "const:4:8"]]
+ 00522de0 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522dd0 bytes 30df1c94
+ 00522de0 bytes d0df1c94
~~~


<a id="compare-b939a0a63f8636172b1fff26e76d81a9"></a>

### [`00522de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522de0.md) → [`00522df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522df0.md) _ZNK5Botan16X509_Certificate23certificate_policy_oidsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522de0.md#insn-00522de8)
- 新版 [`00522df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522df0.md#insn-00522df8)

~~~diff
- 00522de8 ["INT_ADD", "register:40f0:8", ["const:522de8:8", "const:4:8"]]
- 00522de8 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522df8 ["INT_ADD", "register:40f0:8", ["const:522df8:8", "const:4:8"]]
+ 00522df8 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522de8 bytes 2adf1c94
+ 00522df8 bytes cadf1c94
~~~


<a id="compare-6e12146ec4231aa56eb4a09bb03b8220"></a>

### [`00522df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522df8.md) → [`00522e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522e08.md) _ZNK5Botan16X509_Certificate16name_constraintsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522df8.md#insn-00522e00)
- 新版 [`00522e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522e08.md#insn-00522e10)

~~~diff
- 00522e00 ["INT_ADD", "register:40f0:8", ["const:522e00:8", "const:4:8"]]
- 00522e00 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522e10 ["INT_ADD", "register:40f0:8", ["const:522e10:8", "const:4:8"]]
+ 00522e10 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522e00 bytes 24df1c94
+ 00522e10 bytes c4df1c94
~~~


<a id="compare-bfba056a0c304bb1a944340d05fadd3b"></a>

### [`00522e10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522e10.md) → [`00522e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522e20.md) _ZNK5Botan16X509_Certificate13v3_extensionsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522e10.md#insn-00522e18)
- 新版 [`00522e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522e20.md#insn-00522e28)

~~~diff
- 00522e18 ["INT_ADD", "register:40f0:8", ["const:522e18:8", "const:4:8"]]
- 00522e18 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522e28 ["INT_ADD", "register:40f0:8", ["const:522e28:8", "const:4:8"]]
+ 00522e28 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522e18 bytes 1edf1c94
+ 00522e28 bytes bedf1c94
~~~


<a id="compare-21f19791f93e4d1cf9d8357b41492b8f"></a>

### [`00522e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522e28.md) → [`00522e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522e38.md) _ZNK5Botan16X509_Certificate22allowed_extended_usageERKNS_3OIDE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00522/00522e28.md#insn-00522e38)
- 新版 [`00522e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522e38.md#insn-00522e48)

~~~diff
- 00522e38 ["INT_ADD", "register:40f0:8", ["const:522e38:8", "const:4:8"]]
- 00522e38 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00522e48 ["INT_ADD", "register:40f0:8", ["const:522e48:8", "const:4:8"]]
+ 00522e48 ["CALL", null, ["callee:00c5ad20:8"]]
- 00522e38 bytes 16df1c94
+ 00522e48 bytes b6df1c94
~~~


<a id="compare-973c7d2128adbb55e8e241e5add3b55e"></a>

### [`0052310c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/0052310c.md) → [`0052311c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/0052311c.md) _ZNK5Botan16X509_Certificate15has_constraintsENS_15Key_ConstraintsE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00523120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/0052310c.md#insn-00523120) · [`00523130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/0052310c.md#insn-00523130)
- 新版 [`00523130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/0052311c.md#insn-00523130) · [`00523140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/0052311c.md#insn-00523140)

~~~diff
- 00523120 ["INT_ADD", "register:40f0:8", ["const:523120:8", "const:4:8"]]
- 00523120 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00523130 ["INT_ADD", "register:40f0:8", ["const:523130:8", "const:4:8"]]
+ 00523130 ["CALL", null, ["callee:00c5ad20:8"]]
- 00523120 bytes 5cde1c94
+ 00523130 bytes fcde1c94
- 00523130 ["INT_ADD", "register:40f0:8", ["const:523130:8", "const:4:8"]]
- 00523130 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00523140 ["INT_ADD", "register:40f0:8", ["const:523140:8", "const:4:8"]]
+ 00523140 ["CALL", null, ["callee:00c5ad20:8"]]
- 00523130 bytes 58de1c94
+ 00523140 bytes f8de1c94
~~~


<a id="compare-cb85da73d791a5de57ee7218977eb7d7"></a>

### [`00523154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523154.md) → [`00523164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523164.md) _ZNK5Botan16X509_Certificate17has_ex_constraintERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59720.md) [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00523180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523154.md#insn-00523180) · [`00523188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523154.md#insn-00523188) · [`00523204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523154.md#insn-00523204)
- 新版 [`00523190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523164.md#insn-00523190) · [`00523198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523164.md#insn-00523198) · [`00523214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523164.md#insn-00523214)

~~~diff
- 00523180 ["INT_ADD", "register:40f0:8", ["const:523180:8", "const:4:8"]]
- 00523180 ["CALL", null, ["callee:00c599b0:8"]]
+ 00523190 ["INT_ADD", "register:40f0:8", ["const:523190:8", "const:4:8"]]
+ 00523190 ["CALL", null, ["callee:00c599b0:8"]]
- 00523180 bytes 68d91c94
+ 00523190 bytes 08da1c94
- 00523188 ["INT_ADD", "register:40f0:8", ["const:523188:8", "const:4:8"]]
- 00523188 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00523198 ["INT_ADD", "register:40f0:8", ["const:523198:8", "const:4:8"]]
+ 00523198 ["CALL", null, ["callee:00c5ad20:8"]]
- 00523188 bytes 42de1c94
+ 00523198 bytes e2de1c94
- 00523204 ["INT_ADD", "register:40f0:8", ["const:523204:8", "const:4:8"]]
- 00523204 ["CALL", null, ["callee:00c591e0:8"]]
+ 00523214 ["INT_ADD", "register:40f0:8", ["const:523214:8", "const:4:8"]]
+ 00523214 ["CALL", null, ["callee:00c591e0:8"]]
- 00523204 bytes 53d71c94
+ 00523214 bytes f3d71c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-edc6a6707c885471865f78a1129545ad"></a>

### [`00523274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523274.md) → [`00523284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523284.md) _ZNK5Botan16X509_Certificate17has_ex_constraintERKNS_3OIDE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00523284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523274.md#insn-00523284)
- 新版 [`00523294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523284.md#insn-00523294)

~~~diff
- 00523284 ["INT_ADD", "register:40f0:8", ["const:523284:8", "const:4:8"]]
- 00523284 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00523294 ["INT_ADD", "register:40f0:8", ["const:523294:8", "const:4:8"]]
+ 00523294 ["CALL", null, ["callee:00c5ad20:8"]]
- 00523284 bytes 03de1c94
+ 00523294 bytes a3de1c94
~~~


<a id="compare-df7465923cacd1748ee68ee3fc3dd8c1"></a>

### [`00523304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523304.md) → [`00523314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523314.md) _ZNK5Botan16X509_Certificate14ocsp_responderEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00523314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523304.md#insn-00523314)
- 新版 [`00523324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523314.md#insn-00523324)

~~~diff
- 00523314 ["INT_ADD", "register:40f0:8", ["const:523314:8", "const:4:8"]]
- 00523314 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00523324 ["INT_ADD", "register:40f0:8", ["const:523324:8", "const:4:8"]]
+ 00523324 ["CALL", null, ["callee:00c5ad20:8"]]
- 00523314 bytes dfdd1c94
+ 00523324 bytes 7fde1c94
~~~


<a id="compare-90bb85ea94fda3345c35736fe15d191b"></a>

### [`00523358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523358.md) → [`00523368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523368.md) _ZNK5Botan16X509_Certificate10ca_issuersEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00540abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540abc.md) [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00523368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523358.md#insn-00523368)
- 新版 [`00523378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523368.md#insn-00523378)

~~~diff
- 00523368 ["INT_ADD", "register:40f0:8", ["const:523368:8", "const:4:8"]]
- 00523368 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00523378 ["INT_ADD", "register:40f0:8", ["const:523378:8", "const:4:8"]]
+ 00523378 ["CALL", null, ["callee:00c5ad20:8"]]
- 00523368 bytes cadd1c94
+ 00523378 bytes 6ade1c94
~~~


<a id="compare-e82bef845bc86e7b45a318c15388e306"></a>

### [`005233a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/005233a0.md) → [`005233b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/005233b0.md) _ZNK5Botan16X509_Certificate22crl_distribution_pointEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005233b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/005233a0.md#insn-005233b4) · [`005233cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/005233a0.md#insn-005233cc)
- 新版 [`005233c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/005233b0.md#insn-005233c4) · [`005233dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/005233b0.md#insn-005233dc)

~~~diff
- 005233b4 ["INT_ADD", "register:40f0:8", ["const:5233b4:8", "const:4:8"]]
- 005233b4 ["CALL", null, ["callee:00c5ad20:8"]]
+ 005233c4 ["INT_ADD", "register:40f0:8", ["const:5233c4:8", "const:4:8"]]
+ 005233c4 ["CALL", null, ["callee:00c5ad20:8"]]
- 005233b4 bytes b7dd1c94
+ 005233c4 bytes 57de1c94
- 005233cc ["INT_ADD", "register:40f0:8", ["const:5233cc:8", "const:4:8"]]
- 005233cc ["CALL", null, ["callee:00c5ad20:8"]]
+ 005233dc ["INT_ADD", "register:40f0:8", ["const:5233dc:8", "const:4:8"]]
+ 005233dc ["CALL", null, ["callee:00c5ad20:8"]]
- 005233cc bytes b1dd1c94
+ 005233dc bytes 51de1c94
~~~


<a id="compare-7cc8141ef7d7ec0414d92d00a455edd6"></a>

### [`00523414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523414.md) → [`00523424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523424.md) _ZNK5Botan16X509_Certificate15issuer_alt_nameEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052341c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523414.md#insn-0052341c)
- 新版 [`0052342c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523424.md#insn-0052342c)

~~~diff
- 0052341c ["INT_ADD", "register:40f0:8", ["const:52341c:8", "const:4:8"]]
- 0052341c ["CALL", null, ["callee:00c5ad20:8"]]
+ 0052342c ["INT_ADD", "register:40f0:8", ["const:52342c:8", "const:4:8"]]
+ 0052342c ["CALL", null, ["callee:00c5ad20:8"]]
- 0052341c bytes 9ddd1c94
+ 0052342c bytes 3dde1c94
~~~


<a id="compare-dfbe120b88c3ce030099a1ea4e37c618"></a>

### [`00523b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523b70.md) → [`00523b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523b80.md) _ZNK5Botan16X509_Certificate11issuer_infoERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 12件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) [`005483f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/005483f8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 12件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00523ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523b70.md#insn-00523ba4) · [`00523bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523b70.md#insn-00523bb0) · [`00523bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00523/00523b70.md#insn-00523bbc)
- 新版 [`00523bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523b80.md#insn-00523bb4) · [`00523bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523b80.md#insn-00523bc0) · [`00523bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523b80.md#insn-00523bcc)

~~~diff
- 00523ba4 ["INT_ADD", "register:40f0:8", ["const:523ba4:8", "const:4:8"]]
- 00523ba4 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00523bb4 ["INT_ADD", "register:40f0:8", ["const:523bb4:8", "const:4:8"]]
+ 00523bb4 ["CALL", null, ["callee:00c5ad20:8"]]
- 00523ba4 bytes bbdb1c94
+ 00523bb4 bytes 5bdc1c94
- 00523bb0 ["INT_ADD", "register:40f0:8", ["const:523bb0:8", "const:4:8"]]
- 00523bb0 ["CALL", null, ["callee:00c5b0f0:8"]]
+ 00523bc0 ["INT_ADD", "register:40f0:8", ["const:523bc0:8", "const:4:8"]]
+ 00523bc0 ["CALL", null, ["callee:00c5b0f0:8"]]
- 00523bb0 bytes acdc1c94
+ 00523bc0 bytes 4cdd1c94
- 00523bbc ["INT_ADD", "register:40f0:8", ["const:523bbc:8", "const:4:8"]]
- 00523bbc ["CALL", null, ["callee:00c5ad20:8"]]
+ 00523bcc ["INT_ADD", "register:40f0:8", ["const:523bcc:8", "const:4:8"]]
+ 00523bcc ["CALL", null, ["callee:00c5ad20:8"]]
- 00523bbc bytes b5db1c94
+ 00523bcc bytes 55dc1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac8a8802efdd7bf8f89828b47c79eb34"></a>

### [`00524148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524148.md) → [`00524158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524158.md) _ZNK5Botan16X509_Certificate23load_subject_public_keyEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5acb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5acb0.md) · 呼出先 5件 [`004a6f7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a6f7c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a790.md) [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 1件 [`00c5af40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5af40.md) · 呼出先 5件 [`004a6f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6f8c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5aa20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa20.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052416c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524148.md#insn-0052416c) · [`00524178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524148.md#insn-00524178) · [`00524180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524148.md#insn-00524180)
- 新版 [`0052417c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524158.md#insn-0052417c) · [`00524188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524158.md#insn-00524188) · [`00524190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524158.md#insn-00524190)

~~~diff
- 0052416c ["INT_ADD", "register:40f0:8", ["const:52416c:8", "const:4:8"]]
- 0052416c ["CALL", null, ["callee:00c5ad20:8"]]
+ 0052417c ["INT_ADD", "register:40f0:8", ["const:52417c:8", "const:4:8"]]
+ 0052417c ["CALL", null, ["callee:00c5ad20:8"]]
- 0052416c bytes 49da1c94
+ 0052417c bytes e9da1c94
- 00524178 ["INT_ADD", "register:40f0:8", ["const:524178:8", "const:4:8"]]
- 00524178 ["CALL", null, ["callee:004a6f8c:8"]]
+ 00524188 ["INT_ADD", "register:40f0:8", ["const:524188:8", "const:4:8"]]
+ 00524188 ["CALL", null, ["callee:004a6f8c:8"]]
- 00524178 bytes 810bfe97
+ 00524188 bytes 810bfe97
- 00524180 ["INT_ADD", "register:40f0:8", ["const:524180:8", "const:4:8"]]
- 00524180 ["CALL", null, ["callee:00c5aa20:8"]]
+ 00524190 ["INT_ADD", "register:40f0:8", ["const:524190:8", "const:4:8"]]
+ 00524190 ["CALL", null, ["callee:00c5aa20:8"]]
- 00524180 bytes 84d91c94
+ 00524190 bytes 24da1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e44f08204f9c71ba0eee94e424607bb8"></a>

### [`005242bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/005242bc.md) → [`005242cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005242cc.md) _ZNK5Botan16X509_Certificate20raw_issuer_dn_sha256Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052431c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/005242bc.md#insn-0052431c) · [`0052432c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/005242bc.md#insn-0052432c) · [`0052433c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/005242bc.md#insn-0052433c)
- 新版 [`0052432c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005242cc.md#insn-0052432c) · [`0052433c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005242cc.md#insn-0052433c) · [`0052434c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005242cc.md#insn-0052434c)

~~~diff
- 0052431c ["INT_ADD", "register:40f0:8", ["const:52431c:8", "const:4:8"]]
- 0052431c ["CALL", null, ["callee:00c5a1a0:8"]]
+ 0052432c ["INT_ADD", "register:40f0:8", ["const:52432c:8", "const:4:8"]]
+ 0052432c ["CALL", null, ["callee:00c5a1a0:8"]]
- 0052431c bytes fdd61c94
+ 0052432c bytes 9dd71c94
- 0052432c ["INT_ADD", "register:40f0:8", ["const:52432c:8", "const:4:8"]]
- 0052432c ["CALL", null, ["callee:00c591e0:8"]]
+ 0052433c ["INT_ADD", "register:40f0:8", ["const:52433c:8", "const:4:8"]]
+ 0052433c ["CALL", null, ["callee:00c591e0:8"]]
- 0052432c bytes 09d31c94
+ 0052433c bytes a9d31c94
- 0052433c ["INT_ADD", "register:40f0:8", ["const:52433c:8", "const:4:8"]]
- 0052433c ["CALL", null, ["callee:00c591e0:8"]]
+ 0052434c ["INT_ADD", "register:40f0:8", ["const:52434c:8", "const:4:8"]]
+ 0052434c ["CALL", null, ["callee:00c591e0:8"]]
- 0052433c bytes 05d31c94
+ 0052434c bytes a5d31c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c378c5534c4954f5974fe856dc447b5"></a>

### [`005244ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/005244ac.md) → [`005244bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005244bc.md) _ZNK5Botan16X509_Certificate21raw_subject_dn_sha256Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c59e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e90.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5a120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a120.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052450c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/005244ac.md#insn-0052450c) · [`00524518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/005244ac.md#insn-00524518) · [`00524530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/005244ac.md#insn-00524530)
- 新版 [`0052451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005244bc.md#insn-0052451c) · [`00524528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005244bc.md#insn-00524528) · [`00524540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005244bc.md#insn-00524540)

~~~diff
- 0052450c ["INT_ADD", "register:40f0:8", ["const:52450c:8", "const:4:8"]]
- 0052450c ["CALL", null, ["callee:00c5a120:8"]]
+ 0052451c ["INT_ADD", "register:40f0:8", ["const:52451c:8", "const:4:8"]]
+ 0052451c ["CALL", null, ["callee:00c5a120:8"]]
- 0052450c bytes 61d61c94
+ 0052451c bytes 01d71c94
- 00524518 ["INT_ADD", "register:40f0:8", ["const:524518:8", "const:4:8"]]
- 00524518 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00524528 ["INT_ADD", "register:40f0:8", ["const:524528:8", "const:4:8"]]
+ 00524528 ["CALL", null, ["callee:00c5ad20:8"]]
- 00524518 bytes 5ed91c94
+ 00524528 bytes fed91c94
- 00524530 ["COPY", "register:0:8", ["register:4040:8"]]
- 00524530 ["INT_ADD", "register:40f0:8", ["const:524530:8", "const:4:8"]]
- 00524530 ["CALLIND", null, ["register:0:8"]]
+ 00524540 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00524540 ["INT_ADD", "register:40f0:8", ["const:524540:8", "const:4:8"]]
+ 00524540 ["CALLIND", null, ["register:0:8"]]
- 00524530 bytes 00013fd6
+ 00524540 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ed719d7188bb6e16fe01920fb85fa66"></a>

### [`00524644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524644.md) → [`00524654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524654.md) _ZNK5Botan16X509_Certificate14ex_constraintsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0052466c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/0052466c.md) [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0052467c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/0052467c.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00524654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524644.md#insn-00524654)
- 新版 [`00524664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524654.md#insn-00524664)

~~~diff
- 00524654 ["INT_ADD", "register:40f0:8", ["const:524654:8", "const:4:8"]]
- 00524654 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00524664 ["INT_ADD", "register:40f0:8", ["const:524664:8", "const:4:8"]]
+ 00524664 ["CALL", null, ["callee:00c5ad20:8"]]
- 00524654 bytes 0fd91c94
+ 00524664 bytes afd91c94
~~~


<a id="compare-665f0c1f6658fb961574d863d8b31faf"></a>

### [`0052466c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/0052466c.md) → [`0052467c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/0052467c.md) FUN_0052467c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00524644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524644.md) [`0052489c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/0052489c.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004412bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412bc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`00524654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524654.md) [`005248ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248ac.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005246f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/0052466c.md#insn-005246f8) · [`00524760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/0052466c.md#insn-00524760) · [`005247a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/0052466c.md#insn-005247a4)
- 新版 [`00524708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/0052467c.md#insn-00524708) · [`00524770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/0052467c.md#insn-00524770) · [`005247b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/0052467c.md#insn-005247b4)

~~~diff
- 005246f8 ["INT_ADD", "register:40f0:8", ["const:5246f8:8", "const:4:8"]]
- 005246f8 ["CALL", null, ["callee:00c59be0:8"]]
+ 00524708 ["INT_ADD", "register:40f0:8", ["const:524708:8", "const:4:8"]]
+ 00524708 ["CALL", null, ["callee:00c59be0:8"]]
- 005246f8 bytes 96d41c94
+ 00524708 bytes 36d51c94
- 00524760 ["INT_ADD", "register:40f0:8", ["const:524760:8", "const:4:8"]]
- 00524760 ["CALL", null, ["callee:00c591c0:8"]]
+ 00524770 ["INT_ADD", "register:40f0:8", ["const:524770:8", "const:4:8"]]
+ 00524770 ["CALL", null, ["callee:00c591c0:8"]]
- 00524760 bytes f4d11c94
+ 00524770 bytes 94d21c94
- 005247a4 ["INT_ADD", "register:40f0:8", ["const:5247a4:8", "const:4:8"]]
- 005247a4 ["CALL", null, ["callee:00c59330:8"]]
+ 005247b4 ["INT_ADD", "register:40f0:8", ["const:5247b4:8", "const:4:8"]]
+ 005247b4 ["CALL", null, ["callee:00c59330:8"]]
- 005247a4 bytes 3fd21c94
+ 005247b4 bytes dfd21c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37af86bdf1995c8920227cfa3c8b59ad"></a>

### [`0052489c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/0052489c.md) → [`005248ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248ac.md) _ZNK5Botan16X509_Certificate8policiesEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0052466c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/0052466c.md) [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0052467c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/0052467c.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005248ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/0052489c.md#insn-005248ac)
- 新版 [`005248bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248ac.md#insn-005248bc)

~~~diff
- 005248ac ["INT_ADD", "register:40f0:8", ["const:5248ac:8", "const:4:8"]]
- 005248ac ["CALL", null, ["callee:00c5ad20:8"]]
+ 005248bc ["INT_ADD", "register:40f0:8", ["const:5248bc:8", "const:4:8"]]
+ 005248bc ["CALL", null, ["callee:00c5ad20:8"]]
- 005248ac bytes 79d81c94
+ 005248bc bytes 19d91c94
~~~


<a id="compare-c87d843939a045856306515f5065603a"></a>

### [`005248c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/005248c4.md) → [`005248d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248d4.md) _ZNK5Botan16X509_Certificate11fingerprintERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a660.md) [`00c5af20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5af20.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a8f0.md) [`00c5b1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b1b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005248f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/005248c4.md#insn-005248f0) · [`00524904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/005248c4.md#insn-00524904) · [`00524914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/005248c4.md#insn-00524914)
- 新版 [`00524900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248d4.md#insn-00524900) · [`00524914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248d4.md#insn-00524914) · [`00524924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248d4.md#insn-00524924)

~~~diff
- 005248f0 ["INT_ADD", "register:40f0:8", ["const:5248f0:8", "const:4:8"]]
- 005248f0 ["CALL", null, ["callee:00c5b1b0:8"]]
+ 00524900 ["INT_ADD", "register:40f0:8", ["const:524900:8", "const:4:8"]]
+ 00524900 ["CALL", null, ["callee:00c5b1b0:8"]]
- 005248f0 bytes 8cd91c94
+ 00524900 bytes 2cda1c94
- 00524904 ["INT_ADD", "register:40f0:8", ["const:524904:8", "const:4:8"]]
- 00524904 ["CALL", null, ["callee:00c5a8f0:8"]]
+ 00524914 ["INT_ADD", "register:40f0:8", ["const:524914:8", "const:4:8"]]
+ 00524914 ["CALL", null, ["callee:00c5a8f0:8"]]
- 00524904 bytes 57d71c94
+ 00524914 bytes f7d71c94
- 00524914 ["INT_ADD", "register:40f0:8", ["const:524914:8", "const:4:8"]]
- 00524914 ["CALL", null, ["callee:00c591e0:8"]]
+ 00524924 ["INT_ADD", "register:40f0:8", ["const:524924:8", "const:4:8"]]
+ 00524924 ["CALL", null, ["callee:00c591e0:8"]]
- 00524914 bytes 8fd11c94
+ 00524924 bytes 2fd21c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-872f7a8a9fcddb4645a718b213e5bada"></a>

### [`00524970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524970.md) → [`00524980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524980.md) _ZNK5Botan16X509_Certificate16matches_dns_nameERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5af60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5af60.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a9c0.md) [`00c5af50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5af50.md)
- 新版 呼出元 1件 [`00c5b1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b1f0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ac50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac50.md) [`00c5b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b1e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005249d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524970.md#insn-005249d0) · [`005249e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524970.md#insn-005249e0) · [`00524a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524970.md#insn-00524a14)
- 新版 [`005249e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524980.md#insn-005249e0) · [`005249f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524980.md#insn-005249f0) · [`00524a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524980.md#insn-00524a24)

~~~diff
- 005249d0 ["INT_ADD", "register:40f0:8", ["const:5249d0:8", "const:4:8"]]
- 005249d0 ["CALL", null, ["callee:00c5b1e0:8"]]
+ 005249e0 ["INT_ADD", "register:40f0:8", ["const:5249e0:8", "const:4:8"]]
+ 005249e0 ["CALL", null, ["callee:00c5b1e0:8"]]
- 005249d0 bytes 60d91c94
+ 005249e0 bytes 00da1c94
- 005249e0 ["INT_ADD", "register:40f0:8", ["const:5249e0:8", "const:4:8"]]
- 005249e0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005249f0 ["INT_ADD", "register:40f0:8", ["const:5249f0:8", "const:4:8"]]
+ 005249f0 ["CALL", null, ["callee:00c591e0:8"]]
- 005249e0 bytes 5cd11c94
+ 005249f0 bytes fcd11c94
- 00524a14 ["INT_ADD", "register:40f0:8", ["const:524a14:8", "const:4:8"]]
- 00524a14 ["CALL", null, ["callee:00c5b1e0:8"]]
+ 00524a24 ["INT_ADD", "register:40f0:8", ["const:524a24:8", "const:4:8"]]
+ 00524a24 ["CALL", null, ["callee:00c5b1e0:8"]]
- 00524a14 bytes 4fd91c94
+ 00524a24 bytes efd91c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-05a486b9ea18a571ae78fee2ce9b7a6a"></a>

### [`00524bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524bd0.md) → [`00524be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524be0.md) _ZNK5Botan16X509_CertificateltERKS0_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00524c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524bd0.md#insn-00524c0c)
- 新版 [`00524c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524be0.md#insn-00524c1c)

~~~diff
- 00524c0c ["INT_ADD", "register:40f0:8", ["const:524c0c:8", "const:4:8"]]
- 00524c0c ["CALL", null, ["callee:00c59380:8"]]
+ 00524c1c ["INT_ADD", "register:40f0:8", ["const:524c1c:8", "const:4:8"]]
+ 00524c1c ["CALL", null, ["callee:00c59380:8"]]
- 00524c0c bytes 39d11c94
+ 00524c1c bytes d9d11c94
~~~


<a id="compare-6d36190b8c41880a5a4a41beb8d04c97"></a>

### [`00524cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524cc4.md) → [`00524cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524cd4.md) _ZN5BotanneERKNS_16X509_CertificateES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c59740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59740.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c599d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00524cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524cc4.md#insn-00524cf0) · [`00524d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524cc4.md#insn-00524d00) · [`00524d20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00524/00524cc4.md#insn-00524d20)
- 新版 [`00524d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524cd4.md#insn-00524d00) · [`00524d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524cd4.md#insn-00524d10) · [`00524d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524cd4.md#insn-00524d30)

~~~diff
- 00524cf0 ["INT_ADD", "register:40f0:8", ["const:524cf0:8", "const:4:8"]]
- 00524cf0 ["CALL", null, ["callee:00c59380:8"]]
+ 00524d00 ["INT_ADD", "register:40f0:8", ["const:524d00:8", "const:4:8"]]
+ 00524d00 ["CALL", null, ["callee:00c59380:8"]]
- 00524cf0 bytes 00d11c94
+ 00524d00 bytes a0d11c94
- 00524d00 ["INT_ADD", "register:40f0:8", ["const:524d00:8", "const:4:8"]]
- 00524d00 ["CALL", null, ["callee:00c599d0:8"]]
+ 00524d10 ["INT_ADD", "register:40f0:8", ["const:524d10:8", "const:4:8"]]
+ 00524d10 ["CALL", null, ["callee:00c599d0:8"]]
- 00524d00 bytes 90d21c94
+ 00524d10 bytes 30d31c94
- 00524d20 ["INT_ADD", "register:40f0:8", ["const:524d20:8", "const:4:8"]]
- 00524d20 ["CALL", null, ["callee:00c59380:8"]]
+ 00524d30 ["INT_ADD", "register:40f0:8", ["const:524d30:8", "const:4:8"]]
+ 00524d30 ["CALL", null, ["callee:00c59380:8"]]
- 00524d20 bytes f4d01c94
+ 00524d30 bytes 94d11c94
~~~


<a id="compare-ce62644ae5f9df88c010718d510c833e"></a>

### [`00526570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00526/00526570.md) → [`00526580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526580.md) _ZN5Botan17X509_Cert_Options10not_beforeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5af70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5af70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b200.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00526598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00526/00526570.md#insn-00526598) · [`005265d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00526/00526570.md#insn-005265d0)
- 新版 [`005265a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526580.md#insn-005265a8) · [`005265e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526580.md#insn-005265e0)

~~~diff
- 00526598 ["INT_ADD", "register:40f0:8", ["const:526598:8", "const:4:8"]]
- 00526598 ["CALL", null, ["callee:00c5b200:8"]]
+ 005265a8 ["INT_ADD", "register:40f0:8", ["const:5265a8:8", "const:4:8"]]
+ 005265a8 ["CALL", null, ["callee:00c5b200:8"]]
- 00526598 bytes 76d21c94
+ 005265a8 bytes 16d31c94
- 005265d0 ["INT_ADD", "register:40f0:8", ["const:5265d0:8", "const:4:8"]]
- 005265d0 ["CALL", null, ["callee:00c59210:8"]]
+ 005265e0 ["INT_ADD", "register:40f0:8", ["const:5265e0:8", "const:4:8"]]
+ 005265e0 ["CALL", null, ["callee:00c59210:8"]]
- 005265d0 bytes 6cca1c94
+ 005265e0 bytes 0ccb1c94
~~~


<a id="compare-15d88a172e2935c0fbeeb0a216bcd150"></a>

### [`005265d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00526/005265d4.md) → [`005265e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/005265e4.md) _ZN5Botan17X509_Cert_Options9not_afterERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5af70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5af70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b200.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005265fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00526/005265d4.md#insn-005265fc) · [`00526634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00526/005265d4.md#insn-00526634)
- 新版 [`0052660c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/005265e4.md#insn-0052660c) · [`00526644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/005265e4.md#insn-00526644)

~~~diff
- 005265fc ["INT_ADD", "register:40f0:8", ["const:5265fc:8", "const:4:8"]]
- 005265fc ["CALL", null, ["callee:00c5b200:8"]]
+ 0052660c ["INT_ADD", "register:40f0:8", ["const:52660c:8", "const:4:8"]]
+ 0052660c ["CALL", null, ["callee:00c5b200:8"]]
- 005265fc bytes 5dd21c94
+ 0052660c bytes fdd21c94
- 00526634 ["INT_ADD", "register:40f0:8", ["const:526634:8", "const:4:8"]]
- 00526634 ["CALL", null, ["callee:00c59210:8"]]
+ 00526644 ["INT_ADD", "register:40f0:8", ["const:526644:8", "const:4:8"]]
+ 00526644 ["CALL", null, ["callee:00c59210:8"]]
- 00526634 bytes 53ca1c94
+ 00526644 bytes f3ca1c94
~~~


<a id="compare-163a720248bccd063974ccb552f4ce9d"></a>

### [`0052811c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00528/0052811c.md) → [`0052812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/0052812c.md) FUN_0052812c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00526d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00526/00526d30.md) [`00528188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00528/00528188.md) [`0052c6b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c6b4.md) [`0052d150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d150.md) · 呼出先 2件 [`0053fb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053f/0053fb70.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`00526d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526d40.md) [`00528198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528198.md) [`0052c6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md) [`0052d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md) · 呼出先 2件 [`0053fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00528154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00528/0052811c.md#insn-00528154)
- 新版 [`00528164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/0052812c.md#insn-00528164)

~~~diff
- 00528154 ["INT_ADD", "register:40f0:8", ["const:528154:8", "const:4:8"]]
- 00528154 ["CALL", null, ["callee:0053fb80:8"]]
+ 00528164 ["INT_ADD", "register:40f0:8", ["const:528164:8", "const:4:8"]]
+ 00528164 ["CALL", null, ["callee:0053fb80:8"]]
- 00528154 bytes 875e0094
+ 00528164 bytes 875e0094
~~~


<a id="compare-d478fe2ad0f804dc57590d7b8521f41a"></a>

### [`0052a018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052a/0052a018.md) → [`0052a028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a028.md) FUN_0052a028

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052a064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052a/0052a018.md#insn-0052a064) · [`0052a078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052a/0052a018.md#insn-0052a078) · [`0052a080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052a/0052a018.md#insn-0052a080)
- 新版 [`0052a074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a028.md#insn-0052a074) · [`0052a088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a028.md#insn-0052a088) · [`0052a090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a028.md#insn-0052a090)

~~~diff
- 0052a064 ["INT_ADD", "register:40f0:8", ["const:52a064:8", "const:4:8"]]
- 0052a064 ["CALL", null, ["callee:00c55020:8"]]
+ 0052a074 ["INT_ADD", "register:40f0:8", ["const:52a074:8", "const:4:8"]]
+ 0052a074 ["CALL", null, ["callee:00c55020:8"]]
- 0052a064 bytes 4bab1c94
+ 0052a074 bytes ebab1c94
- 0052a078 ["COPY", "register:0:8", ["register:4040:8"]]
- 0052a078 ["INT_ADD", "register:40f0:8", ["const:52a078:8", "const:4:8"]]
- 0052a078 ["CALLIND", null, ["register:0:8"]]
+ 0052a088 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0052a088 ["INT_ADD", "register:40f0:8", ["const:52a088:8", "const:4:8"]]
+ 0052a088 ["CALLIND", null, ["register:0:8"]]
- 0052a078 bytes 00013fd6
+ 0052a088 bytes 00013fd6
- 0052a080 ["INT_ADD", "register:40f0:8", ["const:52a080:8", "const:4:8"]]
- 0052a080 ["CALL", null, ["callee:00c591b0:8"]]
+ 0052a090 ["INT_ADD", "register:40f0:8", ["const:52a090:8", "const:4:8"]]
+ 0052a090 ["CALL", null, ["callee:00c591b0:8"]]
- 0052a080 bytes a8bb1c94
+ 0052a090 bytes 48bc1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-865b73e451507b3f45cedf87232c474c"></a>

### [`0052b3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052b/0052b3a0.md) → [`0052b3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b3b0.md) FUN_0052b3b0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052b3bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052b/0052b3a0.md#insn-0052b3bc) · [`0052b3dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052b/0052b3a0.md#insn-0052b3dc)
- 新版 [`0052b3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b3b0.md#insn-0052b3cc) · [`0052b3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b3b0.md#insn-0052b3ec)

~~~diff
- 0052b3bc ["INT_ADD", "register:40f0:8", ["const:52b3bc:8", "const:4:8"]]
- 0052b3bc ["CALL", null, ["callee:00c55020:8"]]
+ 0052b3cc ["INT_ADD", "register:40f0:8", ["const:52b3cc:8", "const:4:8"]]
+ 0052b3cc ["CALL", null, ["callee:00c55020:8"]]
- 0052b3bc bytes 75a61c94
+ 0052b3cc bytes 15a71c94
- 0052b3dc ["COPY", "register:0:8", ["register:4040:8"]]
- 0052b3dc ["INT_ADD", "register:40f0:8", ["const:52b3dc:8", "const:4:8"]]
- 0052b3dc ["CALLIND", null, ["register:0:8"]]
+ 0052b3ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 0052b3ec ["INT_ADD", "register:40f0:8", ["const:52b3ec:8", "const:4:8"]]
+ 0052b3ec ["CALLIND", null, ["register:0:8"]]
- 0052b3dc bytes 00013fd6
+ 0052b3ec bytes 00013fd6
~~~


<a id="compare-a679b7d3dad0d7aab0a2c0341d1901c2"></a>

### [`0052b3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052b/0052b3f0.md) → [`0052b400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b400.md) FUN_0052b400

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052b43c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052b/0052b3f0.md#insn-0052b43c) · [`0052b450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052b/0052b3f0.md#insn-0052b450) · [`0052b458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052b/0052b3f0.md#insn-0052b458)
- 新版 [`0052b44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b400.md#insn-0052b44c) · [`0052b460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b400.md#insn-0052b460) · [`0052b468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b400.md#insn-0052b468)

~~~diff
- 0052b43c ["INT_ADD", "register:40f0:8", ["const:52b43c:8", "const:4:8"]]
- 0052b43c ["CALL", null, ["callee:00c55020:8"]]
+ 0052b44c ["INT_ADD", "register:40f0:8", ["const:52b44c:8", "const:4:8"]]
+ 0052b44c ["CALL", null, ["callee:00c55020:8"]]
- 0052b43c bytes 55a61c94
+ 0052b44c bytes f5a61c94
- 0052b450 ["COPY", "register:0:8", ["register:4040:8"]]
- 0052b450 ["INT_ADD", "register:40f0:8", ["const:52b450:8", "const:4:8"]]
- 0052b450 ["CALLIND", null, ["register:0:8"]]
+ 0052b460 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0052b460 ["INT_ADD", "register:40f0:8", ["const:52b460:8", "const:4:8"]]
+ 0052b460 ["CALLIND", null, ["register:0:8"]]
- 0052b450 bytes 00013fd6
+ 0052b460 bytes 00013fd6
- 0052b458 ["INT_ADD", "register:40f0:8", ["const:52b458:8", "const:4:8"]]
- 0052b458 ["CALL", null, ["callee:00c591b0:8"]]
+ 0052b468 ["INT_ADD", "register:40f0:8", ["const:52b468:8", "const:4:8"]]
+ 0052b468 ["CALL", null, ["callee:00c591b0:8"]]
- 0052b458 bytes b2b61c94
+ 0052b468 bytes 52b71c94
~~~


<a id="compare-d0995a1159022626a690e6ae07aec64b"></a>

### [`0052c5a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c5a4.md) → [`0052c5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md) FUN_0052c5b4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0052ba98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052b/0052ba98.md) [`0052c828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c828.md) [`0054f064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054f/0054f064.md) · 呼出先 4件 [`0053fb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053f/0053fb70.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`0052baa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md) [`0052c838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c838.md) [`0054f074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f074.md) · 呼出先 4件 [`0053fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052c5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c5a4.md#insn-0052c5f0) · [`0052c604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c5a4.md#insn-0052c604) · [`0052c60c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c5a4.md#insn-0052c60c)
- 新版 [`0052c600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md#insn-0052c600) · [`0052c614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md#insn-0052c614) · [`0052c61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md#insn-0052c61c)

~~~diff
- 0052c5f0 ["INT_ADD", "register:40f0:8", ["const:52c5f0:8", "const:4:8"]]
- 0052c5f0 ["CALL", null, ["callee:00c55020:8"]]
+ 0052c600 ["INT_ADD", "register:40f0:8", ["const:52c600:8", "const:4:8"]]
+ 0052c600 ["CALL", null, ["callee:00c55020:8"]]
- 0052c5f0 bytes e8a11c94
+ 0052c600 bytes 88a21c94
- 0052c604 ["COPY", "register:0:8", ["register:4040:8"]]
- 0052c604 ["INT_ADD", "register:40f0:8", ["const:52c604:8", "const:4:8"]]
- 0052c604 ["CALLIND", null, ["register:0:8"]]
+ 0052c614 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0052c614 ["INT_ADD", "register:40f0:8", ["const:52c614:8", "const:4:8"]]
+ 0052c614 ["CALLIND", null, ["register:0:8"]]
- 0052c604 bytes 00013fd6
+ 0052c614 bytes 00013fd6
- 0052c60c ["INT_ADD", "register:40f0:8", ["const:52c60c:8", "const:4:8"]]
- 0052c60c ["CALL", null, ["callee:00c591b0:8"]]
+ 0052c61c ["INT_ADD", "register:40f0:8", ["const:52c61c:8", "const:4:8"]]
+ 0052c61c ["CALL", null, ["callee:00c591b0:8"]]
- 0052c60c bytes 45b21c94
+ 0052c61c bytes e5b21c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2af7ce0b6de6aff14a513394c63d163a"></a>

### [`0052c6b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c6b4.md) → [`0052c6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md) FUN_0052c6c4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0052ba98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052b/0052ba98.md) · 呼出先 7件 [`0052811c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00528/0052811c.md) [`005488e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/005488e4.md) [`0054eeec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054e/0054eeec.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md)
- 新版 呼出元 1件 [`0052baa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md) · 呼出先 7件 [`0052812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/0052812c.md) [`005488f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005488f4.md) [`0054eefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eefc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052c708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c6b4.md#insn-0052c708) · [`0052c72c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c6b4.md#insn-0052c72c) · [`0052c758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c6b4.md#insn-0052c758)
- 新版 [`0052c718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md#insn-0052c718) · [`0052c73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md#insn-0052c73c) · [`0052c768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md#insn-0052c768)

~~~diff
- 0052c708 ["INT_ADD", "register:40f0:8", ["const:52c708:8", "const:4:8"]]
- 0052c708 ["CALL", null, ["callee:0054eefc:8"]]
+ 0052c718 ["INT_ADD", "register:40f0:8", ["const:52c718:8", "const:4:8"]]
+ 0052c718 ["CALL", null, ["callee:0054eefc:8"]]
- 0052c708 bytes f9890094
+ 0052c718 bytes f9890094
- 0052c72c ["INT_ADD", "register:40f0:8", ["const:52c72c:8", "const:4:8"]]
- 0052c72c ["CALL", null, ["callee:0054eefc:8"]]
+ 0052c73c ["INT_ADD", "register:40f0:8", ["const:52c73c:8", "const:4:8"]]
+ 0052c73c ["CALL", null, ["callee:0054eefc:8"]]
- 0052c72c bytes f0890094
+ 0052c73c bytes f0890094
- 0052c758 ["INT_ADD", "register:40f0:8", ["const:52c758:8", "const:4:8"]]
- 0052c758 ["CALL", null, ["callee:00c591c0:8"]]
+ 0052c768 ["INT_ADD", "register:40f0:8", ["const:52c768:8", "const:4:8"]]
+ 0052c768 ["CALL", null, ["callee:00c591c0:8"]]
- 0052c758 bytes f6b11c94
+ 0052c768 bytes 96b21c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e73fab961c7bce9f41935ca0b9aae9cb"></a>

### [`0052c828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c828.md) → [`0052c838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c838.md) FUN_0052c838

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0052c5a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c5a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0052c5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052c85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c828.md#insn-0052c85c)
- 新版 [`0052c86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c838.md#insn-0052c86c)

~~~diff
- 0052c85c ["INT_ADD", "register:40f0:8", ["const:52c85c:8", "const:4:8"]]
- 0052c85c ["CALL", null, ["callee:0052c5b4:8"]]
+ 0052c86c ["INT_ADD", "register:40f0:8", ["const:52c86c:8", "const:4:8"]]
+ 0052c86c ["CALL", null, ["callee:0052c5b4:8"]]
- 0052c85c bytes 52ffff97
+ 0052c86c bytes 52ffff97
~~~


<a id="compare-f211c7760e9f16962a18018bf7c8dde6"></a>

### [`0052c890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c890.md) → [`0052c8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c8a0.md) FUN_0052c8a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052c8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c890.md#insn-0052c8d4) · [`0052c91c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c890.md#insn-0052c91c) · [`0052c930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c890.md#insn-0052c930)
- 新版 [`0052c8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c8a0.md#insn-0052c8e4) · [`0052c92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c8a0.md#insn-0052c92c) · [`0052c940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c8a0.md#insn-0052c940)

~~~diff
- 0052c8d4 ["INT_ADD", "register:40f0:8", ["const:52c8d4:8", "const:4:8"]]
- 0052c8d4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0052c8e4 ["INT_ADD", "register:40f0:8", ["const:52c8e4:8", "const:4:8"]]
+ 0052c8e4 ["CALL", null, ["callee:00c591e0:8"]]
- 0052c8d4 bytes 9fb11c94
+ 0052c8e4 bytes 3fb21c94
- 0052c91c ["INT_ADD", "register:40f0:8", ["const:52c91c:8", "const:4:8"]]
- 0052c91c ["CALL", null, ["callee:00c55020:8"]]
+ 0052c92c ["INT_ADD", "register:40f0:8", ["const:52c92c:8", "const:4:8"]]
+ 0052c92c ["CALL", null, ["callee:00c55020:8"]]
- 0052c91c bytes 1da11c94
+ 0052c92c bytes bda11c94
- 0052c930 ["COPY", "register:0:8", ["register:4040:8"]]
- 0052c930 ["INT_ADD", "register:40f0:8", ["const:52c930:8", "const:4:8"]]
- 0052c930 ["CALLIND", null, ["register:0:8"]]
+ 0052c940 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0052c940 ["INT_ADD", "register:40f0:8", ["const:52c940:8", "const:4:8"]]
+ 0052c940 ["CALLIND", null, ["register:0:8"]]
- 0052c930 bytes 00013fd6
+ 0052c940 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6bed52a2fea143c84ed5e4ff4dc0e2c"></a>

### [`0052c978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c978.md) → [`0052c988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c988.md) _ZN5Botan18x509_path_validateERKNS_16X509_CertificateERKNS_28Path_Validation_RestrictionsERKNSt6__ndk16vectorIPNS_17Certificate_StoreENS6_9a

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0054f270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054f/0054f270.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5afe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5afe0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0054f280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f280.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052c9d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c978.md#insn-0052c9d4) · [`0052ca00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c978.md#insn-0052ca00) · [`0052ca30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052c978.md#insn-0052ca30)
- 新版 [`0052c9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c988.md#insn-0052c9e4) · [`0052ca10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c988.md#insn-0052ca10) · [`0052ca40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c988.md#insn-0052ca40)

~~~diff
- 0052c9d4 ["INT_ADD", "register:40f0:8", ["const:52c9d4:8", "const:4:8"]]
- 0052c9d4 ["CALL", null, ["callee:0054f280:8"]]
+ 0052c9e4 ["INT_ADD", "register:40f0:8", ["const:52c9e4:8", "const:4:8"]]
+ 0052c9e4 ["CALL", null, ["callee:0054f280:8"]]
- 0052c9d4 bytes 278a0094
+ 0052c9e4 bytes 278a0094
- 0052ca00 ["INT_ADD", "register:40f0:8", ["const:52ca00:8", "const:4:8"]]
- 0052ca00 ["CALL", null, ["callee:00c5b270:8"]]
+ 0052ca10 ["INT_ADD", "register:40f0:8", ["const:52ca10:8", "const:4:8"]]
+ 0052ca10 ["CALL", null, ["callee:00c5b270:8"]]
- 0052ca00 bytes 78b91c94
+ 0052ca10 bytes 18ba1c94
- 0052ca30 ["COPY", "register:0:8", ["register:4040:8"]]
- 0052ca30 ["INT_ADD", "register:40f0:8", ["const:52ca30:8", "const:4:8"]]
- 0052ca30 ["CALLIND", null, ["register:0:8"]]
+ 0052ca40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0052ca40 ["INT_ADD", "register:40f0:8", ["const:52ca40:8", "const:4:8"]]
+ 0052ca40 ["CALLIND", null, ["register:0:8"]]
- 0052ca30 bytes 00013fd6
+ 0052ca40 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77657f2b85113d5fa43ab6669ade3b48"></a>

### [`0052caa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052caa4.md) → [`0052cab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cab4.md) _ZN5Botan18x509_path_validateERKNSt6__ndk16vectorINS_16X509_CertificateENS0_9allocatorIS2_EEEERKNS_28Path_Validation_RestrictionsERKNS_17Cer

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5afe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5afe0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052caf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052caa4.md#insn-0052caf8) · [`0052cb34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052caa4.md#insn-0052cb34) · [`0052cb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052caa4.md#insn-0052cb90)
- 新版 [`0052cb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cab4.md#insn-0052cb08) · [`0052cb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cab4.md#insn-0052cb44) · [`0052cba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cab4.md#insn-0052cba0)

~~~diff
- 0052caf8 ["INT_ADD", "register:40f0:8", ["const:52caf8:8", "const:4:8"]]
- 0052caf8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0052cb08 ["INT_ADD", "register:40f0:8", ["const:52cb08:8", "const:4:8"]]
+ 0052cb08 ["CALL", null, ["callee:00c591c0:8"]]
- 0052caf8 bytes 0eb11c94
+ 0052cb08 bytes aeb11c94
- 0052cb34 ["INT_ADD", "register:40f0:8", ["const:52cb34:8", "const:4:8"]]
- 0052cb34 ["CALL", null, ["callee:00c5b270:8"]]
+ 0052cb44 ["INT_ADD", "register:40f0:8", ["const:52cb44:8", "const:4:8"]]
+ 0052cb44 ["CALL", null, ["callee:00c5b270:8"]]
- 0052cb34 bytes 2bb91c94
+ 0052cb44 bytes cbb91c94
- 0052cb90 ["INT_ADD", "register:40f0:8", ["const:52cb90:8", "const:4:8"]]
- 0052cb90 ["CALL", null, ["callee:00c59210:8"]]
+ 0052cba0 ["INT_ADD", "register:40f0:8", ["const:52cba0:8", "const:4:8"]]
+ 0052cba0 ["CALL", null, ["callee:00c59210:8"]]
- 0052cb90 bytes fcb01c94
+ 0052cba0 bytes 9cb11c94
~~~


<a id="compare-2aba3334e35847469749b266f85138b2"></a>

### [`0052cb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052cb94.md) → [`0052cba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cba4.md) _ZN5Botan18x509_path_validateERKNS_16X509_CertificateERKNS_28Path_Validation_RestrictionsERKNS_17Certificate_StoreERKNSt6__ndk112basic_strin

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0054f270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054f/0054f270.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5afe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5afe0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0054f280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f280.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052cbf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052cb94.md#insn-0052cbf0) · [`0052cbfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052cb94.md#insn-0052cbfc) · [`0052cc38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052cb94.md#insn-0052cc38)
- 新版 [`0052cc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cba4.md#insn-0052cc00) · [`0052cc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cba4.md#insn-0052cc0c) · [`0052cc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cba4.md#insn-0052cc48)

~~~diff
- 0052cbf0 ["INT_ADD", "register:40f0:8", ["const:52cbf0:8", "const:4:8"]]
- 0052cbf0 ["CALL", null, ["callee:0054f280:8"]]
+ 0052cc00 ["INT_ADD", "register:40f0:8", ["const:52cc00:8", "const:4:8"]]
+ 0052cc00 ["CALL", null, ["callee:0054f280:8"]]
- 0052cbf0 bytes a0890094
+ 0052cc00 bytes a0890094
- 0052cbfc ["INT_ADD", "register:40f0:8", ["const:52cbfc:8", "const:4:8"]]
- 0052cbfc ["CALL", null, ["callee:00c591c0:8"]]
+ 0052cc0c ["INT_ADD", "register:40f0:8", ["const:52cc0c:8", "const:4:8"]]
+ 0052cc0c ["CALL", null, ["callee:00c591c0:8"]]
- 0052cbfc bytes cdb01c94
+ 0052cc0c bytes 6db11c94
- 0052cc38 ["INT_ADD", "register:40f0:8", ["const:52cc38:8", "const:4:8"]]
- 0052cc38 ["CALL", null, ["callee:00c5b270:8"]]
+ 0052cc48 ["INT_ADD", "register:40f0:8", ["const:52cc48:8", "const:4:8"]]
+ 0052cc48 ["CALL", null, ["callee:00c5b270:8"]]
- 0052cc38 bytes eab81c94
+ 0052cc48 bytes 8ab91c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bcb84086882d1676130cff11c350e953"></a>

### [`0052ccf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052ccf8.md) → [`0052cd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cd08.md) _ZN5Botan28Path_Validation_RestrictionsC1Ebmb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0054a974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054a/0054a974.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052cd74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052ccf8.md#insn-0052cd74) · [`0052cd8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052ccf8.md#insn-0052cd8c) · [`0052cdc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052c/0052ccf8.md#insn-0052cdc0)
- 新版 [`0052cd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cd08.md#insn-0052cd84) · [`0052cd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cd08.md#insn-0052cd9c) · [`0052cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cd08.md#insn-0052cdd0)

~~~diff
- 0052cd74 ["INT_ADD", "register:40f0:8", ["const:52cd74:8", "const:4:8"]]
- 0052cd74 ["CALL", null, ["callee:0054a984:8"]]
+ 0052cd84 ["INT_ADD", "register:40f0:8", ["const:52cd84:8", "const:4:8"]]
+ 0052cd84 ["CALL", null, ["callee:0054a984:8"]]
- 0052cd74 bytes 00770094
+ 0052cd84 bytes 00770094
- 0052cd8c ["INT_ADD", "register:40f0:8", ["const:52cd8c:8", "const:4:8"]]
- 0052cd8c ["CALL", null, ["callee:00c591e0:8"]]
+ 0052cd9c ["INT_ADD", "register:40f0:8", ["const:52cd9c:8", "const:4:8"]]
+ 0052cd9c ["CALL", null, ["callee:00c591e0:8"]]
- 0052cd8c bytes 71b01c94
+ 0052cd9c bytes 11b11c94
- 0052cdc0 ["INT_ADD", "register:40f0:8", ["const:52cdc0:8", "const:4:8"]]
- 0052cdc0 ["CALL", null, ["callee:0054a984:8"]]
+ 0052cdd0 ["INT_ADD", "register:40f0:8", ["const:52cdd0:8", "const:4:8"]]
+ 0052cdd0 ["CALL", null, ["callee:0054a984:8"]]
- 0052cdc0 bytes ed760094
+ 0052cdd0 bytes ed760094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-422aafdc1801af505d8a3d84de6c9016"></a>

### [`0052d150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d150.md) → [`0052d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md) _ZN5Botan22Path_Validation_ResultC1ENSt6__ndk16vectorINS1_3setINS_23Certificate_Status_CodeENS1_4lessIS4_EENS1_9allocatorIS4_EEEENS7_IS9_EEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aff0.md) · 呼出先 13件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00502118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502118.md) [`0052811c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00528/0052811c.md) [`0053f690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053f/0053f690.md) [`0053f8a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053f/0053f8a4.md)
- 新版 呼出元 1件 [`00c5b280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b280.md) · 呼出先 13件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00502128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502128.md) [`0052812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/0052812c.md) [`0053f6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f6a0.md) [`0053f8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f8b4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052d1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d150.md#insn-0052d1b0) · [`0052d1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d150.md#insn-0052d1e0) · [`0052d1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d150.md#insn-0052d1f0)
- 新版 [`0052d1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md#insn-0052d1c0) · [`0052d1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md#insn-0052d1f0) · [`0052d200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md#insn-0052d200)

~~~diff
- 0052d1b0 ["INT_ADD", "register:40f0:8", ["const:52d1b0:8", "const:4:8"]]
- 0052d1b0 ["CALL", null, ["callee:0054eefc:8"]]
+ 0052d1c0 ["INT_ADD", "register:40f0:8", ["const:52d1c0:8", "const:4:8"]]
+ 0052d1c0 ["CALL", null, ["callee:0054eefc:8"]]
- 0052d1b0 bytes 4f870094
+ 0052d1c0 bytes 4f870094
- 0052d1e0 ["INT_ADD", "register:40f0:8", ["const:52d1e0:8", "const:4:8"]]
- 0052d1e0 ["CALL", null, ["callee:0053f6a0:8"]]
+ 0052d1f0 ["INT_ADD", "register:40f0:8", ["const:52d1f0:8", "const:4:8"]]
+ 0052d1f0 ["CALL", null, ["callee:0053f6a0:8"]]
- 0052d1e0 bytes 2c490094
+ 0052d1f0 bytes 2c490094
- 0052d1f0 ["INT_ADD", "register:40f0:8", ["const:52d1f0:8", "const:4:8"]]
- 0052d1f0 ["CALL", null, ["callee:0053fb80:8"]]
+ 0052d200 ["INT_ADD", "register:40f0:8", ["const:52d200:8", "const:4:8"]]
+ 0052d200 ["CALL", null, ["callee:0053fb80:8"]]
- 0052d1f0 bytes 604a0094
+ 0052d200 bytes 604a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

