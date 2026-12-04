# v16.0.3 → v16.0.4 · 要調査の変更候補 (7)

[一覧の目次](README.md)

<a id="compare-f280f725a5e5777d8cc422d87fdda8b8"></a>

### [`004c3bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3bb0.md) → [`004c3bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3bc0.md) FUN_004c3bc0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`004fdcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fdcdc.md) [`0089e4cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089e/0089e4cc.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 3件 [`004fdcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md) [`0089e834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089e/0089e834.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c3c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3bb0.md#insn-004c3c1c)
- 新版 [`004c3c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3bc0.md#insn-004c3c2c)

~~~diff
- 004c3c1c ["INT_ADD", "register:40f0:8", ["const:4c3c1c:8", "const:4:8"]]
- 004c3c1c ["CALL", null, ["callee:00c59380:8"]]
+ 004c3c2c ["INT_ADD", "register:40f0:8", ["const:4c3c2c:8", "const:4:8"]]
+ 004c3c2c ["CALL", null, ["callee:00c59380:8"]]
- 004c3c1c bytes 35551e94
+ 004c3c2c bytes d5551e94
~~~


<a id="compare-055fc7686253d6ea088cd95e78d56c6d"></a>

### [`004c3e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3e20.md) → [`004c3e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3e30.md) FUN_004c3e30

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c3e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3e20.md#insn-004c3e6c)
- 新版 [`004c3e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3e30.md#insn-004c3e7c)

~~~diff
- 004c3e6c ["COPY", "register:0:8", ["register:4040:8"]]
- 004c3e6c ["INT_ADD", "register:40f0:8", ["const:4c3e6c:8", "const:4:8"]]
- 004c3e6c ["CALLIND", null, ["register:0:8"]]
+ 004c3e7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c3e7c ["INT_ADD", "register:40f0:8", ["const:4c3e7c:8", "const:4:8"]]
+ 004c3e7c ["CALLIND", null, ["register:0:8"]]
- 004c3e6c bytes 00013fd6
+ 004c3e7c bytes 00013fd6
~~~


<a id="compare-4cfe227b53b470993da76d46761c2ffe"></a>

### [`004c41fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c41fc.md) → [`004c420c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c420c.md) FUN_004c420c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004c3e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3e9c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`004c3eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c4248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c41fc.md#insn-004c4248)
- 新版 [`004c4258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c420c.md#insn-004c4258)

~~~diff
- 004c4248 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c4248 ["INT_ADD", "register:40f0:8", ["const:4c4248:8", "const:4:8"]]
- 004c4248 ["CALLIND", null, ["register:0:8"]]
+ 004c4258 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c4258 ["INT_ADD", "register:40f0:8", ["const:4c4258:8", "const:4:8"]]
+ 004c4258 ["CALLIND", null, ["register:0:8"]]
- 004c4248 bytes 00013fd6
+ 004c4258 bytes 00013fd6
~~~


<a id="compare-9179ca34391259ba09ccfc03da10c834"></a>

### [`004c49d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c49d8.md) → [`004c49e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c49e8.md) _ZN5Botan19StreamCipher_Filter5writeEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c4a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c49d8.md#insn-004c4a1c) · [`004c4a34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c49d8.md#insn-004c4a34)
- 新版 [`004c4a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c49e8.md#insn-004c4a2c) · [`004c4a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c49e8.md#insn-004c4a44)

~~~diff
- 004c4a1c ["COPY", "register:0:8", ["register:4048:8"]]
- 004c4a1c ["INT_ADD", "register:40f0:8", ["const:4c4a1c:8", "const:4:8"]]
- 004c4a1c ["CALLIND", null, ["register:0:8"]]
+ 004c4a2c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c4a2c ["INT_ADD", "register:40f0:8", ["const:4c4a2c:8", "const:4:8"]]
+ 004c4a2c ["CALLIND", null, ["register:0:8"]]
- 004c4a1c bytes 20013fd6
+ 004c4a2c bytes 20013fd6
- 004c4a34 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c4a34 ["INT_ADD", "register:40f0:8", ["const:4c4a34:8", "const:4:8"]]
- 004c4a34 ["CALLIND", null, ["register:0:8"]]
+ 004c4a44 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c4a44 ["INT_ADD", "register:40f0:8", ["const:4c4a44:8", "const:4:8"]]
+ 004c4a44 ["CALLIND", null, ["register:0:8"]]
- 004c4a34 bytes 00013fd6
+ 004c4a44 bytes 00013fd6
~~~


<a id="compare-4d57f3f18cd96eea58ad59abd86c39ce"></a>

### [`004c5af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5af0.md) → [`004c5b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5b00.md) _ZN5Botan15Buffered_Filter5writeEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f50.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5a1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1e0.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c5b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5af0.md#insn-004c5b50) · [`004c5b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5af0.md#insn-004c5b9c) · [`004c5bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5af0.md#insn-004c5bb8)
- 新版 [`004c5b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5b00.md#insn-004c5b60) · [`004c5bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5b00.md#insn-004c5bac) · [`004c5bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5b00.md#insn-004c5bc8)

~~~diff
- 004c5b50 ["INT_ADD", "register:40f0:8", ["const:4c5b50:8", "const:4:8"]]
- 004c5b50 ["CALL", null, ["callee:00c59270:8"]]
+ 004c5b60 ["INT_ADD", "register:40f0:8", ["const:4c5b60:8", "const:4:8"]]
+ 004c5b60 ["CALL", null, ["callee:00c59270:8"]]
- 004c5b50 bytes 244d1e94
+ 004c5b60 bytes c44d1e94
- 004c5b9c ["COPY", "register:0:8", ["register:4040:8"]]
- 004c5b9c ["INT_ADD", "register:40f0:8", ["const:4c5b9c:8", "const:4:8"]]
- 004c5b9c ["CALLIND", null, ["register:0:8"]]
+ 004c5bac ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c5bac ["INT_ADD", "register:40f0:8", ["const:4c5bac:8", "const:4:8"]]
+ 004c5bac ["CALLIND", null, ["register:0:8"]]
- 004c5b9c bytes 00013fd6
+ 004c5bac bytes 00013fd6
- 004c5bb8 ["INT_ADD", "register:40f0:8", ["const:4c5bb8:8", "const:4:8"]]
- 004c5bb8 ["CALL", null, ["callee:00c59270:8"]]
+ 004c5bc8 ["INT_ADD", "register:40f0:8", ["const:4c5bc8:8", "const:4:8"]]
+ 004c5bc8 ["CALL", null, ["callee:00c59270:8"]]
- 004c5bb8 bytes 0a4d1e94
+ 004c5bc8 bytes aa4d1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3763b3d4d6962f5ab6cdfdd9abb778a9"></a>

### [`004c634c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c634c.md) → [`004c635c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c635c.md) _ZN5Botan18Cipher_Mode_Filter14buffered_blockEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f70.md) · 呼出先 2件 [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00543720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543720.md)
- 新版 呼出元 1件 [`00c5a200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a200.md) · 呼出先 2件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00543730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543730.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c637c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c634c.md#insn-004c637c) · [`004c6394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c634c.md#insn-004c6394) · [`004c63b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c634c.md#insn-004c63b0)
- 新版 [`004c638c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c635c.md#insn-004c638c) · [`004c63a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c635c.md#insn-004c63a4) · [`004c63c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c635c.md#insn-004c63c0)

~~~diff
- 004c637c ["INT_ADD", "register:40f0:8", ["const:4c637c:8", "const:4:8"]]
- 004c637c ["CALL", null, ["callee:0054085c:8"]]
+ 004c638c ["INT_ADD", "register:40f0:8", ["const:4c638c:8", "const:4:8"]]
+ 004c638c ["CALL", null, ["callee:0054085c:8"]]
- 004c637c bytes 34e90194
+ 004c638c bytes 34e90194
- 004c6394 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c6394 ["INT_ADD", "register:40f0:8", ["const:4c6394:8", "const:4:8"]]
- 004c6394 ["CALLIND", null, ["register:0:8"]]
+ 004c63a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c63a4 ["INT_ADD", "register:40f0:8", ["const:4c63a4:8", "const:4:8"]]
+ 004c63a4 ["CALLIND", null, ["register:0:8"]]
- 004c6394 bytes 00013fd6
+ 004c63a4 bytes 00013fd6
- 004c63b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c63b0 ["INT_ADD", "register:40f0:8", ["const:4c63b0:8", "const:4:8"]]
- 004c63b0 ["CALLIND", null, ["register:0:8"]]
+ 004c63c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c63c0 ["INT_ADD", "register:40f0:8", ["const:4c63c0:8", "const:4:8"]]
+ 004c63c0 ["CALLIND", null, ["register:0:8"]]
- 004c63b0 bytes 00013fd6
+ 004c63c0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b150ff650caaad2ed4fb39867e90ce4"></a>

### [`004c6ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6ae8.md) → [`004c6af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6af8.md) _ZN5Botan15DataSink_StreamD0Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59fd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a260.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c6af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6ae8.md#insn-004c6af8)
- 新版 [`004c6b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6af8.md#insn-004c6b08)

~~~diff
- 004c6af8 ["INT_ADD", "register:40f0:8", ["const:4c6af8:8", "const:4:8"]]
- 004c6af8 ["CALL", null, ["callee:00c5a260:8"]]
+ 004c6b08 ["INT_ADD", "register:40f0:8", ["const:4c6b08:8", "const:4:8"]]
+ 004c6b08 ["CALL", null, ["callee:00c5a260:8"]]
- 004c6af8 bytes 364d1e94
+ 004c6b08 bytes d64d1e94
~~~


<a id="compare-427b0c7ce817de7de1f4ca89efc94a21"></a>

### [`004c6b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6b0c.md) → [`004c6b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6b1c.md) _ZN5Botan6Filter4sendEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59fe0.md) · 呼出先 2件 [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5a270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a270.md) · 呼出先 2件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c6b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6b0c.md#insn-004c6b78) · [`004c6b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6b0c.md#insn-004c6b94) · [`004c6be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6b0c.md#insn-004c6be0)
- 新版 [`004c6b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6b1c.md#insn-004c6b88) · [`004c6ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6b1c.md#insn-004c6ba4) · [`004c6bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6b1c.md#insn-004c6bf0)

~~~diff
- 004c6b78 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c6b78 ["INT_ADD", "register:40f0:8", ["const:4c6b78:8", "const:4:8"]]
- 004c6b78 ["CALLIND", null, ["register:0:8"]]
+ 004c6b88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c6b88 ["INT_ADD", "register:40f0:8", ["const:4c6b88:8", "const:4:8"]]
+ 004c6b88 ["CALLIND", null, ["register:0:8"]]
- 004c6b78 bytes 00013fd6
+ 004c6b88 bytes 00013fd6
- 004c6b94 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c6b94 ["INT_ADD", "register:40f0:8", ["const:4c6b94:8", "const:4:8"]]
- 004c6b94 ["CALLIND", null, ["register:0:8"]]
+ 004c6ba4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c6ba4 ["INT_ADD", "register:40f0:8", ["const:4c6ba4:8", "const:4:8"]]
+ 004c6ba4 ["CALLIND", null, ["register:0:8"]]
- 004c6b94 bytes 00013fd6
+ 004c6ba4 bytes 00013fd6
- 004c6be0 ["INT_ADD", "register:40f0:8", ["const:4c6be0:8", "const:4:8"]]
- 004c6be0 ["CALL", null, ["callee:0054085c:8"]]
+ 004c6bf0 ["INT_ADD", "register:40f0:8", ["const:4c6bf0:8", "const:4:8"]]
+ 004c6bf0 ["CALL", null, ["callee:0054085c:8"]]
- 004c6be0 bytes 1be70194
+ 004c6bf0 bytes 1be70194
~~~


<a id="compare-43e563991a000520c1ebc2010fc68efa"></a>

### [`004c6c44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6c44.md) → [`004c6c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6c54.md) _ZN5Botan6Filter7new_msgEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ff0.md) · 呼出先 1件 [`00c59ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ff0.md)
- 新版 呼出元 1件 [`00c5a280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a280.md) · 呼出先 1件 [`00c5a280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a280.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c6c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6c44.md#insn-004c6c5c) · [`004c6c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6c44.md#insn-004c6c8c)
- 新版 [`004c6c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6c54.md#insn-004c6c6c) · [`004c6c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6c54.md#insn-004c6c9c)

~~~diff
- 004c6c5c ["COPY", "register:0:8", ["register:4040:8"]]
- 004c6c5c ["INT_ADD", "register:40f0:8", ["const:4c6c5c:8", "const:4:8"]]
- 004c6c5c ["CALLIND", null, ["register:0:8"]]
+ 004c6c6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c6c6c ["INT_ADD", "register:40f0:8", ["const:4c6c6c:8", "const:4:8"]]
+ 004c6c6c ["CALLIND", null, ["register:0:8"]]
- 004c6c5c bytes 00013fd6
+ 004c6c6c bytes 00013fd6
- 004c6c8c ["INT_ADD", "register:40f0:8", ["const:4c6c8c:8", "const:4:8"]]
- 004c6c8c ["CALL", null, ["callee:00c5a280:8"]]
+ 004c6c9c ["INT_ADD", "register:40f0:8", ["const:4c6c9c:8", "const:4:8"]]
+ 004c6c9c ["CALL", null, ["callee:00c5a280:8"]]
- 004c6c8c bytes d94c1e94
+ 004c6c9c bytes 794d1e94
~~~


<a id="compare-d74170664f0e3fffb753b5c95b6dc3ff"></a>

### [`004c6ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6ca4.md) → [`004c6cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6cb4.md) _ZN5Botan6Filter10finish_msgEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a000.md) · 呼出先 1件 [`00c5a000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a000.md)
- 新版 呼出元 1件 [`00c5a290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a290.md) · 呼出先 1件 [`00c5a290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a290.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c6cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6ca4.md#insn-004c6cbc) · [`004c6cec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6ca4.md#insn-004c6cec)
- 新版 [`004c6ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6cb4.md#insn-004c6ccc) · [`004c6cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6cb4.md#insn-004c6cfc)

~~~diff
- 004c6cbc ["COPY", "register:0:8", ["register:4040:8"]]
- 004c6cbc ["INT_ADD", "register:40f0:8", ["const:4c6cbc:8", "const:4:8"]]
- 004c6cbc ["CALLIND", null, ["register:0:8"]]
+ 004c6ccc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c6ccc ["INT_ADD", "register:40f0:8", ["const:4c6ccc:8", "const:4:8"]]
+ 004c6ccc ["CALLIND", null, ["register:0:8"]]
- 004c6cbc bytes 00013fd6
+ 004c6ccc bytes 00013fd6
- 004c6cec ["INT_ADD", "register:40f0:8", ["const:4c6cec:8", "const:4:8"]]
- 004c6cec ["CALL", null, ["callee:00c5a290:8"]]
+ 004c6cfc ["INT_ADD", "register:40f0:8", ["const:4c6cfc:8", "const:4:8"]]
+ 004c6cfc ["CALL", null, ["callee:00c5a290:8"]]
- 004c6cec bytes c54c1e94
+ 004c6cfc bytes 654d1e94
~~~


<a id="compare-0d7e53c5b3afa2d8438c46e142eca089"></a>

### [`004c7b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7b08.md) → [`004c7b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b18.md) _ZN5Botan10get_cipherERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS_11OctetStringESB_NS_10Cipher_DirE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a010.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5a2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c7b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7b08.md#insn-004c7b24) · [`004c7b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7b08.md#insn-004c7b38) · [`004c7b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7b08.md#insn-004c7b58)
- 新版 [`004c7b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b18.md#insn-004c7b34) · [`004c7b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b18.md#insn-004c7b48) · [`004c7b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b18.md#insn-004c7b68)

~~~diff
- 004c7b24 ["INT_ADD", "register:40f0:8", ["const:4c7b24:8", "const:4:8"]]
- 004c7b24 ["CALL", null, ["callee:00c5a2a0:8"]]
+ 004c7b34 ["INT_ADD", "register:40f0:8", ["const:4c7b34:8", "const:4:8"]]
+ 004c7b34 ["CALL", null, ["callee:00c5a2a0:8"]]
- 004c7b24 bytes 3b491e94
+ 004c7b34 bytes db491e94
- 004c7b38 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c7b38 ["INT_ADD", "register:40f0:8", ["const:4c7b38:8", "const:4:8"]]
- 004c7b38 ["CALLIND", null, ["register:0:8"]]
+ 004c7b48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c7b48 ["INT_ADD", "register:40f0:8", ["const:4c7b48:8", "const:4:8"]]
+ 004c7b48 ["CALLIND", null, ["register:0:8"]]
- 004c7b38 bytes 00013fd6
+ 004c7b48 bytes 00013fd6
- 004c7b58 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c7b58 ["INT_ADD", "register:40f0:8", ["const:4c7b58:8", "const:4:8"]]
- 004c7b58 ["CALLIND", null, ["register:0:8"]]
+ 004c7b68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c7b68 ["INT_ADD", "register:40f0:8", ["const:4c7b68:8", "const:4:8"]]
+ 004c7b68 ["CALLIND", null, ["register:0:8"]]
- 004c7b58 bytes 00013fd6
+ 004c7b68 bytes 00013fd6
~~~


<a id="compare-91002e78e7bf24f8a84e940ef9e3b733"></a>

### [`004c7b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7b70.md) → [`004c7b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b80.md) _ZN5Botan10get_cipherERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS_11OctetStringENS_10Cipher_DirE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a010.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5a2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c7b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7b70.md#insn-004c7b84) · [`004c7b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7b70.md#insn-004c7b98)
- 新版 [`004c7b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b80.md#insn-004c7b94) · [`004c7ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b80.md#insn-004c7ba8)

~~~diff
- 004c7b84 ["INT_ADD", "register:40f0:8", ["const:4c7b84:8", "const:4:8"]]
- 004c7b84 ["CALL", null, ["callee:00c5a2a0:8"]]
+ 004c7b94 ["INT_ADD", "register:40f0:8", ["const:4c7b94:8", "const:4:8"]]
+ 004c7b94 ["CALL", null, ["callee:00c5a2a0:8"]]
- 004c7b84 bytes 23491e94
+ 004c7b94 bytes c3491e94
- 004c7b98 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c7b98 ["INT_ADD", "register:40f0:8", ["const:4c7b98:8", "const:4:8"]]
- 004c7b98 ["CALLIND", null, ["register:0:8"]]
+ 004c7ba8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c7ba8 ["INT_ADD", "register:40f0:8", ["const:4c7ba8:8", "const:4:8"]]
+ 004c7ba8 ["CALLIND", null, ["register:0:8"]]
- 004c7b98 bytes 00013fd6
+ 004c7ba8 bytes 00013fd6
~~~


<a id="compare-f9c4a8bc61b2cd36febec1254b8ef83f"></a>

### [`004c7cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7cd0.md) → [`004c7ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7ce0.md) _ZNK5Botan11SecureQueue4peekEPhmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0a0.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5a330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a330.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c7d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7cd0.md#insn-004c7d68) · [`004c7dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7cd0.md#insn-004c7dc0)
- 新版 [`004c7d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7ce0.md#insn-004c7d78) · [`004c7dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7ce0.md#insn-004c7dd0)

~~~diff
- 004c7d68 ["INT_ADD", "register:40f0:8", ["const:4c7d68:8", "const:4:8"]]
- 004c7d68 ["CALL", null, ["callee:00c59270:8"]]
+ 004c7d78 ["INT_ADD", "register:40f0:8", ["const:4c7d78:8", "const:4:8"]]
+ 004c7d78 ["CALL", null, ["callee:00c59270:8"]]
- 004c7d68 bytes 9e441e94
+ 004c7d78 bytes 3e451e94
- 004c7dc0 ["INT_ADD", "register:40f0:8", ["const:4c7dc0:8", "const:4:8"]]
- 004c7dc0 ["CALL", null, ["callee:00c59270:8"]]
+ 004c7dd0 ["INT_ADD", "register:40f0:8", ["const:4c7dd0:8", "const:4:8"]]
+ 004c7dd0 ["CALL", null, ["callee:00c59270:8"]]
- 004c7dc0 bytes 88441e94
+ 004c7dd0 bytes 28451e94
~~~


<a id="compare-cc08ea5f26cd79bc66169961831972c6"></a>

### [`004c7f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7f84.md) → [`004c7f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7f94.md) FUN_004c7f94

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00530b2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530b2c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00530b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c7fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7f84.md#insn-004c7fa0)
- 新版 [`004c7fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7f94.md#insn-004c7fb0)

~~~diff
- 004c7fa0 ["INT_ADD", "register:40f0:8", ["const:4c7fa0:8", "const:4:8"]]
- 004c7fa0 ["CALL", null, ["callee:00530b3c:8"]]
+ 004c7fb0 ["INT_ADD", "register:40f0:8", ["const:4c7fb0:8", "const:4:8"]]
+ 004c7fb0 ["CALL", null, ["callee:00530b3c:8"]]
- 004c7fa0 bytes e3a20194
+ 004c7fb0 bytes e3a20194
~~~


<a id="compare-50b3dfcae487638e9480ec743120e2b8"></a>

### [`004c7fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7fc0.md) → [`004c7fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7fd0.md) FUN_004c7fd0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004c8b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8b78.md) · 呼出先 2件 [`00530b2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530b2c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`004c8b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8b88.md) · 呼出先 2件 [`00530b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c7fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7fc0.md#insn-004c7fec) · [`004c7ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7fc0.md#insn-004c7ff4) · [`004c80a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7fc0.md#insn-004c80a8)
- 新版 [`004c7ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7fd0.md#insn-004c7ffc) · [`004c8004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7fd0.md#insn-004c8004) · [`004c80b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7fd0.md#insn-004c80b8)

~~~diff
- 004c7fec ["INT_ADD", "register:40f0:8", ["const:4c7fec:8", "const:4:8"]]
- 004c7fec ["CALL", null, ["callee:00530b3c:8"]]
+ 004c7ffc ["INT_ADD", "register:40f0:8", ["const:4c7ffc:8", "const:4:8"]]
+ 004c7ffc ["CALL", null, ["callee:00530b3c:8"]]
- 004c7fec bytes d0a20194
+ 004c7ffc bytes d0a20194
- 004c7ff4 ["INT_ADD", "register:40f0:8", ["const:4c7ff4:8", "const:4:8"]]
- 004c7ff4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004c8004 ["INT_ADD", "register:40f0:8", ["const:4c8004:8", "const:4:8"]]
+ 004c8004 ["CALL", null, ["callee:00c591e0:8"]]
- 004c7ff4 bytes d7431e94
+ 004c8004 bytes 77441e94
- 004c80a8 ["INT_ADD", "register:40f0:8", ["const:4c80a8:8", "const:4:8"]]
- 004c80a8 ["CALL", null, ["callee:00c591e0:8"]]
+ 004c80b8 ["INT_ADD", "register:40f0:8", ["const:4c80b8:8", "const:4:8"]]
+ 004c80b8 ["CALL", null, ["callee:00c591e0:8"]]
- 004c80a8 bytes aa431e94
+ 004c80b8 bytes 4a441e94
~~~


<a id="compare-07fd0f2b875aa9915bafc0d627376432"></a>

### [`004c8470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8470.md) → [`004c8480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8480.md) FUN_004c8480

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00544b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00544/00544b8c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00544b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c848c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8470.md#insn-004c848c)
- 新版 [`004c849c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8480.md#insn-004c849c)

~~~diff
- 004c848c ["INT_ADD", "register:40f0:8", ["const:4c848c:8", "const:4:8"]]
- 004c848c ["CALL", null, ["callee:00544b9c:8"]]
+ 004c849c ["INT_ADD", "register:40f0:8", ["const:4c849c:8", "const:4:8"]]
+ 004c849c ["CALL", null, ["callee:00544b9c:8"]]
- 004c848c bytes c0f10194
+ 004c849c bytes c0f10194
~~~


<a id="compare-8bbe78e997e3f2b48a10c7154dbeb07e"></a>

### [`004c84ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c84ac.md) → [`004c84bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c84bc.md) _ZN5Botan4PipeD2Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0d0.md) · 呼出先 3件 [`00544b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00544/00544b8c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5a0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0c0.md)
- 新版 呼出元 1件 [`00c5a360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a360.md) · 呼出先 3件 [`00544b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a350.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c84c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c84ac.md#insn-004c84c0) · [`004c84d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c84ac.md#insn-004c84d4)
- 新版 [`004c84d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c84bc.md#insn-004c84d0) · [`004c84e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c84bc.md#insn-004c84e4)

~~~diff
- 004c84c0 ["INT_ADD", "register:40f0:8", ["const:4c84c0:8", "const:4:8"]]
- 004c84c0 ["CALL", null, ["callee:00c5a350:8"]]
+ 004c84d0 ["INT_ADD", "register:40f0:8", ["const:4c84d0:8", "const:4:8"]]
+ 004c84d0 ["CALL", null, ["callee:00c5a350:8"]]
- 004c84c0 bytes 00471e94
+ 004c84d0 bytes a0471e94
- 004c84d4 ["INT_ADD", "register:40f0:8", ["const:4c84d4:8", "const:4:8"]]
- 004c84d4 ["CALL", null, ["callee:00544b9c:8"]]
+ 004c84e4 ["INT_ADD", "register:40f0:8", ["const:4c84e4:8", "const:4:8"]]
+ 004c84e4 ["CALL", null, ["callee:00544b9c:8"]]
- 004c84d4 bytes aef10194
+ 004c84e4 bytes aef10194
~~~


<a id="compare-57f08132d356e2e1eb1800fa44e49488"></a>

### [`004c8588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8588.md) → [`004c8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8598.md) _ZN5Botan4PipeD0Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5a0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a360.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c8598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8588.md#insn-004c8598)
- 新版 [`004c85a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8598.md#insn-004c85a8)

~~~diff
- 004c8598 ["INT_ADD", "register:40f0:8", ["const:4c8598:8", "const:4:8"]]
- 004c8598 ["CALL", null, ["callee:00c5a360:8"]]
+ 004c85a8 ["INT_ADD", "register:40f0:8", ["const:4c85a8:8", "const:4:8"]]
+ 004c85a8 ["CALL", null, ["callee:00c5a360:8"]]
- 004c8598 bytes ce461e94
+ 004c85a8 bytes 6e471e94
~~~


<a id="compare-04fb7ef80428b2a9c05e9e63e3acffb3"></a>

### [`004c85ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c85ac.md) → [`004c85bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c85bc.md) _ZN5Botan4Pipe5resetEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5a350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a350.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c85c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c85ac.md#insn-004c85c0)
- 新版 [`004c85d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c85bc.md#insn-004c85d0)

~~~diff
- 004c85c0 ["INT_ADD", "register:40f0:8", ["const:4c85c0:8", "const:4:8"]]
- 004c85c0 ["CALL", null, ["callee:00c5a350:8"]]
+ 004c85d0 ["INT_ADD", "register:40f0:8", ["const:4c85d0:8", "const:4:8"]]
+ 004c85d0 ["CALL", null, ["callee:00c5a350:8"]]
- 004c85c0 bytes c0461e94
+ 004c85d0 bytes 60471e94
~~~


<a id="compare-46a8ca9d4ad2b9247786e6e72ae5f183"></a>

### [`004c85d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c85d8.md) → [`004c85e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c85e8.md) _ZNK5Botan4Pipe11end_of_dataEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5a370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a370.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c85e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c85d8.md#insn-004c85e4)
- 新版 [`004c85f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c85e8.md#insn-004c85f4)

~~~diff
- 004c85e4 ["INT_ADD", "register:40f0:8", ["const:4c85e4:8", "const:4:8"]]
- 004c85e4 ["CALL", null, ["callee:00c5a370:8"]]
+ 004c85f4 ["INT_ADD", "register:40f0:8", ["const:4c85f4:8", "const:4:8"]]
+ 004c85f4 ["CALL", null, ["callee:00c5a370:8"]]
- 004c85e4 bytes bf461e94
+ 004c85f4 bytes 5f471e94
~~~


<a id="compare-7ad503921b3bb90cabadfd46cfb4bbf9"></a>

### [`004c888c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c888c.md) → [`004c889c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c889c.md) _ZN5Botan4Pipe11process_msgEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5a0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0f0.md) [`00c5a100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a100.md) [`00c5a110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a110.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a380.md) [`00c5a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a390.md) [`00c5a3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c88a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c888c.md#insn-004c88a8) · [`004c88b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c888c.md#insn-004c88b8)
- 新版 [`004c88b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c889c.md#insn-004c88b8) · [`004c88c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c889c.md#insn-004c88c8)

~~~diff
- 004c88a8 ["INT_ADD", "register:40f0:8", ["const:4c88a8:8", "const:4:8"]]
- 004c88a8 ["CALL", null, ["callee:00c5a380:8"]]
+ 004c88b8 ["INT_ADD", "register:40f0:8", ["const:4c88b8:8", "const:4:8"]]
+ 004c88b8 ["CALL", null, ["callee:00c5a380:8"]]
- 004c88a8 bytes 12461e94
+ 004c88b8 bytes b2461e94
- 004c88b8 ["INT_ADD", "register:40f0:8", ["const:4c88b8:8", "const:4:8"]]
- 004c88b8 ["CALL", null, ["callee:00c5a390:8"]]
+ 004c88c8 ["INT_ADD", "register:40f0:8", ["const:4c88c8:8", "const:4:8"]]
+ 004c88c8 ["CALL", null, ["callee:00c5a390:8"]]
- 004c88b8 bytes 12461e94
+ 004c88c8 bytes b2461e94
~~~


<a id="compare-0fdcaf8d4b527cb2969aa1aa85e9eb90"></a>

### [`004c8d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8d04.md) → [`004c8d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d14.md) _ZN5Botan4Pipe11process_msgERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5a0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0f0.md) [`00c5a100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a100.md) [`00c5a110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a110.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a380.md) [`00c5a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a390.md) [`00c5a3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c8d20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8d04.md#insn-004c8d20) · [`004c8d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8d04.md#insn-004c8d30)
- 新版 [`004c8d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d14.md#insn-004c8d30) · [`004c8d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d14.md#insn-004c8d40)

~~~diff
- 004c8d20 ["INT_ADD", "register:40f0:8", ["const:4c8d20:8", "const:4:8"]]
- 004c8d20 ["CALL", null, ["callee:00c5a380:8"]]
+ 004c8d30 ["INT_ADD", "register:40f0:8", ["const:4c8d30:8", "const:4:8"]]
+ 004c8d30 ["CALL", null, ["callee:00c5a380:8"]]
- 004c8d20 bytes f4441e94
+ 004c8d30 bytes 94451e94
- 004c8d30 ["INT_ADD", "register:40f0:8", ["const:4c8d30:8", "const:4:8"]]
- 004c8d30 ["CALL", null, ["callee:00c5a390:8"]]
+ 004c8d40 ["INT_ADD", "register:40f0:8", ["const:4c8d40:8", "const:4:8"]]
+ 004c8d40 ["CALL", null, ["callee:00c5a390:8"]]
- 004c8d30 bytes f4441e94
+ 004c8d40 bytes 94451e94
~~~


<a id="compare-0d323f77887003edcad7bd39910fba04"></a>

### [`004c8d48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8d48.md) → [`004c8d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d58.md) _ZN5Botan4Pipe11process_msgERKNSt6__ndk16vectorIhNS1_9allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5a0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0f0.md) [`00c5a100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a100.md) [`00c5a110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a110.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a380.md) [`00c5a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a390.md) [`00c5a3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c8d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8d48.md#insn-004c8d64) · [`004c8d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8d48.md#insn-004c8d74)
- 新版 [`004c8d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d58.md#insn-004c8d74) · [`004c8d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d58.md#insn-004c8d84)

~~~diff
- 004c8d64 ["INT_ADD", "register:40f0:8", ["const:4c8d64:8", "const:4:8"]]
- 004c8d64 ["CALL", null, ["callee:00c5a380:8"]]
+ 004c8d74 ["INT_ADD", "register:40f0:8", ["const:4c8d74:8", "const:4:8"]]
+ 004c8d74 ["CALL", null, ["callee:00c5a380:8"]]
- 004c8d64 bytes e3441e94
+ 004c8d74 bytes 83451e94
- 004c8d74 ["INT_ADD", "register:40f0:8", ["const:4c8d74:8", "const:4:8"]]
- 004c8d74 ["CALL", null, ["callee:00c5a390:8"]]
+ 004c8d84 ["INT_ADD", "register:40f0:8", ["const:4c8d84:8", "const:4:8"]]
+ 004c8d84 ["CALL", null, ["callee:00c5a390:8"]]
- 004c8d74 bytes e3441e94
+ 004c8d84 bytes 83451e94
~~~


<a id="compare-392cb090b755000375d837f8a045a36c"></a>

### [`004c8d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8d8c.md) → [`004c8d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d9c.md) _ZN5Botan4Pipe11process_msgERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5a0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0f0.md) [`00c5a100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a100.md) [`00c5a110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a110.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a380.md) [`00c5a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a390.md) [`00c5a3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c8db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8d8c.md#insn-004c8db8) · [`004c8dc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8d8c.md#insn-004c8dc8)
- 新版 [`004c8dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d9c.md#insn-004c8dc8) · [`004c8dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d9c.md#insn-004c8dd8)

~~~diff
- 004c8db8 ["INT_ADD", "register:40f0:8", ["const:4c8db8:8", "const:4:8"]]
- 004c8db8 ["CALL", null, ["callee:00c5a380:8"]]
+ 004c8dc8 ["INT_ADD", "register:40f0:8", ["const:4c8dc8:8", "const:4:8"]]
+ 004c8dc8 ["CALL", null, ["callee:00c5a380:8"]]
- 004c8db8 bytes ce441e94
+ 004c8dc8 bytes 6e451e94
- 004c8dc8 ["INT_ADD", "register:40f0:8", ["const:4c8dc8:8", "const:4:8"]]
- 004c8dc8 ["CALL", null, ["callee:00c5a390:8"]]
+ 004c8dd8 ["INT_ADD", "register:40f0:8", ["const:4c8dd8:8", "const:4:8"]]
+ 004c8dd8 ["CALL", null, ["callee:00c5a390:8"]]
- 004c8dc8 bytes ce441e94
+ 004c8dd8 bytes 6e451e94
~~~


<a id="compare-4526ad0618ac83407e0f1d93e1800e9a"></a>

### [`004c8de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8de0.md) → [`004c8df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8df0.md) _ZN5Botan4Pipe11process_msgERNS_10DataSourceE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5a0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0f0.md) [`00c5a110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a110.md) [`00c5a140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a140.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a380.md) [`00c5a3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3a0.md) [`00c5a3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c8df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8de0.md#insn-004c8df4) · [`004c8e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8de0.md#insn-004c8e00)
- 新版 [`004c8e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8df0.md#insn-004c8e04) · [`004c8e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8df0.md#insn-004c8e10)

~~~diff
- 004c8df4 ["INT_ADD", "register:40f0:8", ["const:4c8df4:8", "const:4:8"]]
- 004c8df4 ["CALL", null, ["callee:00c5a380:8"]]
+ 004c8e04 ["INT_ADD", "register:40f0:8", ["const:4c8e04:8", "const:4:8"]]
+ 004c8e04 ["CALL", null, ["callee:00c5a380:8"]]
- 004c8df4 bytes bf441e94
+ 004c8e04 bytes 5f451e94
- 004c8e00 ["INT_ADD", "register:40f0:8", ["const:4c8e00:8", "const:4:8"]]
- 004c8e00 ["CALL", null, ["callee:00c5a3d0:8"]]
+ 004c8e10 ["INT_ADD", "register:40f0:8", ["const:4c8e10:8", "const:4:8"]]
+ 004c8e10 ["CALL", null, ["callee:00c5a3d0:8"]]
- 004c8e00 bytes d0441e94
+ 004c8e10 bytes 70451e94
~~~


<a id="compare-c55167a10f51e802401ee6e308355121"></a>

### [`004c9c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9c90.md) → [`004c9ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9ca0.md) _ZN5Botan4Pipe5writeEh

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a100.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a390.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c9cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9c90.md#insn-004c9cb8) · [`004c9cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9c90.md#insn-004c9cdc)
- 新版 [`004c9cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9ca0.md#insn-004c9cc8) · [`004c9cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9ca0.md#insn-004c9cec)

~~~diff
- 004c9cb8 ["INT_ADD", "register:40f0:8", ["const:4c9cb8:8", "const:4:8"]]
- 004c9cb8 ["CALL", null, ["callee:00c5a390:8"]]
+ 004c9cc8 ["INT_ADD", "register:40f0:8", ["const:4c9cc8:8", "const:4:8"]]
+ 004c9cc8 ["CALL", null, ["callee:00c5a390:8"]]
- 004c9cb8 bytes 12411e94
+ 004c9cc8 bytes b2411e94
- 004c9cdc ["INT_ADD", "register:40f0:8", ["const:4c9cdc:8", "const:4:8"]]
- 004c9cdc ["CALL", null, ["callee:00c59210:8"]]
+ 004c9cec ["INT_ADD", "register:40f0:8", ["const:4c9cec:8", "const:4:8"]]
+ 004c9cec ["CALL", null, ["callee:00c59210:8"]]
- 004c9cdc bytes a93c1e94
+ 004c9cec bytes 493d1e94
~~~


<a id="compare-609eefb07a329eeb5d0afce89b4731cf"></a>

### [`004c9e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9e3c.md) → [`004c9e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9e4c.md) _ZN5Botan4Pipe8read_allEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c5a0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0e0.md) [`00c5a160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a160.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c5a370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a370.md) [`00c5a3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c9e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9e3c.md#insn-004c9e64) · [`004c9e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9e3c.md#insn-004c9e70) · [`004c9e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9e3c.md#insn-004c9e84)
- 新版 [`004c9e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9e4c.md#insn-004c9e74) · [`004c9e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9e4c.md#insn-004c9e80) · [`004c9e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9e4c.md#insn-004c9e94)

~~~diff
- 004c9e64 ["INT_ADD", "register:40f0:8", ["const:4c9e64:8", "const:4:8"]]
- 004c9e64 ["CALL", null, ["callee:00c5a370:8"]]
+ 004c9e74 ["INT_ADD", "register:40f0:8", ["const:4c9e74:8", "const:4:8"]]
+ 004c9e74 ["CALL", null, ["callee:00c5a370:8"]]
- 004c9e64 bytes 9f401e94
+ 004c9e74 bytes 3f411e94
- 004c9e70 ["INT_ADD", "register:40f0:8", ["const:4c9e70:8", "const:4:8"]]
- 004c9e70 ["CALL", null, ["callee:004b3878:8"]]
+ 004c9e80 ["INT_ADD", "register:40f0:8", ["const:4c9e80:8", "const:4:8"]]
+ 004c9e80 ["CALL", null, ["callee:004b3878:8"]]
- 004c9e70 bytes 7ea6ff97
+ 004c9e80 bytes 7ea6ff97
- 004c9e84 ["INT_ADD", "register:40f0:8", ["const:4c9e84:8", "const:4:8"]]
- 004c9e84 ["CALL", null, ["callee:00c5a3f0:8"]]
+ 004c9e94 ["INT_ADD", "register:40f0:8", ["const:4c9e94:8", "const:4:8"]]
+ 004c9e94 ["CALL", null, ["callee:00c5a3f0:8"]]
- 004c9e84 bytes b7401e94
+ 004c9e94 bytes 57411e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e075a0adb51cee56fee1feda465a0880"></a>

### [`004ca2e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca2e8.md) → [`004ca2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca2f8.md) _ZN5Botan4Pipe15check_availableEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5a370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a370.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ca300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca2e8.md#insn-004ca300)
- 新版 [`004ca310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca2f8.md#insn-004ca310)

~~~diff
- 004ca300 ["INT_ADD", "register:40f0:8", ["const:4ca300:8", "const:4:8"]]
- 004ca300 ["CALL", null, ["callee:00c5a370:8"]]
+ 004ca310 ["INT_ADD", "register:40f0:8", ["const:4ca310:8", "const:4:8"]]
+ 004ca310 ["CALL", null, ["callee:00c5a370:8"]]
- 004ca300 bytes 783f1e94
+ 004ca310 bytes 18401e94
~~~


<a id="compare-9a26548b3e01c9772a9d4a42a062d961"></a>

### [`004ca318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca318.md) → [`004ca328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca328.md) _ZN5Botan4Pipe19check_available_msgEmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5a370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a370.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ca32c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca318.md#insn-004ca32c)
- 新版 [`004ca33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca328.md#insn-004ca33c)

~~~diff
- 004ca32c ["INT_ADD", "register:40f0:8", ["const:4ca32c:8", "const:4:8"]]
- 004ca32c ["CALL", null, ["callee:00c5a370:8"]]
+ 004ca33c ["INT_ADD", "register:40f0:8", ["const:4ca33c:8", "const:4:8"]]
+ 004ca33c ["CALL", null, ["callee:00c5a370:8"]]
- 004ca32c bytes 6d3f1e94
+ 004ca33c bytes 0d401e94
~~~


<a id="compare-33d3e2efa08334f1a2d557f8c9c44697"></a>

### [`004caef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004caef4.md) → [`004caf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf04.md) FUN_004caf04

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004caf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004caef4.md#insn-004caf10) · [`004caf18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004caef4.md#insn-004caf18) · [`004caf20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004caef4.md#insn-004caf20)
- 新版 [`004caf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf04.md#insn-004caf20) · [`004caf28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf04.md#insn-004caf28) · [`004caf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf04.md#insn-004caf30)

~~~diff
- 004caf10 ["INT_ADD", "register:40f0:8", ["const:4caf10:8", "const:4:8"]]
- 004caf10 ["CALL", null, ["callee:00c59400:8"]]
+ 004caf20 ["INT_ADD", "register:40f0:8", ["const:4caf20:8", "const:4:8"]]
+ 004caf20 ["CALL", null, ["callee:00c59400:8"]]
- 004caf10 bytes 98381e94
+ 004caf20 bytes 38391e94
- 004caf18 ["INT_ADD", "register:40f0:8", ["const:4caf18:8", "const:4:8"]]
- 004caf18 ["CALL", null, ["callee:00c59190:8"]]
+ 004caf28 ["INT_ADD", "register:40f0:8", ["const:4caf28:8", "const:4:8"]]
+ 004caf28 ["CALL", null, ["callee:00c59190:8"]]
- 004caf18 bytes fa371e94
+ 004caf28 bytes 9a381e94
- 004caf20 ["INT_ADD", "register:40f0:8", ["const:4caf20:8", "const:4:8"]]
- 004caf20 ["CALL", null, ["callee:00c59400:8"]]
+ 004caf30 ["INT_ADD", "register:40f0:8", ["const:4caf30:8", "const:4:8"]]
+ 004caf30 ["CALL", null, ["callee:00c59400:8"]]
- 004caf20 bytes 94381e94
+ 004caf30 bytes 34391e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f265e17369c7c627cde4ca327638cbaa"></a>

### [`004caf48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004caf48.md) → [`004caf58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf58.md) FUN_004caf58

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004caf94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004caf48.md#insn-004caf94) · [`004cafa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004caf48.md#insn-004cafa8) · [`004cafb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004caf48.md#insn-004cafb0)
- 新版 [`004cafa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf58.md#insn-004cafa4) · [`004cafb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf58.md#insn-004cafb8) · [`004cafc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf58.md#insn-004cafc0)

~~~diff
- 004caf94 ["INT_ADD", "register:40f0:8", ["const:4caf94:8", "const:4:8"]]
- 004caf94 ["CALL", null, ["callee:00c55020:8"]]
+ 004cafa4 ["INT_ADD", "register:40f0:8", ["const:4cafa4:8", "const:4:8"]]
+ 004cafa4 ["CALL", null, ["callee:00c55020:8"]]
- 004caf94 bytes 7f271e94
+ 004cafa4 bytes 1f281e94
- 004cafa8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004cafa8 ["INT_ADD", "register:40f0:8", ["const:4cafa8:8", "const:4:8"]]
- 004cafa8 ["CALLIND", null, ["register:0:8"]]
+ 004cafb8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cafb8 ["INT_ADD", "register:40f0:8", ["const:4cafb8:8", "const:4:8"]]
+ 004cafb8 ["CALLIND", null, ["register:0:8"]]
- 004cafa8 bytes 00013fd6
+ 004cafb8 bytes 00013fd6
- 004cafb0 ["INT_ADD", "register:40f0:8", ["const:4cafb0:8", "const:4:8"]]
- 004cafb0 ["CALL", null, ["callee:00c591b0:8"]]
+ 004cafc0 ["INT_ADD", "register:40f0:8", ["const:4cafc0:8", "const:4:8"]]
+ 004cafc0 ["CALL", null, ["callee:00c591b0:8"]]
- 004cafb0 bytes dc371e94
+ 004cafc0 bytes 7c381e94
~~~


<a id="compare-5e8b0d1ef30b3d8f68214380a3fe6f62"></a>

### [`004cb2b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb2b4.md) → [`004cb2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb2c4.md) _ZN5Botan13Threaded_ForkD0Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5a1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a1c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a450.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cb2c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb2b4.md#insn-004cb2c4)
- 新版 [`004cb2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb2c4.md#insn-004cb2d4)

~~~diff
- 004cb2c4 ["INT_ADD", "register:40f0:8", ["const:4cb2c4:8", "const:4:8"]]
- 004cb2c4 ["CALL", null, ["callee:00c5a450:8"]]
+ 004cb2d4 ["INT_ADD", "register:40f0:8", ["const:4cb2d4:8", "const:4:8"]]
+ 004cb2d4 ["CALL", null, ["callee:00c5a450:8"]]
- 004cb2c4 bytes bf3b1e94
+ 004cb2d4 bytes 5f3c1e94
~~~


<a id="compare-6718dbc250cf6f3cb9a4a2e0de96343f"></a>

### [`004cb300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb300.md) → [`004cb310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb310.md) FUN_004cb310

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004cacd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004cacd0.md) · 呼出先 5件 [`00544d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00544/00544d10.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`004cace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004cace0.md) · 呼出先 5件 [`00544d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544d20.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cb344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb300.md#insn-004cb344) · [`004cb398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb300.md#insn-004cb398) · [`004cb3ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb300.md#insn-004cb3ac)
- 新版 [`004cb354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb310.md#insn-004cb354) · [`004cb3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb310.md#insn-004cb3a8) · [`004cb3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb310.md#insn-004cb3bc)

~~~diff
- 004cb344 ["INT_ADD", "register:40f0:8", ["const:4cb344:8", "const:4:8"]]
- 004cb344 ["CALL", null, ["callee:00c591c0:8"]]
+ 004cb354 ["INT_ADD", "register:40f0:8", ["const:4cb354:8", "const:4:8"]]
+ 004cb354 ["CALL", null, ["callee:00c591c0:8"]]
- 004cb344 bytes fb361e94
+ 004cb354 bytes 9b371e94
- 004cb398 ["INT_ADD", "register:40f0:8", ["const:4cb398:8", "const:4:8"]]
- 004cb398 ["CALL", null, ["callee:00c55020:8"]]
+ 004cb3a8 ["INT_ADD", "register:40f0:8", ["const:4cb3a8:8", "const:4:8"]]
+ 004cb3a8 ["CALL", null, ["callee:00c55020:8"]]
- 004cb398 bytes 7e261e94
+ 004cb3a8 bytes 1e271e94
- 004cb3ac ["COPY", "register:0:8", ["register:4040:8"]]
- 004cb3ac ["INT_ADD", "register:40f0:8", ["const:4cb3ac:8", "const:4:8"]]
- 004cb3ac ["CALLIND", null, ["register:0:8"]]
+ 004cb3bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cb3bc ["INT_ADD", "register:40f0:8", ["const:4cb3bc:8", "const:4:8"]]
+ 004cb3bc ["CALLIND", null, ["register:0:8"]]
- 004cb3ac bytes 00013fd6
+ 004cb3bc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-508e74fc9917e994a32b59ffa7f54309"></a>

### [`004cb408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb408.md) → [`004cb418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb418.md) _ZN5Botan13Threaded_Fork12thread_entryEPNS_6FilterE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004cacd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004cacd0.md) · 呼出先 5件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md) [`00c59520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59520.md)
- 新版 呼出元 1件 [`004cace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004cace0.md) · 呼出先 5件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cb450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb408.md#insn-004cb450) · [`004cb458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb408.md#insn-004cb458) · [`004cb46c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb408.md#insn-004cb46c)
- 新版 [`004cb460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb418.md#insn-004cb460) · [`004cb468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb418.md#insn-004cb468) · [`004cb47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb418.md#insn-004cb47c)

~~~diff
- 004cb450 ["INT_ADD", "register:40f0:8", ["const:4cb450:8", "const:4:8"]]
- 004cb450 ["CALL", null, ["callee:00c596b0:8"]]
+ 004cb460 ["INT_ADD", "register:40f0:8", ["const:4cb460:8", "const:4:8"]]
+ 004cb460 ["CALL", null, ["callee:00c596b0:8"]]
- 004cb450 bytes f4371e94
+ 004cb460 bytes 94381e94
- 004cb458 ["INT_ADD", "register:40f0:8", ["const:4cb458:8", "const:4:8"]]
- 004cb458 ["CALL", null, ["callee:00c59420:8"]]
+ 004cb468 ["INT_ADD", "register:40f0:8", ["const:4cb468:8", "const:4:8"]]
+ 004cb468 ["CALL", null, ["callee:00c59420:8"]]
- 004cb458 bytes 4e371e94
+ 004cb468 bytes ee371e94
- 004cb46c ["INT_ADD", "register:40f0:8", ["const:4cb46c:8", "const:4:8"]]
- 004cb46c ["CALL", null, ["callee:00c59410:8"]]
+ 004cb47c ["INT_ADD", "register:40f0:8", ["const:4cb47c:8", "const:4:8"]]
+ 004cb47c ["CALL", null, ["callee:00c59410:8"]]
- 004cb46c bytes 45371e94
+ 004cb47c bytes e5371e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb0d5d89c6e83a55e35d6fc6944b1f7d"></a>

### [`004cb660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb660.md) → [`004cb670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb670.md) FUN_004cb670

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cb67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb660.md#insn-004cb67c) · [`004cb69c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb660.md#insn-004cb69c)
- 新版 [`004cb68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb670.md#insn-004cb68c) · [`004cb6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb670.md#insn-004cb6ac)

~~~diff
- 004cb67c ["INT_ADD", "register:40f0:8", ["const:4cb67c:8", "const:4:8"]]
- 004cb67c ["CALL", null, ["callee:00c55020:8"]]
+ 004cb68c ["INT_ADD", "register:40f0:8", ["const:4cb68c:8", "const:4:8"]]
+ 004cb68c ["CALL", null, ["callee:00c55020:8"]]
- 004cb67c bytes c5251e94
+ 004cb68c bytes 65261e94
- 004cb69c ["COPY", "register:0:8", ["register:4040:8"]]
- 004cb69c ["INT_ADD", "register:40f0:8", ["const:4cb69c:8", "const:4:8"]]
- 004cb69c ["CALLIND", null, ["register:0:8"]]
+ 004cb6ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cb6ac ["INT_ADD", "register:40f0:8", ["const:4cb6ac:8", "const:4:8"]]
+ 004cb6ac ["CALLIND", null, ["register:0:8"]]
- 004cb69c bytes 00013fd6
+ 004cb6ac bytes 00013fd6
~~~


<a id="compare-095cf4ff0dd74a710cbcf2b69a3850e8"></a>

### [`004cb6b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb6b0.md) → [`004cb6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb6c0.md) _ZN5Botan13Threaded_Fork4sendEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5a1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a1d0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5a460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a460.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cb6e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb6b0.md#insn-004cb6e8) · [`004cb6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb6b0.md#insn-004cb6f8) · [`004cb8c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb6b0.md#insn-004cb8c8)
- 新版 [`004cb6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb6c0.md#insn-004cb6f8) · [`004cb708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb6c0.md#insn-004cb708) · [`004cb8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb6c0.md#insn-004cb8d8)

~~~diff
- 004cb6e8 ["INT_ADD", "register:40f0:8", ["const:4cb6e8:8", "const:4:8"]]
- 004cb6e8 ["CALL", null, ["callee:00c5a460:8"]]
+ 004cb6f8 ["INT_ADD", "register:40f0:8", ["const:4cb6f8:8", "const:4:8"]]
+ 004cb6f8 ["CALL", null, ["callee:00c5a460:8"]]
- 004cb6e8 bytes ba3a1e94
+ 004cb6f8 bytes 5a3b1e94
- 004cb6f8 ["INT_ADD", "register:40f0:8", ["const:4cb6f8:8", "const:4:8"]]
- 004cb6f8 ["CALL", null, ["callee:00c5a460:8"]]
+ 004cb708 ["INT_ADD", "register:40f0:8", ["const:4cb708:8", "const:4:8"]]
+ 004cb708 ["CALL", null, ["callee:00c5a460:8"]]
- 004cb6f8 bytes b63a1e94
+ 004cb708 bytes 563b1e94
- 004cb8c8 ["INT_ADD", "register:40f0:8", ["const:4cb8c8:8", "const:4:8"]]
- 004cb8c8 ["CALL", null, ["callee:0054085c:8"]]
+ 004cb8d8 ["INT_ADD", "register:40f0:8", ["const:4cb8d8:8", "const:4:8"]]
+ 004cb8d8 ["CALL", null, ["callee:0054085c:8"]]
- 004cb8c8 bytes e1d30194
+ 004cb8d8 bytes e1d30194
~~~


<a id="compare-a99051f51fe66cf368b7f762f83aa29c"></a>

### [`004cb920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb920.md) → [`004cb930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb930.md) _ZN5Botan13Threaded_Fork20thread_delegate_workEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a1d0.md) · 呼出先 6件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md) [`00c59520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59520.md)
- 新版 呼出元 1件 [`00c5a460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a460.md) · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cb964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb920.md#insn-004cb964) · [`004cb97c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb920.md#insn-004cb97c) · [`004cb99c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb920.md#insn-004cb99c)
- 新版 [`004cb974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb930.md#insn-004cb974) · [`004cb98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb930.md#insn-004cb98c) · [`004cb9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb930.md#insn-004cb9ac)

~~~diff
- 004cb964 ["INT_ADD", "register:40f0:8", ["const:4cb964:8", "const:4:8"]]
- 004cb964 ["CALL", null, ["callee:00c59410:8"]]
+ 004cb974 ["INT_ADD", "register:40f0:8", ["const:4cb974:8", "const:4:8"]]
+ 004cb974 ["CALL", null, ["callee:00c59410:8"]]
- 004cb964 bytes 07361e94
+ 004cb974 bytes a7361e94
- 004cb97c ["INT_ADD", "register:40f0:8", ["const:4cb97c:8", "const:4:8"]]
- 004cb97c ["CALL", null, ["callee:00c59420:8"]]
+ 004cb98c ["INT_ADD", "register:40f0:8", ["const:4cb98c:8", "const:4:8"]]
+ 004cb98c ["CALL", null, ["callee:00c59420:8"]]
- 004cb97c bytes 05361e94
+ 004cb98c bytes a5361e94
- 004cb99c ["INT_ADD", "register:40f0:8", ["const:4cb99c:8", "const:4:8"]]
- 004cb99c ["CALL", null, ["callee:00c59420:8"]]
+ 004cb9ac ["INT_ADD", "register:40f0:8", ["const:4cb9ac:8", "const:4:8"]]
+ 004cb9ac ["CALL", null, ["callee:00c59420:8"]]
- 004cb99c bytes fd351e94
+ 004cb9ac bytes 9d361e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a191598dc09d378eb1ecbf2413d360b7"></a>

### [`004cc1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc1e0.md) → [`004cc1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc1f0.md) _ZN5Botan12HashFunction9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) [`004cc3ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc3ac.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004cc3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc3bc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cc270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc1e0.md#insn-004cc270) · [`004cc280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc1e0.md#insn-004cc280) · [`004cc2bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc1e0.md#insn-004cc2bc)
- 新版 [`004cc280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc1f0.md#insn-004cc280) · [`004cc290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc1f0.md#insn-004cc290) · [`004cc2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc1f0.md#insn-004cc2cc)

~~~diff
- 004cc270 ["INT_ADD", "register:40f0:8", ["const:4cc270:8", "const:4:8"]]
- 004cc270 ["CALL", null, ["callee:004738b0:8"]]
+ 004cc280 ["INT_ADD", "register:40f0:8", ["const:4cc280:8", "const:4:8"]]
+ 004cc280 ["CALL", null, ["callee:004738b0:8"]]
- 004cc270 bytes 8c9dfe97
+ 004cc280 bytes 8c9dfe97
- 004cc280 ["INT_ADD", "register:40f0:8", ["const:4cc280:8", "const:4:8"]]
- 004cc280 ["CALL", null, ["callee:004cc3bc:8"]]
+ 004cc290 ["INT_ADD", "register:40f0:8", ["const:4cc290:8", "const:4:8"]]
+ 004cc290 ["CALL", null, ["callee:004cc3bc:8"]]
- 004cc280 bytes 4b000094
+ 004cc290 bytes 4b000094
- 004cc2bc ["INT_ADD", "register:40f0:8", ["const:4cc2bc:8", "const:4:8"]]
- 004cc2bc ["CALL", null, ["callee:00c591e0:8"]]
+ 004cc2cc ["INT_ADD", "register:40f0:8", ["const:4cc2cc:8", "const:4:8"]]
+ 004cc2cc ["CALL", null, ["callee:00c591e0:8"]]
- 004cc2bc bytes 25331e94
+ 004cc2cc bytes c5331e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5395bf7640adbbf18a332173f88a36d6"></a>

### [`004cc3ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc3ac.md) → [`004cc3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc3bc.md) FUN_004cc3bc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004cc1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc1e0.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e90.md)
- 新版 呼出元 1件 [`004cc1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc1f0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a120.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cc3fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc3ac.md#insn-004cc3fc) · [`004cc410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc3ac.md#insn-004cc410) · [`004cc42c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc3ac.md#insn-004cc42c)
- 新版 [`004cc40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc3bc.md#insn-004cc40c) · [`004cc420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc3bc.md#insn-004cc420) · [`004cc43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc3bc.md#insn-004cc43c)

~~~diff
- 004cc3fc ["INT_ADD", "register:40f0:8", ["const:4cc3fc:8", "const:4:8"]]
- 004cc3fc ["CALL", null, ["callee:005410ec:8"]]
+ 004cc40c ["INT_ADD", "register:40f0:8", ["const:4cc40c:8", "const:4:8"]]
+ 004cc40c ["CALL", null, ["callee:005410ec:8"]]
- 004cc3fc bytes 38d30194
+ 004cc40c bytes 38d30194
- 004cc410 ["COPY", "register:0:8", ["register:4040:8"]]
- 004cc410 ["INT_ADD", "register:40f0:8", ["const:4cc410:8", "const:4:8"]]
- 004cc410 ["CALLIND", null, ["register:0:8"]]
+ 004cc420 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cc420 ["INT_ADD", "register:40f0:8", ["const:4cc420:8", "const:4:8"]]
+ 004cc420 ["CALLIND", null, ["register:0:8"]]
- 004cc410 bytes 00013fd6
+ 004cc420 bytes 00013fd6
- 004cc42c ["INT_ADD", "register:40f0:8", ["const:4cc42c:8", "const:4:8"]]
- 004cc42c ["CALL", null, ["callee:00c5a120:8"]]
+ 004cc43c ["INT_ADD", "register:40f0:8", ["const:4cc43c:8", "const:4:8"]]
+ 004cc43c ["CALL", null, ["callee:00c5a120:8"]]
- 004cc42c bytes 99361e94
+ 004cc43c bytes 39371e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03f3cba07f2b459c21ae967caae935a4"></a>

### [`004cc4ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc4ec.md) → [`004cc4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc4fc.md) FUN_004cc4fc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004c0f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0f44.md) · 呼出先 3件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`004c0f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0f54.md) · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cc51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc4ec.md#insn-004cc51c) · [`004cc534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc4ec.md#insn-004cc534) · [`004cc550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc4ec.md#insn-004cc550)
- 新版 [`004cc52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc4fc.md#insn-004cc52c) · [`004cc544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc4fc.md#insn-004cc544) · [`004cc560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc4fc.md#insn-004cc560)

~~~diff
- 004cc51c ["INT_ADD", "register:40f0:8", ["const:4cc51c:8", "const:4:8"]]
- 004cc51c ["CALL", null, ["callee:00c591c0:8"]]
+ 004cc52c ["INT_ADD", "register:40f0:8", ["const:4cc52c:8", "const:4:8"]]
+ 004cc52c ["CALL", null, ["callee:00c591c0:8"]]
- 004cc51c bytes 85321e94
+ 004cc52c bytes 25331e94
- 004cc534 ["INT_ADD", "register:40f0:8", ["const:4cc534:8", "const:4:8"]]
- 004cc534 ["CALL", null, ["callee:00c59330:8"]]
+ 004cc544 ["INT_ADD", "register:40f0:8", ["const:4cc544:8", "const:4:8"]]
+ 004cc544 ["CALL", null, ["callee:00c59330:8"]]
- 004cc534 bytes db321e94
+ 004cc544 bytes 7b331e94
- 004cc550 ["INT_ADD", "register:40f0:8", ["const:4cc550:8", "const:4:8"]]
- 004cc550 ["CALL", null, ["callee:0049f79c:8"]]
+ 004cc560 ["INT_ADD", "register:40f0:8", ["const:4cc560:8", "const:4:8"]]
+ 004cc560 ["CALL", null, ["callee:0049f79c:8"]]
- 004cc550 bytes 8f4cff97
+ 004cc560 bytes 8f4cff97
~~~


<a id="compare-5bdc0629b2f5a92e85c143ed08485dca"></a>

### [`004ccabc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccabc.md) → [`004ccacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccacc.md) _ZN5Botan17hex_decode_lockedERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c59b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59b80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ccaf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccabc.md#insn-004ccaf8) · [`004ccb0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccabc.md#insn-004ccb0c) · [`004ccb24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccabc.md#insn-004ccb24)
- 新版 [`004ccb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccacc.md#insn-004ccb08) · [`004ccb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccacc.md#insn-004ccb1c) · [`004ccb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccacc.md#insn-004ccb34)

~~~diff
- 004ccaf8 ["INT_ADD", "register:40f0:8", ["const:4ccaf8:8", "const:4:8"]]
- 004ccaf8 ["CALL", null, ["callee:004b3878:8"]]
+ 004ccb08 ["INT_ADD", "register:40f0:8", ["const:4ccb08:8", "const:4:8"]]
+ 004ccb08 ["CALL", null, ["callee:004b3878:8"]]
- 004ccaf8 bytes 5c9bff97
+ 004ccb08 bytes 5c9bff97
- 004ccb0c ["INT_ADD", "register:40f0:8", ["const:4ccb0c:8", "const:4:8"]]
- 004ccb0c ["CALL", null, ["callee:00c59e10:8"]]
+ 004ccb1c ["INT_ADD", "register:40f0:8", ["const:4ccb1c:8", "const:4:8"]]
+ 004ccb1c ["CALL", null, ["callee:00c59e10:8"]]
- 004ccb0c bytes 1d341e94
+ 004ccb1c bytes bd341e94
- 004ccb24 ["INT_ADD", "register:40f0:8", ["const:4ccb24:8", "const:4:8"]]
- 004ccb24 ["CALL", null, ["callee:0054085c:8"]]
+ 004ccb34 ["INT_ADD", "register:40f0:8", ["const:4ccb34:8", "const:4:8"]]
+ 004ccb34 ["CALL", null, ["callee:0054085c:8"]]
- 004ccb24 bytes 4acf0194
+ 004ccb34 bytes 4acf0194
~~~


<a id="compare-65aa6f029a5ec48228f095e5101c84e4"></a>

### [`004ccb5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccb5c.md) → [`004ccb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccb6c.md) _ZN5Botan10hex_decodeEPKcmb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a1f0.md) · 呼出先 6件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c5a480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a480.md) · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ccb9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccb5c.md#insn-004ccb9c) · [`004ccbb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccb5c.md#insn-004ccbb8) · [`004ccbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccb5c.md#insn-004ccbd0)
- 新版 [`004ccbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccb6c.md#insn-004ccbac) · [`004ccbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccb6c.md#insn-004ccbc8) · [`004ccbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccb6c.md#insn-004ccbe0)

~~~diff
- 004ccb9c ["INT_ADD", "register:40f0:8", ["const:4ccb9c:8", "const:4:8"]]
- 004ccb9c ["CALL", null, ["callee:00c591c0:8"]]
+ 004ccbac ["INT_ADD", "register:40f0:8", ["const:4ccbac:8", "const:4:8"]]
+ 004ccbac ["CALL", null, ["callee:00c591c0:8"]]
- 004ccb9c bytes e5301e94
+ 004ccbac bytes 85311e94
- 004ccbb8 ["INT_ADD", "register:40f0:8", ["const:4ccbb8:8", "const:4:8"]]
- 004ccbb8 ["CALL", null, ["callee:00c593c0:8"]]
+ 004ccbc8 ["INT_ADD", "register:40f0:8", ["const:4ccbc8:8", "const:4:8"]]
+ 004ccbc8 ["CALL", null, ["callee:00c593c0:8"]]
- 004ccbb8 bytes 5e311e94
+ 004ccbc8 bytes fe311e94
- 004ccbd0 ["INT_ADD", "register:40f0:8", ["const:4ccbd0:8", "const:4:8"]]
- 004ccbd0 ["CALL", null, ["callee:00c59e10:8"]]
+ 004ccbe0 ["INT_ADD", "register:40f0:8", ["const:4ccbe0:8", "const:4:8"]]
+ 004ccbe0 ["CALL", null, ["callee:00c59e10:8"]]
- 004ccbd0 bytes ec331e94
+ 004ccbe0 bytes 8c341e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4bbbff776005456a8fe0d1862a18bb6"></a>

### [`004cd4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd4a0.md) → [`004cd4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd4b0.md) _ZN5Botan4HMAC5clearEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a220.md) · 呼出先 2件 [`00540ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540ed8.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c5a4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a4b0.md) · 呼出先 2件 [`00540ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540ee8.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cd4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd4a0.md#insn-004cd4bc) · [`004cd4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd4a0.md#insn-004cd4d4) · [`004cd4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd4a0.md#insn-004cd4e4)
- 新版 [`004cd4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd4b0.md#insn-004cd4cc) · [`004cd4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd4b0.md#insn-004cd4e4) · [`004cd4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd4b0.md#insn-004cd4f4)

~~~diff
- 004cd4bc ["COPY", "register:0:8", ["register:4040:8"]]
- 004cd4bc ["INT_ADD", "register:40f0:8", ["const:4cd4bc:8", "const:4:8"]]
- 004cd4bc ["CALLIND", null, ["register:0:8"]]
+ 004cd4cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cd4cc ["INT_ADD", "register:40f0:8", ["const:4cd4cc:8", "const:4:8"]]
+ 004cd4cc ["CALLIND", null, ["register:0:8"]]
- 004cd4bc bytes 00013fd6
+ 004cd4cc bytes 00013fd6
- 004cd4d4 ["INT_ADD", "register:40f0:8", ["const:4cd4d4:8", "const:4:8"]]
- 004cd4d4 ["CALL", null, ["callee:00c593c0:8"]]
+ 004cd4e4 ["INT_ADD", "register:40f0:8", ["const:4cd4e4:8", "const:4:8"]]
+ 004cd4e4 ["CALL", null, ["callee:00c593c0:8"]]
- 004cd4d4 bytes 172f1e94
+ 004cd4e4 bytes b72f1e94
- 004cd4e4 ["INT_ADD", "register:40f0:8", ["const:4cd4e4:8", "const:4:8"]]
- 004cd4e4 ["CALL", null, ["callee:00540ee8:8"]]
+ 004cd4f4 ["INT_ADD", "register:40f0:8", ["const:4cd4f4:8", "const:4:8"]]
+ 004cd4f4 ["CALL", null, ["callee:00540ee8:8"]]
- 004cd4e4 bytes 7dce0194
+ 004cd4f4 bytes 7dce0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-951ae8dad75446b4b4e6d611f1e22902"></a>

### [`004cd63c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd63c.md) → [`004cd64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd64c.md) _ZNK5Botan4HMAC5cloneEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5a240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cd650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd63c.md#insn-004cd650) · [`004cd668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd63c.md#insn-004cd668) · [`004cd674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd63c.md#insn-004cd674)
- 新版 [`004cd660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd64c.md#insn-004cd660) · [`004cd678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd64c.md#insn-004cd678) · [`004cd684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd64c.md#insn-004cd684)

~~~diff
- 004cd650 ["INT_ADD", "register:40f0:8", ["const:4cd650:8", "const:4:8"]]
- 004cd650 ["CALL", null, ["callee:00c591c0:8"]]
+ 004cd660 ["INT_ADD", "register:40f0:8", ["const:4cd660:8", "const:4:8"]]
+ 004cd660 ["CALL", null, ["callee:00c591c0:8"]]
- 004cd650 bytes 382e1e94
+ 004cd660 bytes d82e1e94
- 004cd668 ["COPY", "register:0:8", ["register:4048:8"]]
- 004cd668 ["INT_ADD", "register:40f0:8", ["const:4cd668:8", "const:4:8"]]
- 004cd668 ["CALLIND", null, ["register:0:8"]]
+ 004cd678 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004cd678 ["INT_ADD", "register:40f0:8", ["const:4cd678:8", "const:4:8"]]
+ 004cd678 ["CALLIND", null, ["register:0:8"]]
- 004cd668 bytes 20013fd6
+ 004cd678 bytes 20013fd6
- 004cd674 ["INT_ADD", "register:40f0:8", ["const:4cd674:8", "const:4:8"]]
- 004cd674 ["CALL", null, ["callee:00c5a4d0:8"]]
+ 004cd684 ["INT_ADD", "register:40f0:8", ["const:4cd684:8", "const:4:8"]]
+ 004cd684 ["CALL", null, ["callee:00c5a4d0:8"]]
- 004cd674 bytes f3321e94
+ 004cd684 bytes 93331e94
~~~


<a id="compare-4b0d10faa4bfd8ac8183ae6415051efc"></a>

### [`004cd85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd85c.md) → [`004cd86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd86c.md) _ZN5Botan3KDF6createERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a250.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59de0.md)
- 新版 呼出元 1件 [`00c5a4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a4e0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cd8a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd85c.md#insn-004cd8a4) · [`004cd8b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd85c.md#insn-004cd8b0) · [`004cd8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd85c.md#insn-004cd8c0)
- 新版 [`004cd8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd86c.md#insn-004cd8b4) · [`004cd8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd86c.md#insn-004cd8c0) · [`004cd8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd86c.md#insn-004cd8d0)

~~~diff
- 004cd8a4 ["INT_ADD", "register:40f0:8", ["const:4cd8a4:8", "const:4:8"]]
- 004cd8a4 ["CALL", null, ["callee:0043be90:8"]]
+ 004cd8b4 ["INT_ADD", "register:40f0:8", ["const:4cd8b4:8", "const:4:8"]]
+ 004cd8b4 ["CALL", null, ["callee:0043be90:8"]]
- 004cd8a4 bytes 77b9fd97
+ 004cd8b4 bytes 77b9fd97
- 004cd8b0 ["INT_ADD", "register:40f0:8", ["const:4cd8b0:8", "const:4:8"]]
- 004cd8b0 ["CALL", null, ["callee:00c5a070:8"]]
+ 004cd8c0 ["INT_ADD", "register:40f0:8", ["const:4cd8c0:8", "const:4:8"]]
+ 004cd8c0 ["CALL", null, ["callee:00c5a070:8"]]
- 004cd8b0 bytes 4c311e94
+ 004cd8c0 bytes ec311e94
- 004cd8c0 ["INT_ADD", "register:40f0:8", ["const:4cd8c0:8", "const:4:8"]]
- 004cd8c0 ["CALL", null, ["callee:00c591e0:8"]]
+ 004cd8d0 ["INT_ADD", "register:40f0:8", ["const:4cd8d0:8", "const:4:8"]]
+ 004cd8d0 ["CALL", null, ["callee:00c591e0:8"]]
- 004cd8c0 bytes a42d1e94
+ 004cd8d0 bytes 442e1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e02130d3e47785bd064b79369ce2aef8"></a>

### [`004cdae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdae8.md) → [`004cdaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdaf8.md) _ZN5Botan3KDF9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) [`004cdc08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdc08.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004cdc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdc18.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cdb34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdae8.md#insn-004cdb34) · [`004cdb44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdae8.md#insn-004cdb44) · [`004cdb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdae8.md#insn-004cdb80)
- 新版 [`004cdb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdaf8.md#insn-004cdb44) · [`004cdb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdaf8.md#insn-004cdb54) · [`004cdb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdaf8.md#insn-004cdb90)

~~~diff
- 004cdb34 ["INT_ADD", "register:40f0:8", ["const:4cdb34:8", "const:4:8"]]
- 004cdb34 ["CALL", null, ["callee:004738b0:8"]]
+ 004cdb44 ["INT_ADD", "register:40f0:8", ["const:4cdb44:8", "const:4:8"]]
+ 004cdb44 ["CALL", null, ["callee:004738b0:8"]]
- 004cdb34 bytes 5b97fe97
+ 004cdb44 bytes 5b97fe97
- 004cdb44 ["INT_ADD", "register:40f0:8", ["const:4cdb44:8", "const:4:8"]]
- 004cdb44 ["CALL", null, ["callee:004cdc18:8"]]
+ 004cdb54 ["INT_ADD", "register:40f0:8", ["const:4cdb54:8", "const:4:8"]]
+ 004cdb54 ["CALL", null, ["callee:004cdc18:8"]]
- 004cdb44 bytes 31000094
+ 004cdb54 bytes 31000094
- 004cdb80 ["INT_ADD", "register:40f0:8", ["const:4cdb80:8", "const:4:8"]]
- 004cdb80 ["CALL", null, ["callee:00c591e0:8"]]
+ 004cdb90 ["INT_ADD", "register:40f0:8", ["const:4cdb90:8", "const:4:8"]]
+ 004cdb90 ["CALL", null, ["callee:00c591e0:8"]]
- 004cdb80 bytes f42c1e94
+ 004cdb90 bytes 942d1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38af9c64d68f4d0560f2535fb98df7f3"></a>

### [`004cdc08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdc08.md) → [`004cdc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdc18.md) FUN_004cdc18

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004cdae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdae8.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a250.md)
- 新版 呼出元 1件 [`004cdaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdaf8.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a4e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cdc58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdc08.md#insn-004cdc58) · [`004cdc6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdc08.md#insn-004cdc6c) · [`004cdc84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdc08.md#insn-004cdc84)
- 新版 [`004cdc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdc18.md#insn-004cdc68) · [`004cdc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdc18.md#insn-004cdc7c) · [`004cdc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdc18.md#insn-004cdc94)

~~~diff
- 004cdc58 ["INT_ADD", "register:40f0:8", ["const:4cdc58:8", "const:4:8"]]
- 004cdc58 ["CALL", null, ["callee:005410ec:8"]]
+ 004cdc68 ["INT_ADD", "register:40f0:8", ["const:4cdc68:8", "const:4:8"]]
+ 004cdc68 ["CALL", null, ["callee:005410ec:8"]]
- 004cdc58 bytes 21cd0194
+ 004cdc68 bytes 21cd0194
- 004cdc6c ["COPY", "register:0:8", ["register:4040:8"]]
- 004cdc6c ["INT_ADD", "register:40f0:8", ["const:4cdc6c:8", "const:4:8"]]
- 004cdc6c ["CALLIND", null, ["register:0:8"]]
+ 004cdc7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cdc7c ["INT_ADD", "register:40f0:8", ["const:4cdc7c:8", "const:4:8"]]
+ 004cdc7c ["CALLIND", null, ["register:0:8"]]
- 004cdc6c bytes 00013fd6
+ 004cdc7c bytes 00013fd6
- 004cdc84 ["INT_ADD", "register:40f0:8", ["const:4cdc84:8", "const:4:8"]]
- 004cdc84 ["CALL", null, ["callee:00c5a4e0:8"]]
+ 004cdc94 ["INT_ADD", "register:40f0:8", ["const:4cdc94:8", "const:4:8"]]
+ 004cdc94 ["CALL", null, ["callee:00c5a4e0:8"]]
- 004cdc84 bytes 73311e94
+ 004cdc94 bytes 13321e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bcf3ba6d574d8032750337c036fa4844"></a>

### [`004ce3b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce3b0.md) → [`004ce3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce3c0.md) _ZNK5Botan16PK_Encryptor_EME18maximum_input_sizeEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ce3c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce3b0.md#insn-004ce3c4)
- 新版 [`004ce3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce3c0.md#insn-004ce3d4)

~~~diff
- 004ce3c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ce3c4 ["INT_ADD", "register:40f0:8", ["const:4ce3c4:8", "const:4:8"]]
- 004ce3c4 ["CALLIND", null, ["register:0:8"]]
+ 004ce3d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ce3d4 ["INT_ADD", "register:40f0:8", ["const:4ce3d4:8", "const:4:8"]]
+ 004ce3d4 ["CALLIND", null, ["register:0:8"]]
- 004ce3c4 bytes 00013fd6
+ 004ce3d4 bytes 00013fd6
~~~


<a id="compare-32dc924859b34fcdbf2bfd603a0aa16e"></a>

### [`004ce3d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce3d4.md) → [`004ce3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce3e4.md) _ZN5Botan7KeyPair27signature_consistency_checkERNS_21RandomNumberGeneratorERKNS_11Private_KeyERKNS_10Public_KeyERKNSt6__ndk112basic_stringIc

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a2c0.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a2d0.md) [`00c5a2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a2e0.md)
- 新版 呼出元 1件 [`00c5a550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a550.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a560.md) [`00c5a570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a570.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ce418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce3d4.md#insn-004ce418) · [`004ce428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce3d4.md#insn-004ce428) · [`004ce444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce3d4.md#insn-004ce444)
- 新版 [`004ce428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce3e4.md#insn-004ce428) · [`004ce438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce3e4.md#insn-004ce438) · [`004ce454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce3e4.md#insn-004ce454)

~~~diff
- 004ce418 ["INT_ADD", "register:40f0:8", ["const:4ce418:8", "const:4:8"]]
- 004ce418 ["CALL", null, ["callee:00c5a560:8"]]
+ 004ce428 ["INT_ADD", "register:40f0:8", ["const:4ce428:8", "const:4:8"]]
+ 004ce428 ["CALL", null, ["callee:00c5a560:8"]]
- 004ce418 bytes ae2f1e94
+ 004ce428 bytes 4e301e94
- 004ce428 ["INT_ADD", "register:40f0:8", ["const:4ce428:8", "const:4:8"]]
- 004ce428 ["CALL", null, ["callee:00c591e0:8"]]
+ 004ce438 ["INT_ADD", "register:40f0:8", ["const:4ce438:8", "const:4:8"]]
+ 004ce438 ["CALL", null, ["callee:00c591e0:8"]]
- 004ce428 bytes ca2a1e94
+ 004ce438 bytes 6a2b1e94
- 004ce444 ["INT_ADD", "register:40f0:8", ["const:4ce444:8", "const:4:8"]]
- 004ce444 ["CALL", null, ["callee:00c5a570:8"]]
+ 004ce454 ["INT_ADD", "register:40f0:8", ["const:4ce454:8", "const:4:8"]]
+ 004ce454 ["CALL", null, ["callee:00c5a570:8"]]
- 004ce444 bytes a72f1e94
+ 004ce454 bytes 47301e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5849cdef71a279d277b527cef204d9cd"></a>

### [`004ce62c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce62c.md) → [`004ce63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce63c.md) _ZN5Botan25MessageAuthenticationCode6createERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f30.md) · 呼出先 8件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59c30.md)
- 新版 呼出元 1件 [`00c5a1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1c0.md) · 呼出先 8件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ce678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce62c.md#insn-004ce678) · [`004ce684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce62c.md#insn-004ce684) · [`004ce694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce62c.md#insn-004ce694)
- 新版 [`004ce688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce63c.md#insn-004ce688) · [`004ce694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce63c.md#insn-004ce694) · [`004ce6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce63c.md#insn-004ce6a4)

~~~diff
- 004ce678 ["INT_ADD", "register:40f0:8", ["const:4ce678:8", "const:4:8"]]
- 004ce678 ["CALL", null, ["callee:0043be90:8"]]
+ 004ce688 ["INT_ADD", "register:40f0:8", ["const:4ce688:8", "const:4:8"]]
+ 004ce688 ["CALL", null, ["callee:0043be90:8"]]
- 004ce678 bytes 02b6fd97
+ 004ce688 bytes 02b6fd97
- 004ce684 ["INT_ADD", "register:40f0:8", ["const:4ce684:8", "const:4:8"]]
- 004ce684 ["CALL", null, ["callee:00c5a070:8"]]
+ 004ce694 ["INT_ADD", "register:40f0:8", ["const:4ce694:8", "const:4:8"]]
+ 004ce694 ["CALL", null, ["callee:00c5a070:8"]]
- 004ce684 bytes d72d1e94
+ 004ce694 bytes 772e1e94
- 004ce694 ["INT_ADD", "register:40f0:8", ["const:4ce694:8", "const:4:8"]]
- 004ce694 ["CALL", null, ["callee:00c591e0:8"]]
+ 004ce6a4 ["INT_ADD", "register:40f0:8", ["const:4ce6a4:8", "const:4:8"]]
+ 004ce6a4 ["CALL", null, ["callee:00c591e0:8"]]
- 004ce694 bytes 2f2a1e94
+ 004ce6a4 bytes cf2a1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfa486bb716f9523c36d9bd11ba9e61b"></a>

### [`004ce8e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce8e4.md) → [`004ce8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce8f4.md) _ZN5Botan25MessageAuthenticationCode9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) [`004cea48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004cea48.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004cea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cea58.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ce954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce8e4.md#insn-004ce954) · [`004ce964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce8e4.md#insn-004ce964) · [`004ce9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce8e4.md#insn-004ce9a0)
- 新版 [`004ce964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce8f4.md#insn-004ce964) · [`004ce974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce8f4.md#insn-004ce974) · [`004ce9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce8f4.md#insn-004ce9b0)

~~~diff
- 004ce954 ["INT_ADD", "register:40f0:8", ["const:4ce954:8", "const:4:8"]]
- 004ce954 ["CALL", null, ["callee:004738b0:8"]]
+ 004ce964 ["INT_ADD", "register:40f0:8", ["const:4ce964:8", "const:4:8"]]
+ 004ce964 ["CALL", null, ["callee:004738b0:8"]]
- 004ce954 bytes d393fe97
+ 004ce964 bytes d393fe97
- 004ce964 ["INT_ADD", "register:40f0:8", ["const:4ce964:8", "const:4:8"]]
- 004ce964 ["CALL", null, ["callee:004cea58:8"]]
+ 004ce974 ["INT_ADD", "register:40f0:8", ["const:4ce974:8", "const:4:8"]]
+ 004ce974 ["CALL", null, ["callee:004cea58:8"]]
- 004ce964 bytes 39000094
+ 004ce974 bytes 39000094
- 004ce9a0 ["INT_ADD", "register:40f0:8", ["const:4ce9a0:8", "const:4:8"]]
- 004ce9a0 ["CALL", null, ["callee:00c591e0:8"]]
+ 004ce9b0 ["INT_ADD", "register:40f0:8", ["const:4ce9b0:8", "const:4:8"]]
+ 004ce9b0 ["CALL", null, ["callee:00c591e0:8"]]
- 004ce9a0 bytes 6c291e94
+ 004ce9b0 bytes 0c2a1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ae8d3bc94bd23b5cc5d9792ad79d98f"></a>

### [`004cea48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004cea48.md) → [`004cea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cea58.md) FUN_004cea58

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004ce8e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004ce8e4.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f30.md)
- 新版 呼出元 1件 [`004ce8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce8f4.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cea98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004cea48.md#insn-004cea98) · [`004ceaac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004cea48.md#insn-004ceaac) · [`004ceac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004cea48.md#insn-004ceac8)
- 新版 [`004ceaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cea58.md#insn-004ceaa8) · [`004ceabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cea58.md#insn-004ceabc) · [`004cead8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cea58.md#insn-004cead8)

~~~diff
- 004cea98 ["INT_ADD", "register:40f0:8", ["const:4cea98:8", "const:4:8"]]
- 004cea98 ["CALL", null, ["callee:005410ec:8"]]
+ 004ceaa8 ["INT_ADD", "register:40f0:8", ["const:4ceaa8:8", "const:4:8"]]
+ 004ceaa8 ["CALL", null, ["callee:005410ec:8"]]
- 004cea98 bytes 91c90194
+ 004ceaa8 bytes 91c90194
- 004ceaac ["COPY", "register:0:8", ["register:4040:8"]]
- 004ceaac ["INT_ADD", "register:40f0:8", ["const:4ceaac:8", "const:4:8"]]
- 004ceaac ["CALLIND", null, ["register:0:8"]]
+ 004ceabc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ceabc ["INT_ADD", "register:40f0:8", ["const:4ceabc:8", "const:4:8"]]
+ 004ceabc ["CALLIND", null, ["register:0:8"]]
- 004ceaac bytes 00013fd6
+ 004ceabc bytes 00013fd6
- 004ceac8 ["INT_ADD", "register:40f0:8", ["const:4ceac8:8", "const:4:8"]]
- 004ceac8 ["CALL", null, ["callee:00c5a1c0:8"]]
+ 004cead8 ["INT_ADD", "register:40f0:8", ["const:4cead8:8", "const:4:8"]]
+ 004cead8 ["CALL", null, ["callee:00c5a1c0:8"]]
- 004ceac8 bytes 1a2d1e94
+ 004cead8 bytes ba2d1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e7566ad90f5048ec0d540de90936d34"></a>

### [`004cedd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004cedd8.md) → [`004cede8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cede8.md) _ZN5Botan3MD510compress_nEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cf7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004cedd8.md#insn-004cf7f0)
- 新版 [`004cf800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cede8.md#insn-004cf800)

~~~diff
- 004cf7f0 ["INT_ADD", "register:40f0:8", ["const:4cf7f0:8", "const:4:8"]]
- 004cf7f0 ["CALL", null, ["callee:00c59330:8"]]
+ 004cf800 ["INT_ADD", "register:40f0:8", ["const:4cf800:8", "const:4:8"]]
+ 004cf800 ["CALL", null, ["callee:00c59330:8"]]
- 004cf7f0 bytes 2c261e94
+ 004cf800 bytes cc261e94
~~~


<a id="compare-62208f35e87acd55bb4b3d93489af55c"></a>

### [`004cf854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf854.md) → [`004cf864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf864.md) _ZN5Botan3MD55clearEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cf878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf854.md#insn-004cf878) · [`004cf890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf854.md#insn-004cf890)
- 新版 [`004cf888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf864.md#insn-004cf888) · [`004cf8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf864.md#insn-004cf8a0)

~~~diff
- 004cf878 ["INT_ADD", "register:40f0:8", ["const:4cf878:8", "const:4:8"]]
- 004cf878 ["CALL", null, ["callee:00c593c0:8"]]
+ 004cf888 ["INT_ADD", "register:40f0:8", ["const:4cf888:8", "const:4:8"]]
+ 004cf888 ["CALL", null, ["callee:00c593c0:8"]]
- 004cf878 bytes 2e261e94
+ 004cf888 bytes ce261e94
- 004cf890 ["INT_ADD", "register:40f0:8", ["const:4cf890:8", "const:4:8"]]
- 004cf890 ["CALL", null, ["callee:00c593c0:8"]]
+ 004cf8a0 ["INT_ADD", "register:40f0:8", ["const:4cf8a0:8", "const:4:8"]]
+ 004cf8a0 ["CALL", null, ["callee:00c593c0:8"]]
- 004cf890 bytes 28261e94
+ 004cf8a0 bytes c8261e94
~~~


<a id="compare-af27e83c37bcf500256be0855a6294d0"></a>

### [`004cf8b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf8b0.md) → [`004cf8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf8c0.md) _ZN5Botan16MDx_HashFunction5clearEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cf8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf8b0.md#insn-004cf8d4)
- 新版 [`004cf8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf8c0.md#insn-004cf8e4)

~~~diff
- 004cf8d4 ["INT_ADD", "register:40f0:8", ["const:4cf8d4:8", "const:4:8"]]
- 004cf8d4 ["CALL", null, ["callee:00c593c0:8"]]
+ 004cf8e4 ["INT_ADD", "register:40f0:8", ["const:4cf8e4:8", "const:4:8"]]
+ 004cf8e4 ["CALL", null, ["callee:00c593c0:8"]]
- 004cf8d4 bytes 17261e94
+ 004cf8e4 bytes b7261e94
~~~


<a id="compare-236cc47af6fca0a88d4db0cc69edbc50"></a>

### [`004cf93c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf93c.md) → [`004cf94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf94c.md) _ZN5Botan16MDx_HashFunction8add_dataEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cf98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf93c.md#insn-004cf98c) · [`004cf9b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf93c.md#insn-004cf9b8) · [`004cfa0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf93c.md#insn-004cfa0c)
- 新版 [`004cf99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf94c.md#insn-004cf99c) · [`004cf9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf94c.md#insn-004cf9c8) · [`004cfa1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf94c.md#insn-004cfa1c)

~~~diff
- 004cf98c ["INT_ADD", "register:40f0:8", ["const:4cf98c:8", "const:4:8"]]
- 004cf98c ["CALL", null, ["callee:00c59270:8"]]
+ 004cf99c ["INT_ADD", "register:40f0:8", ["const:4cf99c:8", "const:4:8"]]
+ 004cf99c ["CALL", null, ["callee:00c59270:8"]]
- 004cf98c bytes 95251e94
+ 004cf99c bytes 35261e94
- 004cf9b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004cf9b8 ["INT_ADD", "register:40f0:8", ["const:4cf9b8:8", "const:4:8"]]
- 004cf9b8 ["CALLIND", null, ["register:0:8"]]
+ 004cf9c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cf9c8 ["INT_ADD", "register:40f0:8", ["const:4cf9c8:8", "const:4:8"]]
+ 004cf9c8 ["CALLIND", null, ["register:0:8"]]
- 004cf9b8 bytes 00013fd6
+ 004cf9c8 bytes 00013fd6
- 004cfa0c ["COPY", "register:0:8", ["register:4040:8"]]
- 004cfa0c ["INT_ADD", "register:40f0:8", ["const:4cfa0c:8", "const:4:8"]]
- 004cfa0c ["CALLIND", null, ["register:0:8"]]
+ 004cfa1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cfa1c ["INT_ADD", "register:40f0:8", ["const:4cfa1c:8", "const:4:8"]]
+ 004cfa1c ["CALLIND", null, ["register:0:8"]]
- 004cfa0c bytes 00013fd6
+ 004cfa1c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43c80846dd43ee02f0bc5310f4bafcac"></a>

### [`004cfa68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cfa68.md) → [`004cfa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfa78.md) _ZN5Botan16MDx_HashFunction12final_resultEPh

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cfaf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cfa68.md#insn-004cfaf4) · [`004cfb08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cfa68.md#insn-004cfb08) · [`004cfb24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cfa68.md#insn-004cfb24)
- 新版 [`004cfb04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfa78.md#insn-004cfb04) · [`004cfb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfa78.md#insn-004cfb18) · [`004cfb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfa78.md#insn-004cfb34)

~~~diff
- 004cfaf4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004cfaf4 ["INT_ADD", "register:40f0:8", ["const:4cfaf4:8", "const:4:8"]]
- 004cfaf4 ["CALLIND", null, ["register:0:8"]]
+ 004cfb04 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004cfb04 ["INT_ADD", "register:40f0:8", ["const:4cfb04:8", "const:4:8"]]
+ 004cfb04 ["CALLIND", null, ["register:0:8"]]
- 004cfaf4 bytes 20013fd6
+ 004cfb04 bytes 20013fd6
- 004cfb08 ["INT_ADD", "register:40f0:8", ["const:4cfb08:8", "const:4:8"]]
- 004cfb08 ["CALL", null, ["callee:00c593c0:8"]]
+ 004cfb18 ["INT_ADD", "register:40f0:8", ["const:4cfb18:8", "const:4:8"]]
+ 004cfb18 ["CALL", null, ["callee:00c593c0:8"]]
- 004cfb08 bytes 8a251e94
+ 004cfb18 bytes 2a261e94
- 004cfb24 ["COPY", "register:0:8", ["register:4040:8"]]
- 004cfb24 ["INT_ADD", "register:40f0:8", ["const:4cfb24:8", "const:4:8"]]
- 004cfb24 ["CALLIND", null, ["register:0:8"]]
+ 004cfb34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cfb34 ["INT_ADD", "register:40f0:8", ["const:4cfb34:8", "const:4:8"]]
+ 004cfb34 ["CALLIND", null, ["register:0:8"]]
- 004cfb24 bytes 00013fd6
+ 004cfb34 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bdcacc58dbe578c649913047710bade"></a>

### [`004d0128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d0128.md) → [`004d0138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0138.md) _ZNK5Botan13PKCS7_Padding11add_paddingERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054503c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/0054503c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054504c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/0054504c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d0194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d0128.md#insn-004d0194) · [`004d01c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d0128.md#insn-004d01c0)
- 新版 [`004d01a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0138.md#insn-004d01a4) · [`004d01d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0138.md#insn-004d01d0)

~~~diff
- 004d0194 ["INT_ADD", "register:40f0:8", ["const:4d0194:8", "const:4:8"]]
- 004d0194 ["CALL", null, ["callee:0054504c:8"]]
+ 004d01a4 ["INT_ADD", "register:40f0:8", ["const:4d01a4:8", "const:4:8"]]
+ 004d01a4 ["CALL", null, ["callee:0054504c:8"]]
- 004d0194 bytes aad30194
+ 004d01a4 bytes aad30194
- 004d01c0 ["INT_ADD", "register:40f0:8", ["const:4d01c0:8", "const:4:8"]]
- 004d01c0 ["CALL", null, ["callee:00c59210:8"]]
+ 004d01d0 ["INT_ADD", "register:40f0:8", ["const:4d01d0:8", "const:4:8"]]
+ 004d01d0 ["CALL", null, ["callee:00c59210:8"]]
- 004d01c0 bytes 70231e94
+ 004d01d0 bytes 10241e94
~~~


<a id="compare-370f89653ca0ead8c16a389c7334ea83"></a>

### [`004d05ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d05ec.md) → [`004d05fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d05fc.md) _ZNK5Botan17ANSI_X923_Padding11add_paddingERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00541504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/00541504.md) [`0054503c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/0054503c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00541514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541514.md) [`0054504c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/0054504c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d063c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d05ec.md#insn-004d063c) · [`004d0688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d05ec.md#insn-004d0688) · [`004d06b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d05ec.md#insn-004d06b4)
- 新版 [`004d064c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d05fc.md#insn-004d064c) · [`004d0698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d05fc.md#insn-004d0698) · [`004d06c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d05fc.md#insn-004d06c4)

~~~diff
- 004d063c ["INT_ADD", "register:40f0:8", ["const:4d063c:8", "const:4:8"]]
- 004d063c ["CALL", null, ["callee:00541514:8"]]
+ 004d064c ["INT_ADD", "register:40f0:8", ["const:4d064c:8", "const:4:8"]]
+ 004d064c ["CALL", null, ["callee:00541514:8"]]
- 004d063c bytes b2c30194
+ 004d064c bytes b2c30194
- 004d0688 ["INT_ADD", "register:40f0:8", ["const:4d0688:8", "const:4:8"]]
- 004d0688 ["CALL", null, ["callee:0054504c:8"]]
+ 004d0698 ["INT_ADD", "register:40f0:8", ["const:4d0698:8", "const:4:8"]]
+ 004d0698 ["CALL", null, ["callee:0054504c:8"]]
- 004d0688 bytes 6dd20194
+ 004d0698 bytes 6dd20194
- 004d06b4 ["INT_ADD", "register:40f0:8", ["const:4d06b4:8", "const:4:8"]]
- 004d06b4 ["CALL", null, ["callee:00c59210:8"]]
+ 004d06c4 ["INT_ADD", "register:40f0:8", ["const:4d06c4:8", "const:4:8"]]
+ 004d06c4 ["CALL", null, ["callee:00c59210:8"]]
- 004d06b4 bytes 33221e94
+ 004d06c4 bytes d3221e94
~~~


<a id="compare-373d46d7b862e0b4764c42cee21ef2a2"></a>

### [`004d0ab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d0ab4.md) → [`004d0ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0ac4.md) _ZNK5Botan19OneAndZeros_Padding11add_paddingERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00541504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/00541504.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00541514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541514.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d0b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d0ab4.md#insn-004d0b04) · [`004d0b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d0ab4.md#insn-004d0b58) · [`004d0b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d0ab4.md#insn-004d0b84)
- 新版 [`004d0b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0ac4.md#insn-004d0b14) · [`004d0b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0ac4.md#insn-004d0b68) · [`004d0b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0ac4.md#insn-004d0b94)

~~~diff
- 004d0b04 ["INT_ADD", "register:40f0:8", ["const:4d0b04:8", "const:4:8"]]
- 004d0b04 ["CALL", null, ["callee:00541514:8"]]
+ 004d0b14 ["INT_ADD", "register:40f0:8", ["const:4d0b14:8", "const:4:8"]]
+ 004d0b14 ["CALL", null, ["callee:00541514:8"]]
- 004d0b04 bytes 80c20194
+ 004d0b14 bytes 80c20194
- 004d0b58 ["INT_ADD", "register:40f0:8", ["const:4d0b58:8", "const:4:8"]]
- 004d0b58 ["CALL", null, ["callee:00541514:8"]]
+ 004d0b68 ["INT_ADD", "register:40f0:8", ["const:4d0b68:8", "const:4:8"]]
+ 004d0b68 ["CALL", null, ["callee:00541514:8"]]
- 004d0b58 bytes 6bc20194
+ 004d0b68 bytes 6bc20194
- 004d0b84 ["INT_ADD", "register:40f0:8", ["const:4d0b84:8", "const:4:8"]]
- 004d0b84 ["CALL", null, ["callee:00c59210:8"]]
+ 004d0b94 ["INT_ADD", "register:40f0:8", ["const:4d0b94:8", "const:4:8"]]
+ 004d0b94 ["CALL", null, ["callee:00c59210:8"]]
- 004d0b84 bytes ff201e94
+ 004d0b94 bytes 9f211e94
~~~


<a id="compare-8a5c1d30de17c8f12606d0967d31e7de"></a>

### [`004d0c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d0c2c.md) → [`004d0c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0c3c.md) _ZNK5Botan11ESP_Padding11add_paddingERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00541504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/00541504.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00541514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541514.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d0c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d0c2c.md#insn-004d0c6c) · [`004d0cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d0/004d0c2c.md#insn-004d0cbc)
- 新版 [`004d0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0c3c.md#insn-004d0c7c) · [`004d0ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0c3c.md#insn-004d0ccc)

~~~diff
- 004d0c6c ["INT_ADD", "register:40f0:8", ["const:4d0c6c:8", "const:4:8"]]
- 004d0c6c ["CALL", null, ["callee:00541514:8"]]
+ 004d0c7c ["INT_ADD", "register:40f0:8", ["const:4d0c7c:8", "const:4:8"]]
+ 004d0c7c ["CALL", null, ["callee:00541514:8"]]
- 004d0c6c bytes 26c20194
+ 004d0c7c bytes 26c20194
- 004d0cbc ["INT_ADD", "register:40f0:8", ["const:4d0cbc:8", "const:4:8"]]
- 004d0cbc ["CALL", null, ["callee:00c59210:8"]]
+ 004d0ccc ["INT_ADD", "register:40f0:8", ["const:4d0ccc:8", "const:4:8"]]
+ 004d0ccc ["CALL", null, ["callee:00c59210:8"]]
- 004d0cbc bytes b1201e94
+ 004d0ccc bytes 51211e94
~~~


<a id="compare-aa8a6f4698d550ab6a8bb4441041e545"></a>

### [`004d10d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d10d0.md) → [`004d10e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d10e0.md) _ZN5Botan12StreamCipher6createERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f00.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59de0.md)
- 新版 呼出元 1件 [`00c5a190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a190.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d1118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d10d0.md#insn-004d1118) · [`004d1124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d10d0.md#insn-004d1124) · [`004d1134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d10d0.md#insn-004d1134)
- 新版 [`004d1128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d10e0.md#insn-004d1128) · [`004d1134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d10e0.md#insn-004d1134) · [`004d1144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d10e0.md#insn-004d1144)

~~~diff
- 004d1118 ["INT_ADD", "register:40f0:8", ["const:4d1118:8", "const:4:8"]]
- 004d1118 ["CALL", null, ["callee:0043be90:8"]]
+ 004d1128 ["INT_ADD", "register:40f0:8", ["const:4d1128:8", "const:4:8"]]
+ 004d1128 ["CALL", null, ["callee:0043be90:8"]]
- 004d1118 bytes 5aabfd97
+ 004d1128 bytes 5aabfd97
- 004d1124 ["INT_ADD", "register:40f0:8", ["const:4d1124:8", "const:4:8"]]
- 004d1124 ["CALL", null, ["callee:00c5a070:8"]]
+ 004d1134 ["INT_ADD", "register:40f0:8", ["const:4d1134:8", "const:4:8"]]
+ 004d1134 ["CALL", null, ["callee:00c5a070:8"]]
- 004d1124 bytes 2f231e94
+ 004d1134 bytes cf231e94
- 004d1134 ["INT_ADD", "register:40f0:8", ["const:4d1134:8", "const:4:8"]]
- 004d1134 ["CALL", null, ["callee:00c591e0:8"]]
+ 004d1144 ["INT_ADD", "register:40f0:8", ["const:4d1144:8", "const:4:8"]]
+ 004d1144 ["CALL", null, ["callee:00c591e0:8"]]
- 004d1134 bytes 871f1e94
+ 004d1144 bytes 27201e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c68ef6baef38f235b5cc7949ab2d6cdf"></a>

### [`004d1fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1fa0.md) → [`004d1fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1fb0.md) _ZN5Botan11Cipher_Mode9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d2018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1fa0.md#insn-004d2018) · [`004d2028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1fa0.md#insn-004d2028) · [`004d2038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1fa0.md#insn-004d2038)
- 新版 [`004d2028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1fb0.md#insn-004d2028) · [`004d2038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1fb0.md#insn-004d2038) · [`004d2048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1fb0.md#insn-004d2048)

~~~diff
- 004d2018 ["INT_ADD", "register:40f0:8", ["const:4d2018:8", "const:4:8"]]
- 004d2018 ["CALL", null, ["callee:004738b0:8"]]
+ 004d2028 ["INT_ADD", "register:40f0:8", ["const:4d2028:8", "const:4:8"]]
+ 004d2028 ["CALL", null, ["callee:004738b0:8"]]
- 004d2018 bytes 2286fe97
+ 004d2028 bytes 2286fe97
- 004d2028 ["INT_ADD", "register:40f0:8", ["const:4d2028:8", "const:4:8"]]
- 004d2028 ["CALL", null, ["callee:00c591e0:8"]]
+ 004d2038 ["INT_ADD", "register:40f0:8", ["const:4d2038:8", "const:4:8"]]
+ 004d2038 ["CALL", null, ["callee:00c591e0:8"]]
- 004d2028 bytes ca1b1e94
+ 004d2038 bytes 6a1c1e94
- 004d2038 ["INT_ADD", "register:40f0:8", ["const:4d2038:8", "const:4:8"]]
- 004d2038 ["CALL", null, ["callee:00c591e0:8"]]
+ 004d2048 ["INT_ADD", "register:40f0:8", ["const:4d2048:8", "const:4:8"]]
+ 004d2048 ["CALL", null, ["callee:00c591e0:8"]]
- 004d2038 bytes c61b1e94
+ 004d2048 bytes 661c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a8c9d3ae9da8565b7faeeecd2eb6927"></a>

### [`004d71c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d71c8.md) → [`004d71d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md) FUN_004d71d8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`004b7f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7f70.md) [`004ba554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba554.md) [`004dba00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dba00.md) [`004dfa3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004dfa3c.md) [`004e0788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0788.md) · 呼出先 10件 [`004b9440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9440.md) [`004d22f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d2/004d22f0.md) [`004d26fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d2/004d26fc.md) [`004d2ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d2/004d2ef0.md) [`004d3ac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d3/004d3ac4.md)
- 新版 呼出元 5件 [`004b7f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7f80.md) [`004ba564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba564.md) [`004dba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dba10.md) [`004dfa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004dfa4c.md) [`004e0798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0798.md) · 呼出先 10件 [`004b9450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9450.md) [`004d2300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d2300.md) [`004d270c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d270c.md) [`004d2f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d2f00.md) [`004d3ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d3/004d3ad4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d7214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d71c8.md#insn-004d7214) · [`004d740c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d71c8.md#insn-004d740c)
- 新版 [`004d7224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md#insn-004d7224) · [`004d741c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md#insn-004d741c)

~~~diff
- 004d7214 ["INT_ADD", "register:40f0:8", ["const:4d7214:8", "const:4:8"]]
- 004d7214 ["CALL", null, ["callee:00c593c0:8"]]
+ 004d7224 ["INT_ADD", "register:40f0:8", ["const:4d7224:8", "const:4:8"]]
+ 004d7224 ["CALL", null, ["callee:00c593c0:8"]]
- 004d7214 bytes c7071e94
+ 004d7224 bytes 67081e94
- 004d740c ["INT_ADD", "register:40f0:8", ["const:4d740c:8", "const:4:8"]]
- 004d740c ["CALL", null, ["callee:004d762c:8"]]
+ 004d741c ["INT_ADD", "register:40f0:8", ["const:4d741c:8", "const:4:8"]]
+ 004d741c ["CALL", null, ["callee:004d762c:8"]]
- 004d740c bytes 84000094
+ 004d741c bytes 84000094
~~~


<a id="compare-2cab9c464e8c0bf3cf18c47112799b1d"></a>

### [`004d7474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7474.md) → [`004d7484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7484.md) FUN_004d7484

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`004d71c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d71c8.md) [`004d76f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d76f0.md) [`004d7a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7a24.md) [`004d7c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7c68.md) · 呼出先 1件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 4件 [`004d71d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md) [`004d7700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md) [`004d7a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7a34.md) [`004d7c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md) · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d74b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7474.md#insn-004d74b0)
- 新版 [`004d74c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7484.md#insn-004d74c0)

~~~diff
- 004d74b0 ["INT_ADD", "register:40f0:8", ["const:4d74b0:8", "const:4:8"]]
- 004d74b0 ["CALL", null, ["callee:00c593c0:8"]]
+ 004d74c0 ["INT_ADD", "register:40f0:8", ["const:4d74c0:8", "const:4:8"]]
+ 004d74c0 ["CALL", null, ["callee:00c593c0:8"]]
- 004d74b0 bytes 20071e94
+ 004d74c0 bytes c0071e94
~~~


<a id="compare-3ecb32fe82706d6cea9caef99b537f6f"></a>

### [`004d76f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d76f0.md) → [`004d7700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md) FUN_004d7700

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004d71c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d71c8.md) [`004d76f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d76f0.md) · 呼出先 11件 [`004b8b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8b14.md) [`004b8cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8cac.md) [`004b8ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8ecc.md) [`004d26fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d2/004d26fc.md) [`004d2ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d2/004d2ef0.md)
- 新版 呼出元 2件 [`004d71d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md) [`004d7700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md) · 呼出先 11件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b8cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md) [`004b8edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8edc.md) [`004d270c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d270c.md) [`004d2f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d2f00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d7748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d76f0.md#insn-004d7748) · [`004d7760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d76f0.md#insn-004d7760) · [`004d7778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d76f0.md#insn-004d7778)
- 新版 [`004d7758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md#insn-004d7758) · [`004d7770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md#insn-004d7770) · [`004d7788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md#insn-004d7788)

~~~diff
- 004d7748 ["INT_ADD", "register:40f0:8", ["const:4d7748:8", "const:4:8"]]
- 004d7748 ["CALL", null, ["callee:004b8b24:8"]]
+ 004d7758 ["INT_ADD", "register:40f0:8", ["const:4d7758:8", "const:4:8"]]
+ 004d7758 ["CALL", null, ["callee:004b8b24:8"]]
- 004d7748 bytes f384ff97
+ 004d7758 bytes f384ff97
- 004d7760 ["INT_ADD", "register:40f0:8", ["const:4d7760:8", "const:4:8"]]
- 004d7760 ["CALL", null, ["callee:004b8b24:8"]]
+ 004d7770 ["INT_ADD", "register:40f0:8", ["const:4d7770:8", "const:4:8"]]
+ 004d7770 ["CALL", null, ["callee:004b8b24:8"]]
- 004d7760 bytes ed84ff97
+ 004d7770 bytes ed84ff97
- 004d7778 ["INT_ADD", "register:40f0:8", ["const:4d7778:8", "const:4:8"]]
- 004d7778 ["CALL", null, ["callee:00c593c0:8"]]
+ 004d7788 ["INT_ADD", "register:40f0:8", ["const:4d7788:8", "const:4:8"]]
+ 004d7788 ["CALL", null, ["callee:00c593c0:8"]]
- 004d7778 bytes 6e061e94
+ 004d7788 bytes 0e071e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7a38c8b93b8681d21d5e10b93d7e8cd"></a>

### [`004d7c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7c68.md) → [`004d7c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md) FUN_004d7c78

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004d7a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7a24.md) [`004d7c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7c68.md) · 呼出先 11件 [`004b8b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8b14.md) [`004b8cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8cac.md) [`004b8ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8ecc.md) [`004d2478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d2/004d2478.md) [`004d2a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d2/004d2a74.md)
- 新版 呼出元 2件 [`004d7a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7a34.md) [`004d7c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md) · 呼出先 11件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b8cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md) [`004b8edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8edc.md) [`004d2488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d2488.md) [`004d2a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d2a84.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d7cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7c68.md#insn-004d7cbc) · [`004d7cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7c68.md#insn-004d7cd4) · [`004d7d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7c68.md#insn-004d7d44)
- 新版 [`004d7ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md#insn-004d7ccc) · [`004d7ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md#insn-004d7ce4) · [`004d7d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md#insn-004d7d54)

~~~diff
- 004d7cbc ["INT_ADD", "register:40f0:8", ["const:4d7cbc:8", "const:4:8"]]
- 004d7cbc ["CALL", null, ["callee:004b8b24:8"]]
+ 004d7ccc ["INT_ADD", "register:40f0:8", ["const:4d7ccc:8", "const:4:8"]]
+ 004d7ccc ["CALL", null, ["callee:004b8b24:8"]]
- 004d7cbc bytes 9683ff97
+ 004d7ccc bytes 9683ff97
- 004d7cd4 ["INT_ADD", "register:40f0:8", ["const:4d7cd4:8", "const:4:8"]]
- 004d7cd4 ["CALL", null, ["callee:00c593c0:8"]]
+ 004d7ce4 ["INT_ADD", "register:40f0:8", ["const:4d7ce4:8", "const:4:8"]]
+ 004d7ce4 ["CALL", null, ["callee:00c593c0:8"]]
- 004d7cd4 bytes 17051e94
+ 004d7ce4 bytes b7051e94
- 004d7d44 ["INT_ADD", "register:40f0:8", ["const:4d7d44:8", "const:4:8"]]
- 004d7d44 ["CALL", null, ["callee:004b8cbc:8"]]
+ 004d7d54 ["INT_ADD", "register:40f0:8", ["const:4d7d54:8", "const:4:8"]]
+ 004d7d54 ["CALL", null, ["callee:004b8cbc:8"]]
- 004d7d44 bytes da83ff97
+ 004d7d54 bytes da83ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a299fc4e1afa5acd676891257fad18a"></a>

### [`004d7ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7ecc.md) → [`004d7edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7edc.md) FUN_004d7edc

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004dfa3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004dfa3c.md) [`004e0788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0788.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 2件 [`004dfa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004dfa4c.md) [`004e0798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0798.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d812c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7ecc.md#insn-004d812c)
- 新版 [`004d813c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7edc.md#insn-004d813c)

~~~diff
- 004d812c ["INT_ADD", "register:40f0:8", ["const:4d812c:8", "const:4:8"]]
- 004d812c ["CALL", null, ["callee:00c59270:8"]]
+ 004d813c ["INT_ADD", "register:40f0:8", ["const:4d813c:8", "const:4:8"]]
+ 004d813c ["CALL", null, ["callee:00c59270:8"]]
- 004d812c bytes ad031e94
+ 004d813c bytes 4d041e94
~~~


<a id="compare-f9007258f15c27867ae35e30bc07b8b8"></a>

### [`004d9778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9778.md) → [`004d9788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9788.md) _ZN5Botan19generate_dsa_primesERNS_21RandomNumberGeneratorERNS_6BigIntES3_mm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c5a350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a350.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5a5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a5e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d97cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9778.md#insn-004d97cc) · [`004d97e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9778.md#insn-004d97e8) · [`004d9804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9778.md#insn-004d9804)
- 新版 [`004d97dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9788.md#insn-004d97dc) · [`004d97f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9788.md#insn-004d97f8) · [`004d9814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9788.md#insn-004d9814)

~~~diff
- 004d97cc ["INT_ADD", "register:40f0:8", ["const:4d97cc:8", "const:4:8"]]
- 004d97cc ["CALL", null, ["callee:00c591c0:8"]]
+ 004d97dc ["INT_ADD", "register:40f0:8", ["const:4d97dc:8", "const:4:8"]]
+ 004d97dc ["CALL", null, ["callee:00c591c0:8"]]
- 004d97cc bytes d9fd1d94
+ 004d97dc bytes 79fe1d94
- 004d97e8 ["INT_ADD", "register:40f0:8", ["const:4d97e8:8", "const:4:8"]]
- 004d97e8 ["CALL", null, ["callee:00c593c0:8"]]
+ 004d97f8 ["INT_ADD", "register:40f0:8", ["const:4d97f8:8", "const:4:8"]]
+ 004d97f8 ["CALL", null, ["callee:00c593c0:8"]]
- 004d97e8 bytes 52fe1d94
+ 004d97f8 bytes f2fe1d94
- 004d9804 ["COPY", "register:0:8", ["register:4040:8"]]
- 004d9804 ["INT_ADD", "register:40f0:8", ["const:4d9804:8", "const:4:8"]]
- 004d9804 ["CALLIND", null, ["register:0:8"]]
+ 004d9814 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004d9814 ["INT_ADD", "register:40f0:8", ["const:4d9814:8", "const:4:8"]]
+ 004d9814 ["CALLIND", null, ["register:0:8"]]
- 004d9804 bytes 00013fd6
+ 004d9814 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b08b9b7a56cb0e172810074ab7ec9d07"></a>

### [`004dc9e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dc/004dc9e8.md) → [`004dc9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dc9f8.md) _ZN5Botan29normalized_montgomery_inverseERKNS_6BigIntES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59b70.md) [`00c5a440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a440.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e00.md) [`00c5a6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a6d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004dca20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dc/004dc9e8.md#insn-004dca20) · [`004dca68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dc/004dc9e8.md#insn-004dca68)
- 新版 [`004dca30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dc9f8.md#insn-004dca30) · [`004dca78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dc9f8.md#insn-004dca78)

~~~diff
- 004dca20 ["INT_ADD", "register:40f0:8", ["const:4dca20:8", "const:4:8"]]
- 004dca20 ["CALL", null, ["callee:00c5a6d0:8"]]
+ 004dca30 ["INT_ADD", "register:40f0:8", ["const:4dca30:8", "const:4:8"]]
+ 004dca30 ["CALL", null, ["callee:00c5a6d0:8"]]
- 004dca20 bytes 88f61d94
+ 004dca30 bytes 28f71d94
- 004dca68 ["INT_ADD", "register:40f0:8", ["const:4dca68:8", "const:4:8"]]
- 004dca68 ["CALL", null, ["callee:00c59e00:8"]]
+ 004dca78 ["INT_ADD", "register:40f0:8", ["const:4dca78:8", "const:4:8"]]
+ 004dca78 ["CALL", null, ["callee:00c59e00:8"]]
- 004dca68 bytes 42f41d94
+ 004dca78 bytes e2f41d94
~~~


<a id="compare-d730f15fc6eda34e5ab7ec30ae170f08"></a>

### [`004ded7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004ded7c.md) → [`004ded8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004ded8c.md) _ZN5Botan9Power_ModaSERKS0_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004deda4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004ded7c.md#insn-004deda4) · [`004dedc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004ded7c.md#insn-004dedc0)
- 新版 [`004dedb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004ded8c.md#insn-004dedb4) · [`004dedd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004ded8c.md#insn-004dedd0)

~~~diff
- 004deda4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004deda4 ["INT_ADD", "register:40f0:8", ["const:4deda4:8", "const:4:8"]]
- 004deda4 ["CALLIND", null, ["register:0:8"]]
+ 004dedb4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004dedb4 ["INT_ADD", "register:40f0:8", ["const:4dedb4:8", "const:4:8"]]
+ 004dedb4 ["CALLIND", null, ["register:0:8"]]
- 004deda4 bytes 00013fd6
+ 004dedb4 bytes 00013fd6
- 004dedc0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004dedc0 ["INT_ADD", "register:40f0:8", ["const:4dedc0:8", "const:4:8"]]
- 004dedc0 ["CALLIND", null, ["register:0:8"]]
+ 004dedd0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004dedd0 ["INT_ADD", "register:40f0:8", ["const:4dedd0:8", "const:4:8"]]
+ 004dedd0 ["CALLIND", null, ["register:0:8"]]
- 004dedc0 bytes 20013fd6
+ 004dedd0 bytes 20013fd6
~~~


<a id="compare-6c0b4a168450f845da3372ba72214642"></a>

### [`004df264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df264.md) → [`004df274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df274.md) FUN_004df274

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00543a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543a3c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004df290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df264.md#insn-004df290)
- 新版 [`004df2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df274.md#insn-004df2a0)

~~~diff
- 004df290 ["INT_ADD", "register:40f0:8", ["const:4df290:8", "const:4:8"]]
- 004df290 ["CALL", null, ["callee:00543a4c:8"]]
+ 004df2a0 ["INT_ADD", "register:40f0:8", ["const:4df2a0:8", "const:4:8"]]
+ 004df2a0 ["CALL", null, ["callee:00543a4c:8"]]
- 004df290 bytes eb910194
+ 004df2a0 bytes eb910194
~~~


<a id="compare-3f9bcf0909d185ccf9a177a845daff9f"></a>

### [`004df980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df980.md) → [`004df990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df990.md) FUN_004df990

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00543a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543a3c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004df9ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df980.md#insn-004df9ac)
- 新版 [`004df9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df990.md#insn-004df9bc)

~~~diff
- 004df9ac ["INT_ADD", "register:40f0:8", ["const:4df9ac:8", "const:4:8"]]
- 004df9ac ["CALL", null, ["callee:00543a4c:8"]]
+ 004df9bc ["INT_ADD", "register:40f0:8", ["const:4df9bc:8", "const:4:8"]]
+ 004df9bc ["CALL", null, ["callee:00543a4c:8"]]
- 004df9ac bytes 24900194
+ 004df9bc bytes 24900194
~~~


<a id="compare-13b0f7979176c4fbbfc08f1006aedaf4"></a>

### [`004e2758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e2758.md) → [`004e2768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e2768.md) _ZN5Botan13pbes2_encryptERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS0_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004e27b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e27b4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e278c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e2758.md#insn-004e278c) · [`004e27b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e2758.md#insn-004e27b0)
- 新版 [`004e279c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e2768.md#insn-004e279c) · [`004e27c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e2768.md#insn-004e27c0)

~~~diff
- 004e278c ["INT_ADD", "register:40f0:8", ["const:4e278c:8", "const:4:8"]]
- 004e278c ["CALL", null, ["callee:004e27c4:8"]]
+ 004e279c ["INT_ADD", "register:40f0:8", ["const:4e279c:8", "const:4:8"]]
+ 004e279c ["CALL", null, ["callee:004e27c4:8"]]
- 004e278c bytes 0a000094
+ 004e279c bytes 0a000094
- 004e27b0 ["INT_ADD", "register:40f0:8", ["const:4e27b0:8", "const:4:8"]]
- 004e27b0 ["CALL", null, ["callee:00c59210:8"]]
+ 004e27c0 ["INT_ADD", "register:40f0:8", ["const:4e27c0:8", "const:4:8"]]
+ 004e27c0 ["CALL", null, ["callee:00c59210:8"]]
- 004e27b0 bytes f4d91d94
+ 004e27c0 bytes 94da1d94
~~~


<a id="compare-eb04fe28704e187647ff544d8ecec7de"></a>

### [`004e3758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e3/004e3758.md) → [`004e3768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e3768.md) _ZN5Botan18pbes2_encrypt_msecERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004e27b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e27b4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e3784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e3/004e3758.md#insn-004e3784) · [`004e37b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e3/004e3758.md#insn-004e37b4)
- 新版 [`004e3794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e3768.md#insn-004e3794) · [`004e37c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e3768.md#insn-004e37c4)

~~~diff
- 004e3784 ["INT_ADD", "register:40f0:8", ["const:4e3784:8", "const:4:8"]]
- 004e3784 ["CALL", null, ["callee:004e27c4:8"]]
+ 004e3794 ["INT_ADD", "register:40f0:8", ["const:4e3794:8", "const:4:8"]]
+ 004e3794 ["CALL", null, ["callee:004e27c4:8"]]
- 004e3784 bytes 0cfcff97
+ 004e3794 bytes 0cfcff97
- 004e37b4 ["INT_ADD", "register:40f0:8", ["const:4e37b4:8", "const:4:8"]]
- 004e37b4 ["CALL", null, ["callee:00c59210:8"]]
+ 004e37c4 ["INT_ADD", "register:40f0:8", ["const:4e37c4:8", "const:4:8"]]
+ 004e37c4 ["CALL", null, ["callee:00c59210:8"]]
- 004e37b4 bytes f3d51d94
+ 004e37c4 bytes 93d61d94
~~~


<a id="compare-fd41b8663d55bb1b712f4f1549d71ac4"></a>

### [`004e37b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e3/004e37b8.md) → [`004e37c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e37c8.md) FUN_004e37c8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e37d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e3/004e37b8.md#insn-004e37d4) · [`004e37e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e3/004e37b8.md#insn-004e37e4)
- 新版 [`004e37e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e37c8.md#insn-004e37e4) · [`004e37f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e37c8.md#insn-004e37f4)

~~~diff
- 004e37d4 ["INT_ADD", "register:40f0:8", ["const:4e37d4:8", "const:4:8"]]
- 004e37d4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004e37e4 ["INT_ADD", "register:40f0:8", ["const:4e37e4:8", "const:4:8"]]
+ 004e37e4 ["CALL", null, ["callee:00c591e0:8"]]
- 004e37d4 bytes dfd51d94
+ 004e37e4 bytes 7fd61d94
- 004e37e4 ["INT_ADD", "register:40f0:8", ["const:4e37e4:8", "const:4:8"]]
- 004e37e4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004e37f4 ["INT_ADD", "register:40f0:8", ["const:4e37f4:8", "const:4:8"]]
+ 004e37f4 ["CALL", null, ["callee:00c591e0:8"]]
- 004e37e4 bytes dbd51d94
+ 004e37f4 bytes 7bd61d94
~~~


<a id="compare-2406fe61bf92d6d96b7b43303ec5c126"></a>

### [`004e49b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e49b4.md) → [`004e49c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e49c4.md) _ZNK5Botan5PBKDF16pbkdf_iterationsEmRKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKhmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00c5a4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a4d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00c5a760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a760.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e49ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e49b4.md#insn-004e49ec) · [`004e4a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e49b4.md#insn-004e4a0c)
- 新版 [`004e49fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e49c4.md#insn-004e49fc) · [`004e4a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e49c4.md#insn-004e4a1c)

~~~diff
- 004e49ec ["INT_ADD", "register:40f0:8", ["const:4e49ec:8", "const:4:8"]]
- 004e49ec ["CALL", null, ["callee:004b3878:8"]]
+ 004e49fc ["INT_ADD", "register:40f0:8", ["const:4e49fc:8", "const:4:8"]]
+ 004e49fc ["CALL", null, ["callee:004b3878:8"]]
- 004e49ec bytes 9f3bff97
+ 004e49fc bytes 9f3bff97
- 004e4a0c ["INT_ADD", "register:40f0:8", ["const:4e4a0c:8", "const:4:8"]]
- 004e4a0c ["CALL", null, ["callee:00c5a760:8"]]
+ 004e4a1c ["INT_ADD", "register:40f0:8", ["const:4e4a1c:8", "const:4:8"]]
+ 004e4a1c ["CALL", null, ["callee:00c5a760:8"]]
- 004e4a0c bytes b1d61d94
+ 004e4a1c bytes 51d71d94
~~~


<a id="compare-7d579430badd0bef3c5db2e14437d9b2"></a>

### [`004e4f4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4f4c.md) → [`004e4f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4f5c.md) _ZN5Botan5PBKDF9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) [`004e50b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e50b0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004e50c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e50c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e4fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4f4c.md#insn-004e4fbc) · [`004e4fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4f4c.md#insn-004e4fcc) · [`004e5008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4f4c.md#insn-004e5008)
- 新版 [`004e4fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4f5c.md#insn-004e4fcc) · [`004e4fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4f5c.md#insn-004e4fdc) · [`004e5018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4f5c.md#insn-004e5018)

~~~diff
- 004e4fbc ["INT_ADD", "register:40f0:8", ["const:4e4fbc:8", "const:4:8"]]
- 004e4fbc ["CALL", null, ["callee:004738b0:8"]]
+ 004e4fcc ["INT_ADD", "register:40f0:8", ["const:4e4fcc:8", "const:4:8"]]
+ 004e4fcc ["CALL", null, ["callee:004738b0:8"]]
- 004e4fbc bytes 393afe97
+ 004e4fcc bytes 393afe97
- 004e4fcc ["INT_ADD", "register:40f0:8", ["const:4e4fcc:8", "const:4:8"]]
- 004e4fcc ["CALL", null, ["callee:004e50c0:8"]]
+ 004e4fdc ["INT_ADD", "register:40f0:8", ["const:4e4fdc:8", "const:4:8"]]
+ 004e4fdc ["CALL", null, ["callee:004e50c0:8"]]
- 004e4fcc bytes 39000094
+ 004e4fdc bytes 39000094
- 004e5008 ["INT_ADD", "register:40f0:8", ["const:4e5008:8", "const:4:8"]]
- 004e5008 ["CALL", null, ["callee:00c591e0:8"]]
+ 004e5018 ["INT_ADD", "register:40f0:8", ["const:4e5018:8", "const:4:8"]]
+ 004e5018 ["CALL", null, ["callee:00c591e0:8"]]
- 004e5008 bytes d2cf1d94
+ 004e5018 bytes 72d01d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1eb624453924ebb0b631c14dee13c7fe"></a>

### [`004e50b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e50b0.md) → [`004e50c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e50c0.md) FUN_004e50c0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004e4f4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4f4c.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a4c0.md)
- 新版 呼出元 1件 [`004e4f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4f5c.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e5100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e50b0.md#insn-004e5100) · [`004e5114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e50b0.md#insn-004e5114) · [`004e5130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e50b0.md#insn-004e5130)
- 新版 [`004e5110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e50c0.md#insn-004e5110) · [`004e5124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e50c0.md#insn-004e5124) · [`004e5140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e50c0.md#insn-004e5140)

~~~diff
- 004e5100 ["INT_ADD", "register:40f0:8", ["const:4e5100:8", "const:4:8"]]
- 004e5100 ["CALL", null, ["callee:005410ec:8"]]
+ 004e5110 ["INT_ADD", "register:40f0:8", ["const:4e5110:8", "const:4:8"]]
+ 004e5110 ["CALL", null, ["callee:005410ec:8"]]
- 004e5100 bytes f76f0194
+ 004e5110 bytes f76f0194
- 004e5114 ["COPY", "register:0:8", ["register:4040:8"]]
- 004e5114 ["INT_ADD", "register:40f0:8", ["const:4e5114:8", "const:4:8"]]
- 004e5114 ["CALLIND", null, ["register:0:8"]]
+ 004e5124 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004e5124 ["INT_ADD", "register:40f0:8", ["const:4e5124:8", "const:4:8"]]
+ 004e5124 ["CALLIND", null, ["register:0:8"]]
- 004e5114 bytes 00013fd6
+ 004e5124 bytes 00013fd6
- 004e5130 ["INT_ADD", "register:40f0:8", ["const:4e5130:8", "const:4:8"]]
- 004e5130 ["CALL", null, ["callee:00c5a750:8"]]
+ 004e5140 ["INT_ADD", "register:40f0:8", ["const:4e5140:8", "const:4:8"]]
+ 004e5140 ["CALL", null, ["callee:00c5a750:8"]]
- 004e5130 bytes e4d41d94
+ 004e5140 bytes 84d51d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d9fe7fa6a21beb058e415f24643f64e"></a>

### [`004e51f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e51f0.md) → [`004e5200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5200.md) _ZNK5Botan5PBKDF11pbkdf_timedEPhmRKNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPKhmNS2_6chrono8durationIxNS2_5ratioIL

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e5210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e51f0.md#insn-004e5210)
- 新版 [`004e5220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5200.md#insn-004e5220)

~~~diff
- 004e5210 ["COPY", "register:0:8", ["register:4040:8"]]
- 004e5210 ["INT_ADD", "register:40f0:8", ["const:4e5210:8", "const:4:8"]]
- 004e5210 ["CALLIND", null, ["register:0:8"]]
+ 004e5220 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004e5220 ["INT_ADD", "register:40f0:8", ["const:4e5220:8", "const:4:8"]]
+ 004e5220 ["CALLIND", null, ["register:0:8"]]
- 004e5210 bytes 00013fd6
+ 004e5220 bytes 00013fd6
~~~


<a id="compare-b978f9dba20ac9a67f4a70f1d3ab72f7"></a>

### [`004e53c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e53c8.md) → [`004e53d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e53d8.md) _ZNK5Botan5PBKDF11pbkdf_timedEmRKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKhmNS1_6chrono8durationIxNS1_5ratioILl1

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e5404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e53c8.md#insn-004e5404) · [`004e5430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e53c8.md#insn-004e5430)
- 新版 [`004e5414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e53d8.md#insn-004e5414) · [`004e5440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e53d8.md#insn-004e5440)

~~~diff
- 004e5404 ["INT_ADD", "register:40f0:8", ["const:4e5404:8", "const:4:8"]]
- 004e5404 ["CALL", null, ["callee:004b3878:8"]]
+ 004e5414 ["INT_ADD", "register:40f0:8", ["const:4e5414:8", "const:4:8"]]
+ 004e5414 ["CALL", null, ["callee:004b3878:8"]]
- 004e5404 bytes 1939ff97
+ 004e5414 bytes 1939ff97
- 004e5430 ["COPY", "register:0:8", ["register:4040:8"]]
- 004e5430 ["INT_ADD", "register:40f0:8", ["const:4e5430:8", "const:4:8"]]
- 004e5430 ["CALLIND", null, ["register:0:8"]]
+ 004e5440 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004e5440 ["INT_ADD", "register:40f0:8", ["const:4e5440:8", "const:4:8"]]
+ 004e5440 ["CALLIND", null, ["register:0:8"]]
- 004e5430 bytes 00013fd6
+ 004e5440 bytes 00013fd6
~~~


<a id="compare-b0393d7cbf213386f6261b2b4549c6d9"></a>

### [`004e7614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7614.md) → [`004e7624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7624.md) _ZN5Botan13hash_for_emsaERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a5e0.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59c30.md) [`00c59de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59de0.md)
- 新版 呼出元 1件 [`00c5a870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a870.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ec0.md) [`00c5a070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e765c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7614.md#insn-004e765c) · [`004e7668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7614.md#insn-004e7668) · [`004e7678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7614.md#insn-004e7678)
- 新版 [`004e766c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7624.md#insn-004e766c) · [`004e7678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7624.md#insn-004e7678) · [`004e7688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7624.md#insn-004e7688)

~~~diff
- 004e765c ["INT_ADD", "register:40f0:8", ["const:4e765c:8", "const:4:8"]]
- 004e765c ["CALL", null, ["callee:0043be90:8"]]
+ 004e766c ["INT_ADD", "register:40f0:8", ["const:4e766c:8", "const:4:8"]]
+ 004e766c ["CALL", null, ["callee:0043be90:8"]]
- 004e765c bytes 0952fd97
+ 004e766c bytes 0952fd97
- 004e7668 ["INT_ADD", "register:40f0:8", ["const:4e7668:8", "const:4:8"]]
- 004e7668 ["CALL", null, ["callee:00c5a070:8"]]
+ 004e7678 ["INT_ADD", "register:40f0:8", ["const:4e7678:8", "const:4:8"]]
+ 004e7678 ["CALL", null, ["callee:00c5a070:8"]]
- 004e7668 bytes dec91d94
+ 004e7678 bytes 7eca1d94
- 004e7678 ["INT_ADD", "register:40f0:8", ["const:4e7678:8", "const:4:8"]]
- 004e7678 ["CALL", null, ["callee:00c591e0:8"]]
+ 004e7688 ["INT_ADD", "register:40f0:8", ["const:4e7688:8", "const:4:8"]]
+ 004e7688 ["CALL", null, ["callee:00c591e0:8"]]
- 004e7678 bytes 36c61d94
+ 004e7688 bytes d6c61d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-474017e3af122ddc6cef9d0a5130740c"></a>

### [`004e77f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e77f4.md) → [`004e7804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7804.md) FUN_004e7804

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054f790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054f/0054f790.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00545538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/00545538.md) [`005457d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/005457d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0054f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f7a0.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00545548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545548.md) [`005457e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005457e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e7844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e77f4.md#insn-004e7844) · [`004e7874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e77f4.md#insn-004e7874) · [`004e7890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e77f4.md#insn-004e7890)
- 新版 [`004e7854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7804.md#insn-004e7854) · [`004e7884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7804.md#insn-004e7884) · [`004e78a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7804.md#insn-004e78a0)

~~~diff
- 004e7844 ["INT_ADD", "register:40f0:8", ["const:4e7844:8", "const:4:8"]]
- 004e7844 ["CALL", null, ["callee:0043bf14:8"]]
+ 004e7854 ["INT_ADD", "register:40f0:8", ["const:4e7854:8", "const:4:8"]]
+ 004e7854 ["CALL", null, ["callee:0043bf14:8"]]
- 004e7844 bytes b051fd97
+ 004e7854 bytes b051fd97
- 004e7874 ["INT_ADD", "register:40f0:8", ["const:4e7874:8", "const:4:8"]]
- 004e7874 ["CALL", null, ["callee:00545548:8"]]
+ 004e7884 ["INT_ADD", "register:40f0:8", ["const:4e7884:8", "const:4:8"]]
+ 004e7884 ["CALL", null, ["callee:00545548:8"]]
- 004e7874 bytes 31770194
+ 004e7884 bytes 31770194
- 004e7890 ["INT_ADD", "register:40f0:8", ["const:4e7890:8", "const:4:8"]]
- 004e7890 ["CALL", null, ["callee:005457e4:8"]]
+ 004e78a0 ["INT_ADD", "register:40f0:8", ["const:4e78a0:8", "const:4:8"]]
+ 004e78a0 ["CALL", null, ["callee:005457e4:8"]]
- 004e7890 bytes d1770194
+ 004e78a0 bytes d1770194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-591f384267b2bc64989628f9d3683cb7"></a>

### [`004e7910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7910.md) → [`004e7920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7920.md) FUN_004e7920

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e795c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7910.md#insn-004e795c) · [`004e796c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7910.md#insn-004e796c)
- 新版 [`004e796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7920.md#insn-004e796c) · [`004e797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7920.md#insn-004e797c)

~~~diff
- 004e795c ["INT_ADD", "register:40f0:8", ["const:4e795c:8", "const:4:8"]]
- 004e795c ["CALL", null, ["callee:00c591e0:8"]]
+ 004e796c ["INT_ADD", "register:40f0:8", ["const:4e796c:8", "const:4:8"]]
+ 004e796c ["CALL", null, ["callee:00c591e0:8"]]
- 004e795c bytes 7dc51d94
+ 004e796c bytes 1dc61d94
- 004e796c ["INT_ADD", "register:40f0:8", ["const:4e796c:8", "const:4:8"]]
- 004e796c ["CALL", null, ["callee:00c591e0:8"]]
+ 004e797c ["INT_ADD", "register:40f0:8", ["const:4e797c:8", "const:4:8"]]
+ 004e797c ["CALL", null, ["callee:00c591e0:8"]]
- 004e796c bytes 79c51d94
+ 004e797c bytes 19c61d94
~~~


<a id="compare-97e8cc5b894b6e29970e1543b15bbba3"></a>

### [`004e9088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e9/004e9088.md) → [`004e9098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9098.md) _ZN5Botan18create_private_keyERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS_21RandomNumberGeneratorES8_S8_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59890.md) [`00c5a650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a650.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b20.md) [`00c5a8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e9118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e9/004e9088.md#insn-004e9118) · [`004e912c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e9/004e9088.md#insn-004e912c) · [`004e9140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e9/004e9088.md#insn-004e9140)
- 新版 [`004e9128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9098.md#insn-004e9128) · [`004e913c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9098.md#insn-004e913c) · [`004e9150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9098.md#insn-004e9150)

~~~diff
- 004e9118 ["INT_ADD", "register:40f0:8", ["const:4e9118:8", "const:4:8"]]
- 004e9118 ["CALL", null, ["callee:00c59b20:8"]]
+ 004e9128 ["INT_ADD", "register:40f0:8", ["const:4e9128:8", "const:4:8"]]
+ 004e9128 ["CALL", null, ["callee:00c59b20:8"]]
- 004e9118 bytes dec11d94
+ 004e9128 bytes 7ec21d94
- 004e912c ["INT_ADD", "register:40f0:8", ["const:4e912c:8", "const:4:8"]]
- 004e912c ["CALL", null, ["callee:00c591c0:8"]]
+ 004e913c ["INT_ADD", "register:40f0:8", ["const:4e913c:8", "const:4:8"]]
+ 004e913c ["CALL", null, ["callee:00c591c0:8"]]
- 004e912c bytes 81bf1d94
+ 004e913c bytes 21c01d94
- 004e9140 ["INT_ADD", "register:40f0:8", ["const:4e9140:8", "const:4:8"]]
- 004e9140 ["CALL", null, ["callee:00c5a8e0:8"]]
+ 004e9150 ["INT_ADD", "register:40f0:8", ["const:4e9150:8", "const:4:8"]]
+ 004e9150 ["CALL", null, ["callee:00c5a8e0:8"]]
- 004e9140 bytes 44c51d94
+ 004e9150 bytes e4c51d94
~~~


<a id="compare-54ab77833321cfe9c684e3fb80ef08a3"></a>

### [`004e9d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e9/004e9d88.md) → [`004e9d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9d98.md) _ZN5Botan26probe_provider_private_keyERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS0_6vectorIS6_NS4_IS6_EEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e9e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e9/004e9d88.md#insn-004e9e2c) · [`004e9e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e9/004e9d88.md#insn-004e9e40)
- 新版 [`004e9e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9d98.md#insn-004e9e3c) · [`004e9e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9d98.md#insn-004e9e50)

~~~diff
- 004e9e2c ["INT_ADD", "register:40f0:8", ["const:4e9e2c:8", "const:4:8"]]
- 004e9e2c ["CALL", null, ["callee:0043be90:8"]]
+ 004e9e3c ["INT_ADD", "register:40f0:8", ["const:4e9e3c:8", "const:4:8"]]
+ 004e9e3c ["CALL", null, ["callee:0043be90:8"]]
- 004e9e2c bytes 1548fd97
+ 004e9e3c bytes 1548fd97
- 004e9e40 ["INT_ADD", "register:40f0:8", ["const:4e9e40:8", "const:4:8"]]
- 004e9e40 ["CALL", null, ["callee:005410ec:8"]]
+ 004e9e50 ["INT_ADD", "register:40f0:8", ["const:4e9e50:8", "const:4:8"]]
+ 004e9e50 ["CALL", null, ["callee:005410ec:8"]]
- 004e9e40 bytes a75c0194
+ 004e9e50 bytes a75c0194
~~~


<a id="compare-f50f3c25b10110086dc16827fcc9777d"></a>

### [`004ea370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea370.md) → [`004ea380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea380.md) _ZNK5Botan10Public_Key7get_oidEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59720.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ea3a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea370.md#insn-004ea3a4) · [`004ea3b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea370.md#insn-004ea3b0) · [`004ea3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea370.md#insn-004ea3c0)
- 新版 [`004ea3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea380.md#insn-004ea3b4) · [`004ea3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea380.md#insn-004ea3c0) · [`004ea3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea380.md#insn-004ea3d0)

~~~diff
- 004ea3a4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ea3a4 ["INT_ADD", "register:40f0:8", ["const:4ea3a4:8", "const:4:8"]]
- 004ea3a4 ["CALLIND", null, ["register:0:8"]]
+ 004ea3b4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ea3b4 ["INT_ADD", "register:40f0:8", ["const:4ea3b4:8", "const:4:8"]]
+ 004ea3b4 ["CALLIND", null, ["register:0:8"]]
- 004ea3a4 bytes 20013fd6
+ 004ea3b4 bytes 20013fd6
- 004ea3b0 ["INT_ADD", "register:40f0:8", ["const:4ea3b0:8", "const:4:8"]]
- 004ea3b0 ["CALL", null, ["callee:00c599b0:8"]]
+ 004ea3c0 ["INT_ADD", "register:40f0:8", ["const:4ea3c0:8", "const:4:8"]]
+ 004ea3c0 ["CALL", null, ["callee:00c599b0:8"]]
- 004ea3b0 bytes dcbc1d94
+ 004ea3c0 bytes 7cbd1d94
- 004ea3c0 ["INT_ADD", "register:40f0:8", ["const:4ea3c0:8", "const:4:8"]]
- 004ea3c0 ["CALL", null, ["callee:00c591e0:8"]]
+ 004ea3d0 ["INT_ADD", "register:40f0:8", ["const:4ea3d0:8", "const:4:8"]]
+ 004ea3d0 ["CALL", null, ["callee:00c591e0:8"]]
- 004ea3c0 bytes e4ba1d94
+ 004ea3d0 bytes 84bb1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf9df129f96ae01bd2f183b40da8949a"></a>

### [`004ea850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea850.md) → [`004ea860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea860.md) _ZNK5Botan10Public_Key18fingerprint_publicERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a660.md) [`00c5a670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a670.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a8f0.md) [`00c5a900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a900.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ea87c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea850.md#insn-004ea87c) · [`004ea890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea850.md#insn-004ea890) · [`004ea8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea850.md#insn-004ea8a0)
- 新版 [`004ea88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea860.md#insn-004ea88c) · [`004ea8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea860.md#insn-004ea8a0) · [`004ea8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea860.md#insn-004ea8b0)

~~~diff
- 004ea87c ["INT_ADD", "register:40f0:8", ["const:4ea87c:8", "const:4:8"]]
- 004ea87c ["CALL", null, ["callee:00c5a900:8"]]
+ 004ea88c ["INT_ADD", "register:40f0:8", ["const:4ea88c:8", "const:4:8"]]
+ 004ea88c ["CALL", null, ["callee:00c5a900:8"]]
- 004ea87c bytes 7dbf1d94
+ 004ea88c bytes 1dc01d94
- 004ea890 ["INT_ADD", "register:40f0:8", ["const:4ea890:8", "const:4:8"]]
- 004ea890 ["CALL", null, ["callee:00c5a8f0:8"]]
+ 004ea8a0 ["INT_ADD", "register:40f0:8", ["const:4ea8a0:8", "const:4:8"]]
+ 004ea8a0 ["CALL", null, ["callee:00c5a8f0:8"]]
- 004ea890 bytes 74bf1d94
+ 004ea8a0 bytes 14c01d94
- 004ea8a0 ["INT_ADD", "register:40f0:8", ["const:4ea8a0:8", "const:4:8"]]
- 004ea8a0 ["CALL", null, ["callee:00c591e0:8"]]
+ 004ea8b0 ["INT_ADD", "register:40f0:8", ["const:4ea8b0:8", "const:4:8"]]
+ 004ea8b0 ["CALL", null, ["callee:00c591e0:8"]]
- 004ea8a0 bytes acb91d94
+ 004ea8b0 bytes 4cba1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27418e53edabecdc0d4f851e68253d6f"></a>

### [`004ec5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ec5b8.md) → [`004ec5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec5c8.md) FUN_004ec5c8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d3b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3b78.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005d3b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ec5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ec5b8.md#insn-004ec5d4)
- 新版 [`004ec5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec5c8.md#insn-004ec5e4)

~~~diff
- 004ec5d4 ["INT_ADD", "register:40f0:8", ["const:4ec5d4:8", "const:4:8"]]
- 004ec5d4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004ec5e4 ["INT_ADD", "register:40f0:8", ["const:4ec5e4:8", "const:4:8"]]
+ 004ec5e4 ["CALL", null, ["callee:00c591e0:8"]]
- 004ec5d4 bytes 5fb21d94
+ 004ec5e4 bytes ffb21d94
~~~


<a id="compare-c5c46a8051e586492097a2ea9a2eba02"></a>

### [`004ecf44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ecf44.md) → [`004ecf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecf54.md) _ZN5Botan5PKCS88load_keyERNS_10DataSourceENSt6__ndk18functionIFNS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEvEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`004ed070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ecf88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ecf44.md#insn-004ecf88) · [`004ecfb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ecf44.md#insn-004ecfb4) · [`004ecfcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ecf44.md#insn-004ecfcc)
- 新版 [`004ecf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecf54.md#insn-004ecf98) · [`004ecfc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecf54.md#insn-004ecfc4) · [`004ecfdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecf54.md#insn-004ecfdc)

~~~diff
- 004ecf88 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ecf88 ["INT_ADD", "register:40f0:8", ["const:4ecf88:8", "const:4:8"]]
- 004ecf88 ["CALLIND", null, ["register:0:8"]]
+ 004ecf98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ecf98 ["INT_ADD", "register:40f0:8", ["const:4ecf98:8", "const:4:8"]]
+ 004ecf98 ["CALLIND", null, ["register:0:8"]]
- 004ecf88 bytes 00013fd6
+ 004ecf98 bytes 00013fd6
- 004ecfb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ecfb4 ["INT_ADD", "register:40f0:8", ["const:4ecfb4:8", "const:4:8"]]
- 004ecfb4 ["CALLIND", null, ["register:0:8"]]
+ 004ecfc4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ecfc4 ["INT_ADD", "register:40f0:8", ["const:4ecfc4:8", "const:4:8"]]
+ 004ecfc4 ["CALLIND", null, ["register:0:8"]]
- 004ecfb4 bytes 00013fd6
+ 004ecfc4 bytes 00013fd6
- 004ecfcc ["INT_ADD", "register:40f0:8", ["const:4ecfcc:8", "const:4:8"]]
- 004ecfcc ["CALL", null, ["callee:004ed080:8"]]
+ 004ecfdc ["INT_ADD", "register:40f0:8", ["const:4ecfdc:8", "const:4:8"]]
+ 004ecfdc ["CALL", null, ["callee:004ed080:8"]]
- 004ecfcc bytes 29000094
+ 004ecfdc bytes 29000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66184b625369f286c886ce9035e3261b"></a>

### [`004ee378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee378.md) → [`004ee388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee388.md) _ZN5Botan5PKCS88load_keyERNS_10DataSourceERNS_21RandomNumberGeneratorENSt6__ndk18functionIFNS5_12basic_stringIcNS5_11char_traitsIcEENS5_9all

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`004ed070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ee3b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee378.md#insn-004ee3b4) · [`004ee3d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee378.md#insn-004ee3d4) · [`004ee404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee378.md#insn-004ee404)
- 新版 [`004ee3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee388.md#insn-004ee3c4) · [`004ee3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee388.md#insn-004ee3e4) · [`004ee414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee388.md#insn-004ee414)

~~~diff
- 004ee3b4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ee3b4 ["INT_ADD", "register:40f0:8", ["const:4ee3b4:8", "const:4:8"]]
- 004ee3b4 ["CALLIND", null, ["register:0:8"]]
+ 004ee3c4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ee3c4 ["INT_ADD", "register:40f0:8", ["const:4ee3c4:8", "const:4:8"]]
+ 004ee3c4 ["CALLIND", null, ["register:0:8"]]
- 004ee3b4 bytes 20013fd6
+ 004ee3c4 bytes 20013fd6
- 004ee3d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ee3d4 ["INT_ADD", "register:40f0:8", ["const:4ee3d4:8", "const:4:8"]]
- 004ee3d4 ["CALLIND", null, ["register:0:8"]]
+ 004ee3e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ee3e4 ["INT_ADD", "register:40f0:8", ["const:4ee3e4:8", "const:4:8"]]
+ 004ee3e4 ["CALLIND", null, ["register:0:8"]]
- 004ee3d4 bytes 00013fd6
+ 004ee3e4 bytes 00013fd6
- 004ee404 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ee404 ["INT_ADD", "register:40f0:8", ["const:4ee404:8", "const:4:8"]]
- 004ee404 ["CALLIND", null, ["register:0:8"]]
+ 004ee414 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ee414 ["INT_ADD", "register:40f0:8", ["const:4ee414:8", "const:4:8"]]
+ 004ee414 ["CALLIND", null, ["register:0:8"]]
- 004ee404 bytes 00013fd6
+ 004ee414 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52a88a01ded1c15dd37b0288c00c873c"></a>

### [`004ee564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee564.md) → [`004ee574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee574.md) _ZN5Botan5PKCS88load_keyERNS_10DataSourceERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a6d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a960.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ee588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee564.md#insn-004ee588) · [`004ee5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee564.md#insn-004ee5b0)
- 新版 [`004ee598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee574.md#insn-004ee598) · [`004ee5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee574.md#insn-004ee5c0)

~~~diff
- 004ee588 ["INT_ADD", "register:40f0:8", ["const:4ee588:8", "const:4:8"]]
- 004ee588 ["CALL", null, ["callee:00c5a960:8"]]
+ 004ee598 ["INT_ADD", "register:40f0:8", ["const:4ee598:8", "const:4:8"]]
+ 004ee598 ["CALL", null, ["callee:00c5a960:8"]]
- 004ee588 bytes 52b01d94
+ 004ee598 bytes f2b01d94
- 004ee5b0 ["INT_ADD", "register:40f0:8", ["const:4ee5b0:8", "const:4:8"]]
- 004ee5b0 ["CALL", null, ["callee:00c59210:8"]]
+ 004ee5c0 ["INT_ADD", "register:40f0:8", ["const:4ee5c0:8", "const:4:8"]]
+ 004ee5c0 ["CALL", null, ["callee:00c59210:8"]]
- 004ee5b0 bytes 74aa1d94
+ 004ee5c0 bytes 14ab1d94
~~~


<a id="compare-3a8eb5e91c6ff2e8e15dc8f363f295b8"></a>

### [`004ee694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee694.md) → [`004ee6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee6a4.md) _ZN5Botan5PKCS88load_keyERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS_21RandomNumberGeneratorENS1_8functionIFS7_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`004ed070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a700.md) [`00c5a710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a710.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a990.md) [`00c5a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ee6c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee694.md#insn-004ee6c0) · [`004ee6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee694.md#insn-004ee6dc) · [`004ee70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee694.md#insn-004ee70c)
- 新版 [`004ee6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee6a4.md#insn-004ee6d0) · [`004ee6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee6a4.md#insn-004ee6ec) · [`004ee71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee6a4.md#insn-004ee71c)

~~~diff
- 004ee6c0 ["INT_ADD", "register:40f0:8", ["const:4ee6c0:8", "const:4:8"]]
- 004ee6c0 ["CALL", null, ["callee:00c5a990:8"]]
+ 004ee6d0 ["INT_ADD", "register:40f0:8", ["const:4ee6d0:8", "const:4:8"]]
+ 004ee6d0 ["CALL", null, ["callee:00c5a990:8"]]
- 004ee6c0 bytes 10b01d94
+ 004ee6d0 bytes b0b01d94
- 004ee6dc ["COPY", "register:0:8", ["register:4040:8"]]
- 004ee6dc ["INT_ADD", "register:40f0:8", ["const:4ee6dc:8", "const:4:8"]]
- 004ee6dc ["CALLIND", null, ["register:0:8"]]
+ 004ee6ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ee6ec ["INT_ADD", "register:40f0:8", ["const:4ee6ec:8", "const:4:8"]]
+ 004ee6ec ["CALLIND", null, ["register:0:8"]]
- 004ee6dc bytes 00013fd6
+ 004ee6ec bytes 00013fd6
- 004ee70c ["COPY", "register:0:8", ["register:4040:8"]]
- 004ee70c ["INT_ADD", "register:40f0:8", ["const:4ee70c:8", "const:4:8"]]
- 004ee70c ["CALLIND", null, ["register:0:8"]]
+ 004ee71c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ee71c ["INT_ADD", "register:40f0:8", ["const:4ee71c:8", "const:4:8"]]
+ 004ee71c ["CALLIND", null, ["register:0:8"]]
- 004ee70c bytes 00013fd6
+ 004ee71c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f2e05c7050fe38cb33bd12a016e1ab5"></a>

### [`004eeba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eeba8.md) → [`004eebb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eebb8.md) _ZN5Botan5PKCS88copy_keyERKNS_11Private_KeyERNS_21RandomNumberGeneratorE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a6f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a980.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004eebc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eeba8.md#insn-004eebc8) · [`004eebf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eeba8.md#insn-004eebf0)
- 新版 [`004eebd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eebb8.md#insn-004eebd8) · [`004eec00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eebb8.md#insn-004eec00)

~~~diff
- 004eebc8 ["INT_ADD", "register:40f0:8", ["const:4eebc8:8", "const:4:8"]]
- 004eebc8 ["CALL", null, ["callee:00c5a980:8"]]
+ 004eebd8 ["INT_ADD", "register:40f0:8", ["const:4eebd8:8", "const:4:8"]]
+ 004eebd8 ["CALL", null, ["callee:00c5a980:8"]]
- 004eebc8 bytes caae1d94
+ 004eebd8 bytes 6aaf1d94
- 004eebf0 ["INT_ADD", "register:40f0:8", ["const:4eebf0:8", "const:4:8"]]
- 004eebf0 ["CALL", null, ["callee:00c59210:8"]]
+ 004eec00 ["INT_ADD", "register:40f0:8", ["const:4eec00:8", "const:4:8"]]
+ 004eec00 ["CALL", null, ["callee:00c59210:8"]]
- 004eebf0 bytes e4a81d94
+ 004eec00 bytes 84a91d94
~~~


<a id="compare-32ab6694658964f323966388aa4a1706"></a>

### [`004ef29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef29c.md) → [`004ef2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef2ac.md) _ZN5Botan16PK_Encryptor_EMED0Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5a2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a2b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a540.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ef2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef29c.md#insn-004ef2ac)
- 新版 [`004ef2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef2ac.md#insn-004ef2bc)

~~~diff
- 004ef2ac ["INT_ADD", "register:40f0:8", ["const:4ef2ac:8", "const:4:8"]]
- 004ef2ac ["CALL", null, ["callee:00c5a540:8"]]
+ 004ef2bc ["INT_ADD", "register:40f0:8", ["const:4ef2bc:8", "const:4:8"]]
+ 004ef2bc ["CALL", null, ["callee:00c5a540:8"]]
- 004ef2ac bytes 01ac1d94
+ 004ef2bc bytes a1ac1d94
~~~


<a id="compare-c749bb82e099eaa91facbd7155cc3916"></a>

### [`004ef660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef660.md) → [`004ef670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef670.md) _ZN5Botan16PK_Decryptor_EMED0Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5a2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a2a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a530.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ef670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef660.md#insn-004ef670)
- 新版 [`004ef680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef670.md#insn-004ef680)

~~~diff
- 004ef670 ["INT_ADD", "register:40f0:8", ["const:4ef670:8", "const:4:8"]]
- 004ef670 ["CALL", null, ["callee:00c5a530:8"]]
+ 004ef680 ["INT_ADD", "register:40f0:8", ["const:4ef680:8", "const:4:8"]]
+ 004ef680 ["CALL", null, ["callee:00c5a530:8"]]
- 004ef670 bytes 0cab1d94
+ 004ef680 bytes acab1d94
~~~


<a id="compare-22186a495f666d0347d3fd0606be33a4"></a>

### [`004efdb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004efdb4.md) → [`004efdc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efdc4.md) _ZN5Botan16PK_Key_AgreementaSEOS0_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004efdec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004efdb4.md#insn-004efdec)
- 新版 [`004efdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efdc4.md#insn-004efdfc)

~~~diff
- 004efdec ["COPY", "register:0:8", ["register:4048:8"]]
- 004efdec ["INT_ADD", "register:40f0:8", ["const:4efdec:8", "const:4:8"]]
- 004efdec ["CALLIND", null, ["register:0:8"]]
+ 004efdfc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004efdfc ["INT_ADD", "register:40f0:8", ["const:4efdfc:8", "const:4:8"]]
+ 004efdfc ["CALLIND", null, ["register:0:8"]]
- 004efdec bytes 20013fd6
+ 004efdfc bytes 20013fd6
~~~


<a id="compare-ec6c9605f156f405645cee9889f1edcd"></a>

### [`004f0a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0a4c.md) → [`004f0a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0a5c.md) _ZN5Botan11PK_Verifier14verify_messageEPKhmS2_m

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a740.md) · 呼出先 1件 [`00c5a300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a300.md)
- 新版 呼出元 1件 [`00c5a9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9d0.md) · 呼出先 1件 [`00c5a590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a590.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f0a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0a4c.md#insn-004f0a74)
- 新版 [`004f0a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0a5c.md#insn-004f0a84)

~~~diff
- 004f0a74 ["COPY", "register:0:8", ["register:4040:8"]]
- 004f0a74 ["INT_ADD", "register:40f0:8", ["const:4f0a74:8", "const:4:8"]]
- 004f0a74 ["CALLIND", null, ["register:0:8"]]
+ 004f0a84 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f0a84 ["INT_ADD", "register:40f0:8", ["const:4f0a84:8", "const:4:8"]]
+ 004f0a84 ["CALLIND", null, ["register:0:8"]]
- 004f0a74 bytes 00013fd6
+ 004f0a84 bytes 00013fd6
~~~


<a id="compare-5c3b204d64efd405947d4ee98197e653"></a>

### [`004f0ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0ee0.md) → [`004f0ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ef0.md) FUN_004f0ef0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004f0aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0aa4.md) · 呼出先 6件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`004f0ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ab4.md) · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f0f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0ee0.md#insn-004f0f58) · [`004f0f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0ee0.md#insn-004f0f74) · [`004f0f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0ee0.md#insn-004f0f84)
- 新版 [`004f0f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ef0.md#insn-004f0f68) · [`004f0f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ef0.md#insn-004f0f84) · [`004f0f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ef0.md#insn-004f0f94)

~~~diff
- 004f0f58 ["INT_ADD", "register:40f0:8", ["const:4f0f58:8", "const:4:8"]]
- 004f0f58 ["CALL", null, ["callee:00c591c0:8"]]
+ 004f0f68 ["INT_ADD", "register:40f0:8", ["const:4f0f68:8", "const:4:8"]]
+ 004f0f68 ["CALL", null, ["callee:00c591c0:8"]]
- 004f0f58 bytes f69f1d94
+ 004f0f68 bytes 96a01d94
- 004f0f74 ["INT_ADD", "register:40f0:8", ["const:4f0f74:8", "const:4:8"]]
- 004f0f74 ["CALL", null, ["callee:00c593c0:8"]]
+ 004f0f84 ["INT_ADD", "register:40f0:8", ["const:4f0f84:8", "const:4:8"]]
+ 004f0f84 ["CALL", null, ["callee:00c593c0:8"]]
- 004f0f74 bytes 6fa01d94
+ 004f0f84 bytes 0fa11d94
- 004f0f84 ["INT_ADD", "register:40f0:8", ["const:4f0f84:8", "const:4:8"]]
- 004f0f84 ["CALL", null, ["callee:00c59330:8"]]
+ 004f0f94 ["INT_ADD", "register:40f0:8", ["const:4f0f94:8", "const:4:8"]]
+ 004f0f94 ["CALL", null, ["callee:00c59330:8"]]
- 004f0f84 bytes 47a01d94
+ 004f0f94 bytes e7a01d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f5b12eced82279ccb0a35f666f02c31"></a>

### [`004f1008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1008.md) → [`004f1018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1018.md) _ZN5Botan14if_work_factorEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c594e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594e0.md) [`00c5a750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59770.md) [`00c5a9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f1028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1008.md#insn-004f1028) · [`004f1040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1008.md#insn-004f1040)
- 新版 [`004f1038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1018.md#insn-004f1038) · [`004f1050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1018.md#insn-004f1050)

~~~diff
- 004f1028 ["INT_ADD", "register:40f0:8", ["const:4f1028:8", "const:4:8"]]
- 004f1028 ["CALL", null, ["callee:00c5a9e0:8"]]
+ 004f1038 ["INT_ADD", "register:40f0:8", ["const:4f1038:8", "const:4:8"]]
+ 004f1038 ["CALL", null, ["callee:00c5a9e0:8"]]
- 004f1028 bytes caa51d94
+ 004f1038 bytes 6aa61d94
- 004f1040 ["INT_ADD", "register:40f0:8", ["const:4f1040:8", "const:4:8"]]
- 004f1040 ["CALL", null, ["callee:00c59770:8"]]
+ 004f1050 ["INT_ADD", "register:40f0:8", ["const:4f1050:8", "const:4:8"]]
+ 004f1050 ["CALL", null, ["callee:00c59770:8"]]
- 004f1040 bytes 28a11d94
+ 004f1050 bytes c8a11d94
~~~


