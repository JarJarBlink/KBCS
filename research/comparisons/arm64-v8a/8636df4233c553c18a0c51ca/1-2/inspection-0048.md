# v16.0.3 → v16.0.4 · 要調査の変更候補 (48)

[一覧の目次](README.md)

<a id="compare-d407d7f621cd27cd659985db3b101092"></a>

### [`00c52f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52f58.md) → [`00c531dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c531dc.md) __cxa_begin_catch

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c590b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590b0.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5fe30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe30.md)
- 新版 呼出元 1件 [`00c59340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59340.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c600c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52f58.md#insn-00c52f6c) · [`00c52fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52f58.md#insn-00c52fec)
- 新版 [`00c531f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c531dc.md#insn-00c531f0) · [`00c53270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c531dc.md#insn-00c53270)

~~~diff
- 00c52f6c ["INT_ADD", "register:40f0:8", ["const:c52f6c:8", "const:4:8"]]
- 00c52f6c ["CALL", null, ["callee:00c600c0:8"]]
+ 00c531f0 ["INT_ADD", "register:40f0:8", ["const:c531f0:8", "const:4:8"]]
+ 00c531f0 ["CALL", null, ["callee:00c600c0:8"]]
- 00c52f6c bytes b1330094
+ 00c531f0 bytes b4330094
- 00c52fec ["INT_ADD", "register:40f0:8", ["const:c52fec:8", "const:4:8"]]
- 00c52fec ["CALL", null, ["callee:00c59350:8"]]
+ 00c53270 ["INT_ADD", "register:40f0:8", ["const:c53270:8", "const:4:8"]]
+ 00c53270 ["CALL", null, ["callee:00c59350:8"]]
- 00c52fec bytes 35180094
+ 00c53270 bytes 38180094
~~~


<a id="compare-8e15c00a3712711031866a605c617186"></a>

### [`00c530f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c530f0.md) → [`00c53374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53374.md) __cxa_allocate_dependent_exception

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c536d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c536d4.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c53958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53958.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c530f0.md#insn-00c53100) · [`00c53128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c530f0.md#insn-00c53128)
- 新版 [`00c53384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53374.md#insn-00c53384) · [`00c533ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53374.md#insn-00c533ac)

~~~diff
- 00c53100 ["INT_ADD", "register:40f0:8", ["const:c53100:8", "const:4:8"]]
- 00c53100 ["CALL", null, ["callee:00c53958:8"]]
+ 00c53384 ["INT_ADD", "register:40f0:8", ["const:c53384:8", "const:4:8"]]
+ 00c53384 ["CALL", null, ["callee:00c53958:8"]]
- 00c53100 bytes 75010094
+ 00c53384 bytes 75010094
- 00c53128 ["INT_ADD", "register:40f0:8", ["const:c53128:8", "const:4:8"]]
- 00c53128 ["CALL", null, ["callee:00c59350:8"]]
+ 00c533ac ["INT_ADD", "register:40f0:8", ["const:c533ac:8", "const:4:8"]]
+ 00c533ac ["CALL", null, ["callee:00c59350:8"]]
- 00c53128 bytes e6170094
+ 00c533ac bytes e9170094
~~~


<a id="compare-dbc98321d6af17d05d38d9a2f092189b"></a>

### [`00c53134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53134.md) → [`00c533b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c533b8.md) __cxa_throw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) · 呼出先 4件 [`00c53190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53190.md) [`00c54dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54dc0.md) [`00c593d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593d0.md) [`00c5fe30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe30.md)
- 新版 呼出元 1件 [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) · 呼出先 4件 [`00c53414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53414.md) [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) [`00c59660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59660.md) [`00c600c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53134.md#insn-00c53154) · [`00c53170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53134.md#insn-00c53170) · [`00c53184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53134.md#insn-00c53184)
- 新版 [`00c533d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c533b8.md#insn-00c533d8) · [`00c533f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c533b8.md#insn-00c533f4) · [`00c53408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c533b8.md#insn-00c53408)

~~~diff
- 00c53154 ["INT_ADD", "register:40f0:8", ["const:c53154:8", "const:4:8"]]
- 00c53154 ["CALL", null, ["callee:00c600c0:8"]]
+ 00c533d8 ["INT_ADD", "register:40f0:8", ["const:c533d8:8", "const:4:8"]]
+ 00c533d8 ["CALL", null, ["callee:00c600c0:8"]]
- 00c53154 bytes 37330094
+ 00c533d8 bytes 3a330094
- 00c53170 ["INT_ADD", "register:40f0:8", ["const:c53170:8", "const:4:8"]]
- 00c53170 ["CALL", null, ["callee:00c59660:8"]]
+ 00c533f4 ["INT_ADD", "register:40f0:8", ["const:c533f4:8", "const:4:8"]]
+ 00c533f4 ["CALL", null, ["callee:00c59660:8"]]
- 00c53170 bytes 98180094
+ 00c533f4 bytes 9b180094
- 00c53184 ["INT_ADD", "register:40f0:8", ["const:c53184:8", "const:4:8"]]
- 00c53184 ["CALL", null, ["callee:00c55050:8"]]
+ 00c53408 ["INT_ADD", "register:40f0:8", ["const:c53408:8", "const:4:8"]]
+ 00c53408 ["CALL", null, ["callee:00c55050:8"]]
- 00c53184 bytes 0f070094
+ 00c53408 bytes 12070094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c34746e838314be87f78dd94145f4c8"></a>

### [`00c53190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53190.md) → [`00c53414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53414.md) FUN_00c53414

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c53134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53134.md) · 呼出先 2件 [`00c38970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38970.md) [`00c590b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590b0.md)
- 新版 呼出元 1件 [`00c533b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c533b8.md) · 呼出先 2件 [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c59340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59340.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c531a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53190.md#insn-00c531a8) · [`00c531b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53190.md#insn-00c531b0)
- 新版 [`00c5342c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53414.md#insn-00c5342c) · [`00c53434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53414.md#insn-00c53434)

~~~diff
- 00c531a8 ["INT_ADD", "register:40f0:8", ["const:c531a8:8", "const:4:8"]]
- 00c531a8 ["CALL", null, ["callee:00c59340:8"]]
+ 00c5342c ["INT_ADD", "register:40f0:8", ["const:c5342c:8", "const:4:8"]]
+ 00c5342c ["CALL", null, ["callee:00c59340:8"]]
- 00c531a8 bytes c2170094
+ 00c5342c bytes c5170094
- 00c531b0 ["INT_ADD", "register:40f0:8", ["const:c531b0:8", "const:4:8"]]
- 00c531b0 ["CALL", null, ["callee:00c38bf4:8"]]
+ 00c53434 ["INT_ADD", "register:40f0:8", ["const:c53434:8", "const:4:8"]]
+ 00c53434 ["CALL", null, ["callee:00c38bf4:8"]]
- 00c531b0 bytes f095ff97
+ 00c53434 bytes f095ff97
~~~


<a id="compare-a809d8cc7bbedd4691f719fc769a1f4b"></a>

### [`00c53308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53308.md) → [`00c5358c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5358c.md) __cxa_current_exception_type

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5fe40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe40.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c600d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53308.md#insn-00c53314)
- 新版 [`00c53598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5358c.md#insn-00c53598)

~~~diff
- 00c53314 ["INT_ADD", "register:40f0:8", ["const:c53314:8", "const:4:8"]]
- 00c53314 ["CALL", null, ["callee:00c600d0:8"]]
+ 00c53598 ["INT_ADD", "register:40f0:8", ["const:c53598:8", "const:4:8"]]
+ 00c53598 ["CALL", null, ["callee:00c600d0:8"]]
- 00c53314 bytes cb320094
+ 00c53598 bytes ce320094
~~~


<a id="compare-581e284486371fa0814b7e681991626f"></a>

### [`00c53358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53358.md) → [`00c535dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c535dc.md) __cxa_rethrow

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c595a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c595a0.md) · 呼出先 5件 [`00440f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md) [`00c38970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38970.md) [`00c54dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54dc0.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5fe30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe30.md)
- 新版 呼出元 1件 [`00c59830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59830.md) · 呼出先 5件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c600c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5336c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53358.md#insn-00c5336c) · [`00c53378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53358.md#insn-00c53378) · [`00c533c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53358.md#insn-00c533c4)
- 新版 [`00c535f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c535dc.md#insn-00c535f0) · [`00c535fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c535dc.md#insn-00c535fc) · [`00c53648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c535dc.md#insn-00c53648)

~~~diff
- 00c5336c ["INT_ADD", "register:40f0:8", ["const:c5336c:8", "const:4:8"]]
- 00c5336c ["CALL", null, ["callee:00c600c0:8"]]
+ 00c535f0 ["INT_ADD", "register:40f0:8", ["const:c535f0:8", "const:4:8"]]
+ 00c535f0 ["CALL", null, ["callee:00c600c0:8"]]
- 00c5336c bytes b1320094
+ 00c535f0 bytes b4320094
- 00c53378 ["INT_ADD", "register:40f0:8", ["const:c53378:8", "const:4:8"]]
- 00c53378 ["CALL", null, ["callee:00c59350:8"]]
+ 00c535fc ["INT_ADD", "register:40f0:8", ["const:c535fc:8", "const:4:8"]]
+ 00c535fc ["CALL", null, ["callee:00c59350:8"]]
- 00c53378 bytes 52170094
+ 00c535fc bytes 55170094
- 00c533c4 ["INT_ADD", "register:40f0:8", ["const:c533c4:8", "const:4:8"]]
- 00c533c4 ["CALL", null, ["callee:00c55050:8"]]
+ 00c53648 ["INT_ADD", "register:40f0:8", ["const:c53648:8", "const:4:8"]]
+ 00c53648 ["CALL", null, ["callee:00c55050:8"]]
- 00c533c4 bytes 7f060094
+ 00c53648 bytes 82060094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-971525949c3739033ec1bedeba90b65c"></a>

### [`00c5343c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c5343c.md) → [`00c536c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c536c0.md) __cxa_increment_exception_refcount

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5efc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5efc0.md) · 呼出先 1件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`00c5f250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f250.md) · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c5343c.md#insn-00c53458)
- 新版 [`00c536dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c536c0.md#insn-00c536dc)

~~~diff
- 00c53458 ["INT_ADD", "register:40f0:8", ["const:c53458:8", "const:4:8"]]
- 00c53458 ["CALL", null, ["callee:00c55020:8"]]
+ 00c536dc ["INT_ADD", "register:40f0:8", ["const:c536dc:8", "const:4:8"]]
+ 00c536dc ["CALL", null, ["callee:00c55020:8"]]
- 00c53458 bytes 4e060094
+ 00c536dc bytes 51060094
~~~


<a id="compare-5ddbcebf3667129b8d8fdf7d8361c102"></a>

### [`00c53468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53468.md) → [`00c536ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c536ec.md) __cxa_current_primary_exception

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5efe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5efe0.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c5fe40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe40.md)
- 新版 呼出元 1件 [`00c5f270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f270.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c600d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53468.md#insn-00c53478) · [`00c534c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53468.md#insn-00c534c4)
- 新版 [`00c536fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c536ec.md#insn-00c536fc) · [`00c53748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c536ec.md#insn-00c53748)

~~~diff
- 00c53478 ["INT_ADD", "register:40f0:8", ["const:c53478:8", "const:4:8"]]
- 00c53478 ["CALL", null, ["callee:00c600d0:8"]]
+ 00c536fc ["INT_ADD", "register:40f0:8", ["const:c536fc:8", "const:4:8"]]
+ 00c536fc ["CALL", null, ["callee:00c600d0:8"]]
- 00c53478 bytes 72320094
+ 00c536fc bytes 75320094
- 00c534c4 ["INT_ADD", "register:40f0:8", ["const:c534c4:8", "const:4:8"]]
- 00c534c4 ["CALL", null, ["callee:00c55020:8"]]
+ 00c53748 ["INT_ADD", "register:40f0:8", ["const:c53748:8", "const:4:8"]]
+ 00c53748 ["CALL", null, ["callee:00c55020:8"]]
- 00c534c4 bytes 33060094
+ 00c53748 bytes 36060094
~~~


<a id="compare-98d17b076e2f72763eaa9aeae19cba56"></a>

### [`00c5367c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c5367c.md) → [`00c53900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53900.md) __cxa_uncaught_exception

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5fe40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe40.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c600d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c5367c.md#insn-00c53688)
- 新版 [`00c5390c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53900.md#insn-00c5390c)

~~~diff
- 00c53688 ["INT_ADD", "register:40f0:8", ["const:c53688:8", "const:4:8"]]
- 00c53688 ["CALL", null, ["callee:00c600d0:8"]]
+ 00c5390c ["INT_ADD", "register:40f0:8", ["const:c5390c:8", "const:4:8"]]
+ 00c5390c ["CALL", null, ["callee:00c600d0:8"]]
- 00c53688 bytes ee310094
+ 00c5390c bytes f1310094
~~~


<a id="compare-02daaabf0ee7ab24773ba1de203004a1"></a>

### [`00c536ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c536ac.md) → [`00c53930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53930.md) __cxa_uncaught_exceptions

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5efa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5efa0.md) · 呼出先 1件 [`00c5fe40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe40.md)
- 新版 呼出元 1件 [`00c5f230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f230.md) · 呼出先 1件 [`00c600d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c536b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c536ac.md#insn-00c536b8)
- 新版 [`00c5393c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53930.md#insn-00c5393c)

~~~diff
- 00c536b8 ["INT_ADD", "register:40f0:8", ["const:c536b8:8", "const:4:8"]]
- 00c536b8 ["CALL", null, ["callee:00c600d0:8"]]
+ 00c5393c ["INT_ADD", "register:40f0:8", ["const:c5393c:8", "const:4:8"]]
+ 00c5393c ["CALL", null, ["callee:00c600d0:8"]]
- 00c536b8 bytes e2310094
+ 00c5393c bytes e5310094
~~~


<a id="compare-695138b9a6785c58b94cd1f2f6f51f12"></a>

### [`00c536d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c536d4.md) → [`00c53958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53958.md) FUN_00c53958

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00c52f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52f08.md) [`00c530f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c530f0.md) [`00c534e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c534e8.md) · 呼出先 2件 [`00c53720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53720.md) [`00c5ff70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ff70.md)
- 新版 呼出元 3件 [`00c5318c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5318c.md) [`00c53374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53374.md) [`00c5376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5376c.md) · 呼出先 2件 [`00c539a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c539a4.md) [`00c60200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60200.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c536fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c536d4.md#insn-00c536fc) · [`00c5370c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c536d4.md#insn-00c5370c)
- 新版 [`00c53980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53958.md#insn-00c53980) · [`00c53990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53958.md#insn-00c53990)

~~~diff
- 00c536fc ["INT_ADD", "register:40f0:8", ["const:c536fc:8", "const:4:8"]]
- 00c536fc ["CALL", null, ["callee:00c60200:8"]]
+ 00c53980 ["INT_ADD", "register:40f0:8", ["const:c53980:8", "const:4:8"]]
+ 00c53980 ["CALL", null, ["callee:00c60200:8"]]
- 00c536fc bytes 1d320094
+ 00c53980 bytes 20320094
- 00c5370c ["INT_ADD", "register:40f0:8", ["const:c5370c:8", "const:4:8"]]
- 00c5370c ["CALL", null, ["callee:00c539a4:8"]]
+ 00c53990 ["INT_ADD", "register:40f0:8", ["const:c53990:8", "const:4:8"]]
+ 00c53990 ["CALL", null, ["callee:00c539a4:8"]]
- 00c5370c bytes 05000094
+ 00c53990 bytes 05000094
~~~


<a id="compare-a1f78abb5b90a89638f3f73592f986ad"></a>

### [`00c539d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c539d8.md) → [`00c53c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md) __gxx_personality_v0

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`00c38970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38970.md) [`00c52ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52ed8.md) [`00c54190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54190.md) [`00c54338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54338.md) [`00c55164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55164.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c5315c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5315c.md) [`00c54414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54414.md) [`00c545bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c545bc.md) [`00c553f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c553f4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c53a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c539d8.md#insn-00c53a58) · [`00c53a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c539d8.md#insn-00c53a68) · [`00c53a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c539d8.md#insn-00c53a74)
- 新版 [`00c53cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md#insn-00c53cdc) · [`00c53cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md#insn-00c53cec) · [`00c53cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md#insn-00c53cf8)

~~~diff
- 00c53a58 ["INT_ADD", "register:40f0:8", ["const:c53a58:8", "const:4:8"]]
- 00c53a58 ["CALL", null, ["callee:00c55478:8"]]
+ 00c53cdc ["INT_ADD", "register:40f0:8", ["const:c53cdc:8", "const:4:8"]]
+ 00c53cdc ["CALL", null, ["callee:00c55478:8"]]
- 00c53a58 bytes e4050094
+ 00c53cdc bytes e7050094
- 00c53a68 ["INT_ADD", "register:40f0:8", ["const:c53a68:8", "const:4:8"]]
- 00c53a68 ["CALL", null, ["callee:00c55478:8"]]
+ 00c53cec ["INT_ADD", "register:40f0:8", ["const:c53cec:8", "const:4:8"]]
+ 00c53cec ["CALL", null, ["callee:00c55478:8"]]
- 00c53a68 bytes e0050094
+ 00c53cec bytes e3050094
- 00c53a74 ["INT_ADD", "register:40f0:8", ["const:c53a74:8", "const:4:8"]]
- 00c53a74 ["CALL", null, ["callee:00c554b0:8"]]
+ 00c53cf8 ["INT_ADD", "register:40f0:8", ["const:c53cf8:8", "const:4:8"]]
+ 00c53cf8 ["CALL", null, ["callee:00c554b0:8"]]
- 00c53a74 bytes eb050094
+ 00c53cf8 bytes ee050094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02f256d2182345a2dd5b35976d567f68"></a>

### [`00c54190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54190.md) → [`00c54414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54414.md) FUN_00c54414

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00c539d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c539d8.md) [`00c53f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53f74.md) [`00c54338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54338.md) · 呼出先 1件 [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 3件 [`00c53c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md) [`00c541f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md) [`00c545bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c545bc.md) · 呼出先 1件 [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c54330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54190.md#insn-00c54330) · [`00c54334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54190.md#insn-00c54334)
- 新版 [`00c545b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54414.md#insn-00c545b4) · [`00c545b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54414.md#insn-00c545b8)

~~~diff
- 00c54330 ["INT_ADD", "register:40f0:8", ["const:c54330:8", "const:4:8"]]
- 00c54330 ["CALL", null, ["callee:00c5c470:8"]]
+ 00c545b4 ["INT_ADD", "register:40f0:8", ["const:c545b4:8", "const:4:8"]]
+ 00c545b4 ["CALL", null, ["callee:00c5c470:8"]]
- 00c54330 bytes ac1f0094
+ 00c545b4 bytes af1f0094
- 00c54334 ["INT_ADD", "register:40f0:8", ["const:c54334:8", "const:4:8"]]
- 00c54334 ["CALL", null, ["callee:00c5c470:8"]]
+ 00c545b8 ["INT_ADD", "register:40f0:8", ["const:c545b8:8", "const:4:8"]]
+ 00c545b8 ["CALL", null, ["callee:00c5c470:8"]]
- 00c54334 bytes ab1f0094
+ 00c545b8 bytes ae1f0094
~~~


<a id="compare-9d831e48a0f2d80b24b5774ea7306484"></a>

### [`00c54338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54338.md) → [`00c545bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c545bc.md) FUN_00c545bc

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c539d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c539d8.md) [`00c53f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53f74.md) · 呼出先 4件 [`00c38970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38970.md) [`00c54190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54190.md) [`00c590b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590b0.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md)
- 新版 呼出元 2件 [`00c53c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md) [`00c541f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md) · 呼出先 4件 [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c54414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54414.md) [`00c59340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59340.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c543e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54338.md#insn-00c543e4) · [`00c543fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54338.md#insn-00c543fc) · [`00c54440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54338.md#insn-00c54440)
- 新版 [`00c54668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c545bc.md#insn-00c54668) · [`00c54680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c545bc.md#insn-00c54680) · [`00c546c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c545bc.md#insn-00c546c4)

~~~diff
- 00c543e4 ["INT_ADD", "register:40f0:8", ["const:c543e4:8", "const:4:8"]]
- 00c543e4 ["CALL", null, ["callee:00c54414:8"]]
+ 00c54668 ["INT_ADD", "register:40f0:8", ["const:c54668:8", "const:4:8"]]
+ 00c54668 ["CALL", null, ["callee:00c54414:8"]]
- 00c543e4 bytes 6bffff97
+ 00c54668 bytes 6bffff97
- 00c543fc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c543fc ["INT_ADD", "register:40f0:8", ["const:c543fc:8", "const:4:8"]]
- 00c543fc ["CALLIND", null, ["register:0:8"]]
+ 00c54680 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c54680 ["INT_ADD", "register:40f0:8", ["const:c54680:8", "const:4:8"]]
+ 00c54680 ["CALLIND", null, ["register:0:8"]]
- 00c543fc bytes 00013fd6
+ 00c54680 bytes 00013fd6
- 00c54440 ["INT_ADD", "register:40f0:8", ["const:c54440:8", "const:4:8"]]
- 00c54440 ["CALL", null, ["callee:00c59340:8"]]
+ 00c546c4 ["INT_ADD", "register:40f0:8", ["const:c546c4:8", "const:4:8"]]
+ 00c546c4 ["CALL", null, ["callee:00c59340:8"]]
- 00c54440 bytes 1c130094
+ 00c546c4 bytes 1f130094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38ac627fbf8d6cf18ff13aee65c3c65b"></a>

### [`00c54dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54dc0.md) → [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) FUN_00c55050

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00c53134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53134.md) [`00c53358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53358.md) [`00c534e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c534e8.md) · 呼出先 6件 [`00c54eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54eb8.md) [`00c55230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55230.md) [`00c552d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c552d8.md) [`00c55440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55440.md) [`00c55468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55468.md)
- 新版 呼出元 3件 [`00c533b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c533b8.md) [`00c535dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c535dc.md) [`00c5376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5376c.md) · 呼出先 6件 [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) [`00c554c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md) [`00c55568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55568.md) [`00c556d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556d0.md) [`00c556f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c54ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54dc0.md#insn-00c54ddc) · [`00c54dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54dc0.md#insn-00c54dec) · [`00c54df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54dc0.md#insn-00c54df4)
- 新版 [`00c5506c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md#insn-00c5506c) · [`00c5507c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md#insn-00c5507c) · [`00c55084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md#insn-00c55084)

~~~diff
- 00c54ddc ["INT_ADD", "register:40f0:8", ["const:c54ddc:8", "const:4:8"]]
- 00c54ddc ["CALL", null, ["callee:00c58f68:8"]]
+ 00c5506c ["INT_ADD", "register:40f0:8", ["const:c5506c:8", "const:4:8"]]
+ 00c5506c ["CALL", null, ["callee:00c58f68:8"]]
- 00c54ddc bytes bf0f0094
+ 00c5506c bytes bf0f0094
- 00c54dec ["INT_ADD", "register:40f0:8", ["const:c54dec:8", "const:4:8"]]
- 00c54dec ["CALL", null, ["callee:00c554c0:8"]]
+ 00c5507c ["INT_ADD", "register:40f0:8", ["const:c5507c:8", "const:4:8"]]
+ 00c5507c ["CALL", null, ["callee:00c554c0:8"]]
- 00c54dec bytes 11010094
+ 00c5507c bytes 11010094
- 00c54df4 ["INT_ADD", "register:40f0:8", ["const:c54df4:8", "const:4:8"]]
- 00c54df4 ["CALL", null, ["callee:00c556d0:8"]]
+ 00c55084 ["INT_ADD", "register:40f0:8", ["const:c55084:8", "const:4:8"]]
+ 00c55084 ["CALL", null, ["callee:00c556d0:8"]]
- 00c54df4 bytes 93010094
+ 00c55084 bytes 93010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b734e9b42c9d3d0f7ae2448711c3c59e"></a>

### [`00c55070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55070.md) → [`00c55300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md) FUN_00c55300

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) · 呼出先 4件 [`00c55230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55230.md) [`00c55454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55454.md) [`00c55468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55468.md) [`00c554a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c554a8.md)
- 新版 呼出元 1件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) · 呼出先 4件 [`00c554c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md) [`00c556e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556e4.md) [`00c556f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md) [`00c55738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55738.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c550a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55070.md#insn-00c550a0) · [`00c550a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55070.md#insn-00c550a8) · [`00c550cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55070.md#insn-00c550cc)
- 新版 [`00c55330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md#insn-00c55330) · [`00c55338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md#insn-00c55338) · [`00c5535c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md#insn-00c5535c)

~~~diff
- 00c550a0 ["INT_ADD", "register:40f0:8", ["const:c550a0:8", "const:4:8"]]
- 00c550a0 ["CALL", null, ["callee:00c554c0:8"]]
+ 00c55330 ["INT_ADD", "register:40f0:8", ["const:c55330:8", "const:4:8"]]
+ 00c55330 ["CALL", null, ["callee:00c554c0:8"]]
- 00c550a0 bytes 64000094
+ 00c55330 bytes 64000094
- 00c550a8 ["INT_ADD", "register:40f0:8", ["const:c550a8:8", "const:4:8"]]
- 00c550a8 ["CALL", null, ["callee:00c556e4:8"]]
+ 00c55338 ["INT_ADD", "register:40f0:8", ["const:c55338:8", "const:4:8"]]
+ 00c55338 ["CALL", null, ["callee:00c556e4:8"]]
- 00c550a8 bytes eb000094
+ 00c55338 bytes eb000094
- 00c550cc ["COPY", "register:0:8", ["register:4098:8"]]
- 00c550cc ["INT_ADD", "register:40f0:8", ["const:c550cc:8", "const:4:8"]]
- 00c550cc ["CALLIND", null, ["register:0:8"]]
+ 00c5535c ["COPY", "register:0:8", ["register:4098:8"]]
+ 00c5535c ["INT_ADD", "register:40f0:8", ["const:c5535c:8", "const:4:8"]]
+ 00c5535c ["CALLIND", null, ["register:0:8"]]
- 00c550cc bytes 60023fd6
+ 00c5535c bytes 60023fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f0e81245080e3138c59c4fe2b6da903"></a>

### [`00c55164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55164.md) → [`00c553f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c553f4.md) FUN_00c553f4

採用 · 移動量 `+0x290` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c539d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c539d8.md) · 呼出先 1件 [`00c55468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55468.md)
- 新版 呼出元 1件 [`00c53c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md) · 呼出先 1件 [`00c556f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55164.md#insn-00c55178)
- 新版 [`00c55408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c553f4.md#insn-00c55408)

~~~diff
- 00c55178 ["INT_ADD", "register:40f0:8", ["const:c55178:8", "const:4:8"]]
- 00c55178 ["CALL", null, ["callee:00c556f8:8"]]
+ 00c55408 ["INT_ADD", "register:40f0:8", ["const:c55408:8", "const:4:8"]]
+ 00c55408 ["CALL", null, ["callee:00c556f8:8"]]
- 00c55178 bytes bc000094
+ 00c55408 bytes bc000094
~~~


<a id="compare-7971c0c04c5a68a8aa6b534344962f85"></a>

### [`00c55198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55198.md) → [`00c55428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55428.md) FUN_00c55428

採用 · 移動量 `+0x290` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c539d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c539d8.md) · 呼出先 1件 [`00c55468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55468.md)
- 新版 呼出元 1件 [`00c53c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md) · 呼出先 1件 [`00c556f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c551ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55198.md#insn-00c551ac)
- 新版 [`00c5543c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55428.md#insn-00c5543c)

~~~diff
- 00c551ac ["INT_ADD", "register:40f0:8", ["const:c551ac:8", "const:4:8"]]
- 00c551ac ["CALL", null, ["callee:00c556f8:8"]]
+ 00c5543c ["INT_ADD", "register:40f0:8", ["const:c5543c:8", "const:4:8"]]
+ 00c5543c ["CALL", null, ["callee:00c556f8:8"]]
- 00c551ac bytes af000094
+ 00c5543c bytes af000094
~~~


<a id="compare-45bd20ec693cde65d3626d0867a040b5"></a>

### [`00c551f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c551f0.md) → [`00c55480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55480.md) FUN_00c55480

採用 · 移動量 `+0x290` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c539d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c539d8.md) · 呼出先 1件 [`00c552d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c552d8.md)
- 新版 呼出元 1件 [`00c53c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md) · 呼出先 1件 [`00c55568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55568.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c551f0.md#insn-00c55208)
- 新版 [`00c55498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55480.md#insn-00c55498)

~~~diff
- 00c55208 ["INT_ADD", "register:40f0:8", ["const:c55208:8", "const:4:8"]]
- 00c55208 ["CALL", null, ["callee:00c55568:8"]]
+ 00c55498 ["INT_ADD", "register:40f0:8", ["const:c55498:8", "const:4:8"]]
+ 00c55498 ["CALL", null, ["callee:00c55568:8"]]
- 00c55208 bytes 34000094
+ 00c55498 bytes 34000094
~~~


<a id="compare-91a2ae06ff7841665ace2f866d0c10b7"></a>

### [`00c552d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c552d8.md) → [`00c55568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55568.md) FUN_00c55568

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00c54dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54dc0.md) [`00c54eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54eb8.md) [`00c551f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c551f0.md) · 呼出先 0件 
- 新版 呼出元 3件 [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) [`00c55480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55480.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c552d8.md#insn-00c55300) · [`00c55318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c552d8.md#insn-00c55318)
- 新版 [`00c55590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55568.md#insn-00c55590) · [`00c555a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55568.md#insn-00c555a8)

~~~diff
- 00c55300 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c55300 ["INT_ADD", "register:40f0:8", ["const:c55300:8", "const:4:8"]]
- 00c55300 ["CALLIND", null, ["register:0:8"]]
+ 00c55590 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c55590 ["INT_ADD", "register:40f0:8", ["const:c55590:8", "const:4:8"]]
+ 00c55590 ["CALLIND", null, ["register:0:8"]]
- 00c55300 bytes 00013fd6
+ 00c55590 bytes 00013fd6
- 00c55318 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c55318 ["INT_ADD", "register:40f0:8", ["const:c55318:8", "const:4:8"]]
- 00c55318 ["CALLIND", null, ["register:0:8"]]
+ 00c555a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c555a8 ["INT_ADD", "register:40f0:8", ["const:c555a8:8", "const:4:8"]]
+ 00c555a8 ["CALLIND", null, ["register:0:8"]]
- 00c55318 bytes 00013fd6
+ 00c555a8 bytes 00013fd6
~~~


<a id="compare-a912ff72679cd0defe72a00a7da5c433"></a>

### [`00c55354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55354.md) → [`00c555e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c555e4.md) FUN_00c555e4

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c551e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c551e8.md) [`00c55220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55220.md) · 呼出先 0件 
- 新版 呼出元 2件 [`00c55478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55478.md) [`00c554b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554b0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55354.md#insn-00c55380) · [`00c5539c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55354.md#insn-00c5539c) · [`00c553b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55354.md#insn-00c553b8)
- 新版 [`00c55610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c555e4.md#insn-00c55610) · [`00c5562c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c555e4.md#insn-00c5562c) · [`00c55648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c555e4.md#insn-00c55648)

~~~diff
- 00c55380 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c55380 ["INT_ADD", "register:40f0:8", ["const:c55380:8", "const:4:8"]]
- 00c55380 ["CALLIND", null, ["register:0:8"]]
+ 00c55610 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c55610 ["INT_ADD", "register:40f0:8", ["const:c55610:8", "const:4:8"]]
+ 00c55610 ["CALLIND", null, ["register:0:8"]]
- 00c55380 bytes 00013fd6
+ 00c55610 bytes 00013fd6
- 00c5539c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c5539c ["INT_ADD", "register:40f0:8", ["const:c5539c:8", "const:4:8"]]
- 00c5539c ["CALLIND", null, ["register:0:8"]]
+ 00c5562c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5562c ["INT_ADD", "register:40f0:8", ["const:c5562c:8", "const:4:8"]]
+ 00c5562c ["CALLIND", null, ["register:0:8"]]
- 00c5539c bytes 00013fd6
+ 00c5562c bytes 00013fd6
- 00c553b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c553b8 ["INT_ADD", "register:40f0:8", ["const:c553b8:8", "const:4:8"]]
- 00c553b8 ["CALLIND", null, ["register:0:8"]]
+ 00c55648 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c55648 ["INT_ADD", "register:40f0:8", ["const:c55648:8", "const:4:8"]]
+ 00c55648 ["CALLIND", null, ["register:0:8"]]
- 00c553b8 bytes 00013fd6
+ 00c55648 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef6e4bbc7224f97b3aff8c5a2cbc6f80"></a>

### [`00c55468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55468.md) → [`00c556f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md) FUN_00c556f8

採用 · 移動量 `+0x290` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`00c54dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54dc0.md) [`00c54eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54eb8.md) [`00c55070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55070.md) [`00c55164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55164.md) [`00c55198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55198.md) · 呼出先 0件 
- 新版 呼出元 5件 [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) [`00c55300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md) [`00c553f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c553f4.md) [`00c55428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55428.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55468.md#insn-00c55484)
- 新版 [`00c55714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md#insn-00c55714)

~~~diff
- 00c55484 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c55484 ["INT_ADD", "register:40f0:8", ["const:c55484:8", "const:4:8"]]
- 00c55484 ["CALLIND", null, ["register:0:8"]]
+ 00c55714 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c55714 ["INT_ADD", "register:40f0:8", ["const:c55714:8", "const:4:8"]]
+ 00c55714 ["CALLIND", null, ["register:0:8"]]
- 00c55484 bytes 00013fd6
+ 00c55714 bytes 00013fd6
~~~


<a id="compare-9186fec6eb5c42aeb1f83b5187970e1d"></a>

### [`00c554a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c554a8.md) → [`00c55738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55738.md) FUN_00c55738

採用 · 移動量 `+0x290` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c54eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54eb8.md) [`00c55070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55070.md) · 呼出先 0件 
- 新版 呼出元 2件 [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) [`00c55300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c554bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c554a8.md#insn-00c554bc)
- 新版 [`00c5574c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55738.md#insn-00c5574c)

~~~diff
- 00c554bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c554bc ["INT_ADD", "register:40f0:8", ["const:c554bc:8", "const:4:8"]]
- 00c554bc ["CALLIND", null, ["register:0:8"]]
+ 00c5574c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5574c ["INT_ADD", "register:40f0:8", ["const:c5574c:8", "const:4:8"]]
+ 00c5574c ["CALLIND", null, ["register:0:8"]]
- 00c554bc bytes 00013fd6
+ 00c5574c bytes 00013fd6
~~~


<a id="compare-07065f4b11e39cc34b8caed78fee33fc"></a>

### [`00c55b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55b80.md) → [`00c55e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55e10.md) FUN_00c55e10

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55f40.md) [`00c56060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c56060.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c561d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c561d0.md) [`00c562f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c55bc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55b80.md#insn-00c55bc4) · [`00c55bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55b80.md#insn-00c55bd0) · [`00c55c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55b80.md#insn-00c55c08)
- 新版 [`00c55e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55e10.md#insn-00c55e54) · [`00c55e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55e10.md#insn-00c55e60) · [`00c55e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55e10.md#insn-00c55e98)

~~~diff
- 00c55bc4 ["INT_ADD", "register:40f0:8", ["const:c55bc4:8", "const:4:8"]]
- 00c55bc4 ["CALL", null, ["callee:00c593c0:8"]]
+ 00c55e54 ["INT_ADD", "register:40f0:8", ["const:c55e54:8", "const:4:8"]]
+ 00c55e54 ["CALL", null, ["callee:00c593c0:8"]]
- 00c55bc4 bytes 5b0d0094
+ 00c55e54 bytes 5b0d0094
- 00c55bd0 ["INT_ADD", "register:40f0:8", ["const:c55bd0:8", "const:4:8"]]
- 00c55bd0 ["CALL", null, ["callee:00c561d0:8"]]
+ 00c55e60 ["INT_ADD", "register:40f0:8", ["const:c55e60:8", "const:4:8"]]
+ 00c55e60 ["CALL", null, ["callee:00c561d0:8"]]
- 00c55bd0 bytes dc000094
+ 00c55e60 bytes dc000094
- 00c55c08 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c55c08 ["INT_ADD", "register:40f0:8", ["const:c55c08:8", "const:4:8"]]
- 00c55c08 ["CALLIND", null, ["register:0:8"]]
+ 00c55e98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c55e98 ["INT_ADD", "register:40f0:8", ["const:c55e98:8", "const:4:8"]]
+ 00c55e98 ["CALLIND", null, ["register:0:8"]]
- 00c55c08 bytes 00013fd6
+ 00c55e98 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64b29baa07f687cde0c3ce73b845203a"></a>

### [`00c5859c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c5859c.md) → [`00c5882c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5882c.md) FUN_00c5882c

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c55cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55cf8.md) · 呼出先 1件 [`00c586cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c586cc.md)
- 新版 呼出元 1件 [`00c55f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md) · 呼出先 1件 [`00c5895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c586ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c5859c.md#insn-00c586ac)
- 新版 [`00c5893c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5882c.md#insn-00c5893c)

~~~diff
- 00c586ac ["INT_ADD", "register:40f0:8", ["const:c586ac:8", "const:4:8"]]
- 00c586ac ["CALL", null, ["callee:00c5895c:8"]]
+ 00c5893c ["INT_ADD", "register:40f0:8", ["const:c5893c:8", "const:4:8"]]
+ 00c5893c ["CALL", null, ["callee:00c5895c:8"]]
- 00c586ac bytes 08000094
+ 00c5893c bytes 08000094
~~~


<a id="compare-0d0f54c043438ae7468ecbc0f2aeed1e"></a>

### [`00c587ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c587ec.md) → [`00c58a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md) FUN_00c58a7c

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c582c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c582c8.md) · 呼出先 3件 [`00c55660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55660.md) [`00c573b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c573b0.md) [`00c5773c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5773c.md)
- 新版 呼出元 1件 [`00c58558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md) · 呼出先 3件 [`00c558f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md) [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) [`00c579cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c588a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c587ec.md#insn-00c588a4) · [`00c588cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c587ec.md#insn-00c588cc) · [`00c588ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c587ec.md#insn-00c588ec)
- 新版 [`00c58b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md#insn-00c58b34) · [`00c58b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md#insn-00c58b5c) · [`00c58b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md#insn-00c58b7c)

~~~diff
- 00c588a4 ["INT_ADD", "register:40f0:8", ["const:c588a4:8", "const:4:8"]]
- 00c588a4 ["CALL", null, ["callee:00c558f0:8"]]
+ 00c58b34 ["INT_ADD", "register:40f0:8", ["const:c58b34:8", "const:4:8"]]
+ 00c58b34 ["CALL", null, ["callee:00c558f0:8"]]
- 00c588a4 bytes 6ff3ff97
+ 00c58b34 bytes 6ff3ff97
- 00c588cc ["INT_ADD", "register:40f0:8", ["const:c588cc:8", "const:4:8"]]
- 00c588cc ["CALL", null, ["callee:00c57640:8"]]
+ 00c58b5c ["INT_ADD", "register:40f0:8", ["const:c58b5c:8", "const:4:8"]]
+ 00c58b5c ["CALL", null, ["callee:00c57640:8"]]
- 00c588cc bytes b9faff97
+ 00c58b5c bytes b9faff97
- 00c588ec ["INT_ADD", "register:40f0:8", ["const:c588ec:8", "const:4:8"]]
- 00c588ec ["CALL", null, ["callee:00c57640:8"]]
+ 00c58b7c ["INT_ADD", "register:40f0:8", ["const:c58b7c:8", "const:4:8"]]
+ 00c58b7c ["CALL", null, ["callee:00c57640:8"]]
- 00c588ec bytes b1faff97
+ 00c58b7c bytes b1faff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bfe89a26c49c351939b5f6dd2a17cc53"></a>

### [`00c589b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c589b4.md) → [`00c58c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md) FUN_00c58c44

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c582c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c582c8.md) · 呼出先 4件 [`00c554d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c554d0.md) [`00c573b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c573b0.md) [`00c586cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c586cc.md) [`00c58b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58b1c.md)
- 新版 呼出元 1件 [`00c58558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md) · 呼出先 4件 [`00c55760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55760.md) [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) [`00c5895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md) [`00c58dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58dac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c589fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c589b4.md#insn-00c589fc) · [`00c58a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c589b4.md#insn-00c58a14) · [`00c58a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c589b4.md#insn-00c58a58)
- 新版 [`00c58c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md#insn-00c58c8c) · [`00c58ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md#insn-00c58ca4) · [`00c58ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md#insn-00c58ce8)

~~~diff
- 00c589fc ["INT_ADD", "register:40f0:8", ["const:c589fc:8", "const:4:8"]]
- 00c589fc ["CALL", null, ["callee:00c5895c:8"]]
+ 00c58c8c ["INT_ADD", "register:40f0:8", ["const:c58c8c:8", "const:4:8"]]
+ 00c58c8c ["CALL", null, ["callee:00c5895c:8"]]
- 00c589fc bytes 34ffff97
+ 00c58c8c bytes 34ffff97
- 00c58a14 ["INT_ADD", "register:40f0:8", ["const:c58a14:8", "const:4:8"]]
- 00c58a14 ["CALL", null, ["callee:00c58dac:8"]]
+ 00c58ca4 ["INT_ADD", "register:40f0:8", ["const:c58ca4:8", "const:4:8"]]
+ 00c58ca4 ["CALL", null, ["callee:00c58dac:8"]]
- 00c58a14 bytes 42000094
+ 00c58ca4 bytes 42000094
- 00c58a58 ["INT_ADD", "register:40f0:8", ["const:c58a58:8", "const:4:8"]]
- 00c58a58 ["CALL", null, ["callee:00c57640:8"]]
+ 00c58ce8 ["INT_ADD", "register:40f0:8", ["const:c58ce8:8", "const:4:8"]]
+ 00c58ce8 ["CALL", null, ["callee:00c57640:8"]]
- 00c58a58 bytes 56faff97
+ 00c58ce8 bytes 56faff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

