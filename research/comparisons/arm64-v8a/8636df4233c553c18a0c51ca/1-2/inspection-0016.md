# v16.0.3 → v16.0.4 · 要調査の変更候補 (16)

[一覧の目次](README.md)

<a id="compare-56358692c63b89081135d4c3fed60c24"></a>

### [`0059b118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b118.md) → [`0059b128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b128.md) FUN_0059b128

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005995bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/005995bc.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005995cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005995cc.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059b134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b118.md#insn-0059b134) · [`0059b148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b118.md#insn-0059b148) · [`0059b15c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b118.md#insn-0059b15c)
- 新版 [`0059b144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b128.md#insn-0059b144) · [`0059b158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b128.md#insn-0059b158) · [`0059b16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b128.md#insn-0059b16c)

~~~diff
- 0059b134 ["INT_ADD", "register:40f0:8", ["const:59b134:8", "const:4:8"]]
- 0059b134 ["CALL", null, ["callee:00c591e0:8"]]
+ 0059b144 ["INT_ADD", "register:40f0:8", ["const:59b144:8", "const:4:8"]]
+ 0059b144 ["CALL", null, ["callee:00c591e0:8"]]
- 0059b134 bytes 87f71a94
+ 0059b144 bytes 27f81a94
- 0059b148 ["INT_ADD", "register:40f0:8", ["const:59b148:8", "const:4:8"]]
- 0059b148 ["CALL", null, ["callee:00c55020:8"]]
+ 0059b158 ["INT_ADD", "register:40f0:8", ["const:59b158:8", "const:4:8"]]
+ 0059b158 ["CALL", null, ["callee:00c55020:8"]]
- 0059b148 bytes 12e71a94
+ 0059b158 bytes b2e71a94
- 0059b15c ["COPY", "register:0:8", ["register:4040:8"]]
- 0059b15c ["INT_ADD", "register:40f0:8", ["const:59b15c:8", "const:4:8"]]
- 0059b15c ["CALLIND", null, ["register:0:8"]]
+ 0059b16c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059b16c ["INT_ADD", "register:40f0:8", ["const:59b16c:8", "const:4:8"]]
+ 0059b16c ["CALLIND", null, ["register:0:8"]]
- 0059b15c bytes 00013fd6
+ 0059b16c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c51b4db17b8ca8941e6b745b4240d76f"></a>

### [`0059b178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b178.md) → [`0059b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md) FUN_0059b188

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`0059728c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059728c.md) [`00599a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599a14.md) [`00599dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599dd4.md) [`00599fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599fd0.md) [`00796258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796258.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) [`00599a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599a24.md) [`00599de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599de4.md) [`00599fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599fe0.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059b1bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b178.md#insn-0059b1bc) · [`0059b1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b178.md#insn-0059b1d8) · [`0059b1fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b178.md#insn-0059b1fc)
- 新版 [`0059b1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md#insn-0059b1cc) · [`0059b1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md#insn-0059b1e8) · [`0059b20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md#insn-0059b20c)

~~~diff
- 0059b1bc ["COPY", "register:0:8", ["register:4048:8"]]
- 0059b1bc ["INT_ADD", "register:40f0:8", ["const:59b1bc:8", "const:4:8"]]
- 0059b1bc ["CALLIND", null, ["register:0:8"]]
+ 0059b1cc ["COPY", "register:0:8", ["register:4048:8"]]
+ 0059b1cc ["INT_ADD", "register:40f0:8", ["const:59b1cc:8", "const:4:8"]]
+ 0059b1cc ["CALLIND", null, ["register:0:8"]]
- 0059b1bc bytes 20013fd6
+ 0059b1cc bytes 20013fd6
- 0059b1d8 ["COPY", "register:0:8", ["register:4050:8"]]
- 0059b1d8 ["INT_ADD", "register:40f0:8", ["const:59b1d8:8", "const:4:8"]]
- 0059b1d8 ["CALLIND", null, ["register:0:8"]]
+ 0059b1e8 ["COPY", "register:0:8", ["register:4050:8"]]
+ 0059b1e8 ["INT_ADD", "register:40f0:8", ["const:59b1e8:8", "const:4:8"]]
+ 0059b1e8 ["CALLIND", null, ["register:0:8"]]
- 0059b1d8 bytes 40013fd6
+ 0059b1e8 bytes 40013fd6
- 0059b1fc ["INT_ADD", "register:40f0:8", ["const:59b1fc:8", "const:4:8"]]
- 0059b1fc ["CALL", null, ["callee:00c54ff0:8"]]
+ 0059b20c ["INT_ADD", "register:40f0:8", ["const:59b20c:8", "const:4:8"]]
+ 0059b20c ["CALL", null, ["callee:00c54ff0:8"]]
- 0059b1fc bytes d9e61a94
+ 0059b20c bytes 79e71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f86d17d5275361ee18c902cf26945b4b"></a>

### [`0059b6a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b6a0.md) → [`0059b6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b6b0.md) FUN_0059b6b0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00599b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599b64.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00599b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599b74.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059b6bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b6a0.md#insn-0059b6bc) · [`0059b6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b6a0.md#insn-0059b6dc)
- 新版 [`0059b6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b6b0.md#insn-0059b6cc) · [`0059b6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b6b0.md#insn-0059b6ec)

~~~diff
- 0059b6bc ["INT_ADD", "register:40f0:8", ["const:59b6bc:8", "const:4:8"]]
- 0059b6bc ["CALL", null, ["callee:00c55020:8"]]
+ 0059b6cc ["INT_ADD", "register:40f0:8", ["const:59b6cc:8", "const:4:8"]]
+ 0059b6cc ["CALL", null, ["callee:00c55020:8"]]
- 0059b6bc bytes b5e51a94
+ 0059b6cc bytes 55e61a94
- 0059b6dc ["COPY", "register:0:8", ["register:4040:8"]]
- 0059b6dc ["INT_ADD", "register:40f0:8", ["const:59b6dc:8", "const:4:8"]]
- 0059b6dc ["CALLIND", null, ["register:0:8"]]
+ 0059b6ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059b6ec ["INT_ADD", "register:40f0:8", ["const:59b6ec:8", "const:4:8"]]
+ 0059b6ec ["CALLIND", null, ["register:0:8"]]
- 0059b6dc bytes 00013fd6
+ 0059b6ec bytes 00013fd6
~~~


<a id="compare-bc6fc03e63380918ce6daec5e2f1f85a"></a>

### [`0059b6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b6f0.md) → [`0059b700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b700.md) FUN_0059b700

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00599b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599b64.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00599b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599b74.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059b710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b6f0.md#insn-0059b710) · [`0059b724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b6f0.md#insn-0059b724) · [`0059b72c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b6f0.md#insn-0059b72c)
- 新版 [`0059b720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b700.md#insn-0059b720) · [`0059b734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b700.md#insn-0059b734) · [`0059b73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b700.md#insn-0059b73c)

~~~diff
- 0059b710 ["INT_ADD", "register:40f0:8", ["const:59b710:8", "const:4:8"]]
- 0059b710 ["CALL", null, ["callee:00c55020:8"]]
+ 0059b720 ["INT_ADD", "register:40f0:8", ["const:59b720:8", "const:4:8"]]
+ 0059b720 ["CALL", null, ["callee:00c55020:8"]]
- 0059b710 bytes a0e51a94
+ 0059b720 bytes 40e61a94
- 0059b724 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059b724 ["INT_ADD", "register:40f0:8", ["const:59b724:8", "const:4:8"]]
- 0059b724 ["CALLIND", null, ["register:0:8"]]
+ 0059b734 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059b734 ["INT_ADD", "register:40f0:8", ["const:59b734:8", "const:4:8"]]
+ 0059b734 ["CALLIND", null, ["register:0:8"]]
- 0059b724 bytes 00013fd6
+ 0059b734 bytes 00013fd6
- 0059b72c ["INT_ADD", "register:40f0:8", ["const:59b72c:8", "const:4:8"]]
- 0059b72c ["CALL", null, ["callee:00c591b0:8"]]
+ 0059b73c ["INT_ADD", "register:40f0:8", ["const:59b73c:8", "const:4:8"]]
+ 0059b73c ["CALL", null, ["callee:00c591b0:8"]]
- 0059b72c bytes fdf51a94
+ 0059b73c bytes 9df61a94
~~~


<a id="compare-a98b89e4d42945bfcb7dfec8b67c7b2a"></a>

### [`0059d754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059d/0059d754.md) → [`0059d764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d764.md) FUN_0059d764

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00451afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00451/00451afc.md) [`0059c2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059c/0059c2a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059d780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059d/0059d754.md#insn-0059d780) · [`0059d7b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059d/0059d754.md#insn-0059d7b0) · [`0059d7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059d/0059d754.md#insn-0059d7c0)
- 新版 [`0059d790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d764.md#insn-0059d790) · [`0059d7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d764.md#insn-0059d7c0) · [`0059d7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d764.md#insn-0059d7d0)

~~~diff
- 0059d780 ["INT_ADD", "register:40f0:8", ["const:59d780:8", "const:4:8"]]
- 0059d780 ["CALL", null, ["callee:0059c2b4:8"]]
+ 0059d790 ["INT_ADD", "register:40f0:8", ["const:59d790:8", "const:4:8"]]
+ 0059d790 ["CALL", null, ["callee:0059c2b4:8"]]
- 0059d780 bytes c9faff97
+ 0059d790 bytes c9faff97
- 0059d7b0 ["INT_ADD", "register:40f0:8", ["const:59d7b0:8", "const:4:8"]]
- 0059d7b0 ["CALL", null, ["callee:00451b0c:8"]]
+ 0059d7c0 ["INT_ADD", "register:40f0:8", ["const:59d7c0:8", "const:4:8"]]
+ 0059d7c0 ["CALL", null, ["callee:00451b0c:8"]]
- 0059d7b0 bytes d3d0fa97
+ 0059d7c0 bytes d3d0fa97
- 0059d7c0 ["INT_ADD", "register:40f0:8", ["const:59d7c0:8", "const:4:8"]]
- 0059d7c0 ["CALL", null, ["callee:00c591e0:8"]]
+ 0059d7d0 ["INT_ADD", "register:40f0:8", ["const:59d7d0:8", "const:4:8"]]
+ 0059d7d0 ["CALL", null, ["callee:00c591e0:8"]]
- 0059d7c0 bytes e4ed1a94
+ 0059d7d0 bytes 84ee1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a08580ddec2cdc4215fa0cc7c87cdf78"></a>

### [`0059ef5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059e/0059ef5c.md) → [`0059ef6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ef6c.md) FUN_0059ef6c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00451afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00451/00451afc.md) [`0059c2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059c/0059c2a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059e/0059ef5c.md#insn-0059ef88) · [`0059efbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059e/0059ef5c.md#insn-0059efbc) · [`0059efcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059e/0059ef5c.md#insn-0059efcc)
- 新版 [`0059ef98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ef6c.md#insn-0059ef98) · [`0059efcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ef6c.md#insn-0059efcc) · [`0059efdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ef6c.md#insn-0059efdc)

~~~diff
- 0059ef88 ["INT_ADD", "register:40f0:8", ["const:59ef88:8", "const:4:8"]]
- 0059ef88 ["CALL", null, ["callee:0059c2b4:8"]]
+ 0059ef98 ["INT_ADD", "register:40f0:8", ["const:59ef98:8", "const:4:8"]]
+ 0059ef98 ["CALL", null, ["callee:0059c2b4:8"]]
- 0059ef88 bytes c7f4ff97
+ 0059ef98 bytes c7f4ff97
- 0059efbc ["INT_ADD", "register:40f0:8", ["const:59efbc:8", "const:4:8"]]
- 0059efbc ["CALL", null, ["callee:00451b0c:8"]]
+ 0059efcc ["INT_ADD", "register:40f0:8", ["const:59efcc:8", "const:4:8"]]
+ 0059efcc ["CALL", null, ["callee:00451b0c:8"]]
- 0059efbc bytes d0cafa97
+ 0059efcc bytes d0cafa97
- 0059efcc ["INT_ADD", "register:40f0:8", ["const:59efcc:8", "const:4:8"]]
- 0059efcc ["CALL", null, ["callee:00c591e0:8"]]
+ 0059efdc ["INT_ADD", "register:40f0:8", ["const:59efdc:8", "const:4:8"]]
+ 0059efdc ["CALL", null, ["callee:00c591e0:8"]]
- 0059efcc bytes e1e71a94
+ 0059efdc bytes 81e81a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-271d91daa6ef9becfba6a8083e621ce3"></a>

### [`0059f900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059f/0059f900.md) → [`0059f910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f910.md) FUN_0059f910

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00451afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00451/00451afc.md) [`0059c2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059c/0059c2a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059f92c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059f/0059f900.md#insn-0059f92c) · [`0059f960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059f/0059f900.md#insn-0059f960) · [`0059f970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059f/0059f900.md#insn-0059f970)
- 新版 [`0059f93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f910.md#insn-0059f93c) · [`0059f970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f910.md#insn-0059f970) · [`0059f980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f910.md#insn-0059f980)

~~~diff
- 0059f92c ["INT_ADD", "register:40f0:8", ["const:59f92c:8", "const:4:8"]]
- 0059f92c ["CALL", null, ["callee:0059c2b4:8"]]
+ 0059f93c ["INT_ADD", "register:40f0:8", ["const:59f93c:8", "const:4:8"]]
+ 0059f93c ["CALL", null, ["callee:0059c2b4:8"]]
- 0059f92c bytes 5ef2ff97
+ 0059f93c bytes 5ef2ff97
- 0059f960 ["INT_ADD", "register:40f0:8", ["const:59f960:8", "const:4:8"]]
- 0059f960 ["CALL", null, ["callee:00451b0c:8"]]
+ 0059f970 ["INT_ADD", "register:40f0:8", ["const:59f970:8", "const:4:8"]]
+ 0059f970 ["CALL", null, ["callee:00451b0c:8"]]
- 0059f960 bytes 67c8fa97
+ 0059f970 bytes 67c8fa97
- 0059f970 ["INT_ADD", "register:40f0:8", ["const:59f970:8", "const:4:8"]]
- 0059f970 ["CALL", null, ["callee:00c591e0:8"]]
+ 0059f980 ["INT_ADD", "register:40f0:8", ["const:59f980:8", "const:4:8"]]
+ 0059f980 ["CALL", null, ["callee:00c591e0:8"]]
- 0059f970 bytes 78e51a94
+ 0059f980 bytes 18e61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa5a0f21dc43d6885377ea131a82dacd"></a>

### [`005a16b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a16b0.md) → [`005a16c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a16c0.md) FUN_005a16c0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a16fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a16b0.md#insn-005a16fc)
- 新版 [`005a170c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a16c0.md#insn-005a170c)

~~~diff
- 005a16fc ["INT_ADD", "register:40f0:8", ["const:5a16fc:8", "const:4:8"]]
- 005a16fc ["CALL", null, ["callee:00c591e0:8"]]
+ 005a170c ["INT_ADD", "register:40f0:8", ["const:5a170c:8", "const:4:8"]]
+ 005a170c ["CALL", null, ["callee:00c591e0:8"]]
- 005a16fc bytes 15de1a94
+ 005a170c bytes b5de1a94
~~~


<a id="compare-acc3b93f23f32c8fd5bdf171956cf6f3"></a>

### [`005a1b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1b34.md) → [`005a1b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1b44.md) FUN_005a1b44

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a1a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1a88.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a1a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1a98.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a1b44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1b34.md#insn-005a1b44)
- 新版 [`005a1b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1b44.md#insn-005a1b54)

~~~diff
- 005a1b44 ["INT_ADD", "register:40f0:8", ["const:5a1b44:8", "const:4:8"]]
- 005a1b44 ["CALL", null, ["callee:005a1a98:8"]]
+ 005a1b54 ["INT_ADD", "register:40f0:8", ["const:5a1b54:8", "const:4:8"]]
+ 005a1b54 ["CALL", null, ["callee:005a1a98:8"]]
- 005a1b44 bytes d1ffff97
+ 005a1b54 bytes d1ffff97
~~~


<a id="compare-56652a73cf6eb993fa170a420bfae93a"></a>

### [`005a1c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1c80.md) → [`005a1c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c90.md) FUN_005a1c90

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a2140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a2/005a2140.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005a1de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1de0.md) [`005a1e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1e6c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`005a2150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2150.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005a1df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1df0.md) [`005a1e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1e7c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a1cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1c80.md#insn-005a1cdc) · [`005a1d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1c80.md#insn-005a1d50) · [`005a1da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1c80.md#insn-005a1da0)
- 新版 [`005a1cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c90.md#insn-005a1cec) · [`005a1d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c90.md#insn-005a1d60) · [`005a1db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c90.md#insn-005a1db0)

~~~diff
- 005a1cdc ["INT_ADD", "register:40f0:8", ["const:5a1cdc:8", "const:4:8"]]
- 005a1cdc ["CALL", null, ["callee:00c591c0:8"]]
+ 005a1cec ["INT_ADD", "register:40f0:8", ["const:5a1cec:8", "const:4:8"]]
+ 005a1cec ["CALL", null, ["callee:00c591c0:8"]]
- 005a1cdc bytes 95dc1a94
+ 005a1cec bytes 35dd1a94
- 005a1d50 ["INT_ADD", "register:40f0:8", ["const:5a1d50:8", "const:4:8"]]
- 005a1d50 ["CALL", null, ["callee:0043be90:8"]]
+ 005a1d60 ["INT_ADD", "register:40f0:8", ["const:5a1d60:8", "const:4:8"]]
+ 005a1d60 ["CALL", null, ["callee:0043be90:8"]]
- 005a1d50 bytes 4c68fa97
+ 005a1d60 bytes 4c68fa97
- 005a1da0 ["INT_ADD", "register:40f0:8", ["const:5a1da0:8", "const:4:8"]]
- 005a1da0 ["CALL", null, ["callee:005a1e7c:8"]]
+ 005a1db0 ["INT_ADD", "register:40f0:8", ["const:5a1db0:8", "const:4:8"]]
+ 005a1db0 ["CALL", null, ["callee:005a1e7c:8"]]
- 005a1da0 bytes 33000094
+ 005a1db0 bytes 33000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16882b50c2bac1daf991befcb891804e"></a>

### [`005a1de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1de0.md) → [`005a1df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1df0.md) FUN_005a1df0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a1c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1c80.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005a1c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c90.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a1e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1de0.md#insn-005a1e48)
- 新版 [`005a1e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1df0.md#insn-005a1e58)

~~~diff
- 005a1e48 ["INT_ADD", "register:40f0:8", ["const:5a1e48:8", "const:4:8"]]
- 005a1e48 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a1e58 ["INT_ADD", "register:40f0:8", ["const:5a1e58:8", "const:4:8"]]
+ 005a1e58 ["CALL", null, ["callee:00c591e0:8"]]
- 005a1e48 bytes 42dc1a94
+ 005a1e58 bytes e2dc1a94
~~~


<a id="compare-2152c710630cbd25b3bfe1267cd9c5f9"></a>

### [`005a1e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1e80.md) → [`005a1e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1e90.md) FUN_005a1e90

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a1ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1e80.md#insn-005a1ecc)
- 新版 [`005a1edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1e90.md#insn-005a1edc)

~~~diff
- 005a1ecc ["INT_ADD", "register:40f0:8", ["const:5a1ecc:8", "const:4:8"]]
- 005a1ecc ["CALL", null, ["callee:00c591e0:8"]]
+ 005a1edc ["INT_ADD", "register:40f0:8", ["const:5a1edc:8", "const:4:8"]]
+ 005a1edc ["CALL", null, ["callee:00c591e0:8"]]
- 005a1ecc bytes 21dc1a94
+ 005a1edc bytes c1dc1a94
~~~


<a id="compare-5b796e4aa9b7a4aa0831b94b9cc11cd9"></a>

### [`005a1ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1ee0.md) → [`005a1ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1ef0.md) FUN_005a1ef0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a11f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a11f4.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005a1e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1e6c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005a1204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1204.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005a1e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1e7c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a1f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1ee0.md#insn-005a1f84) · [`005a1fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1ee0.md#insn-005a1fcc) · [`005a2030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a1ee0.md#insn-005a2030)
- 新版 [`005a1f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1ef0.md#insn-005a1f94) · [`005a1fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1ef0.md#insn-005a1fdc) · [`005a2040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1ef0.md#insn-005a2040)

~~~diff
- 005a1f84 ["INT_ADD", "register:40f0:8", ["const:5a1f84:8", "const:4:8"]]
- 005a1f84 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a1f94 ["INT_ADD", "register:40f0:8", ["const:5a1f94:8", "const:4:8"]]
+ 005a1f94 ["CALL", null, ["callee:00c591c0:8"]]
- 005a1f84 bytes ebdb1a94
+ 005a1f94 bytes 8bdc1a94
- 005a1fcc ["INT_ADD", "register:40f0:8", ["const:5a1fcc:8", "const:4:8"]]
- 005a1fcc ["CALL", null, ["callee:0043be90:8"]]
+ 005a1fdc ["INT_ADD", "register:40f0:8", ["const:5a1fdc:8", "const:4:8"]]
+ 005a1fdc ["CALL", null, ["callee:0043be90:8"]]
- 005a1fcc bytes ad67fa97
+ 005a1fdc bytes ad67fa97
- 005a2030 ["INT_ADD", "register:40f0:8", ["const:5a2030:8", "const:4:8"]]
- 005a2030 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a2040 ["INT_ADD", "register:40f0:8", ["const:5a2040:8", "const:4:8"]]
+ 005a2040 ["CALL", null, ["callee:00c591e0:8"]]
- 005a2030 bytes c8db1a94
+ 005a2040 bytes 68dc1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2091e9b047824fb0ea53dc91e771a8e"></a>

### [`005a20d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a2/005a20d8.md) → [`005a20e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a20e8.md) FUN_005a20e8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a2128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a2/005a20d8.md#insn-005a2128)
- 新版 [`005a2138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a20e8.md#insn-005a2138)

~~~diff
- 005a2128 ["INT_ADD", "register:40f0:8", ["const:5a2128:8", "const:4:8"]]
- 005a2128 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a2138 ["INT_ADD", "register:40f0:8", ["const:5a2138:8", "const:4:8"]]
+ 005a2138 ["CALL", null, ["callee:00c591e0:8"]]
- 005a2128 bytes 8adb1a94
+ 005a2138 bytes 2adc1a94
~~~


<a id="compare-a1864931b8a4a185aa02993d1066922e"></a>

### [`005a41cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a41cc.md) → [`005a41dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a41dc.md) FUN_005a41dc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a41e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a41cc.md#insn-005a41e8) · [`005a4214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a41cc.md#insn-005a4214) · [`005a4224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a41cc.md#insn-005a4224)
- 新版 [`005a41f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a41dc.md#insn-005a41f8) · [`005a4224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a41dc.md#insn-005a4224) · [`005a4234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a41dc.md#insn-005a4234)

~~~diff
- 005a41e8 ["INT_ADD", "register:40f0:8", ["const:5a41e8:8", "const:4:8"]]
- 005a41e8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a41f8 ["INT_ADD", "register:40f0:8", ["const:5a41f8:8", "const:4:8"]]
+ 005a41f8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a41e8 bytes 5ad31a94
+ 005a41f8 bytes fad31a94
- 005a4214 ["INT_ADD", "register:40f0:8", ["const:5a4214:8", "const:4:8"]]
- 005a4214 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4224 ["INT_ADD", "register:40f0:8", ["const:5a4224:8", "const:4:8"]]
+ 005a4224 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4214 bytes 4fd31a94
+ 005a4224 bytes efd31a94
- 005a4224 ["INT_ADD", "register:40f0:8", ["const:5a4224:8", "const:4:8"]]
- 005a4224 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4234 ["INT_ADD", "register:40f0:8", ["const:5a4234:8", "const:4:8"]]
+ 005a4234 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4224 bytes 4bd31a94
+ 005a4234 bytes ebd31a94
~~~


<a id="compare-816d1cc7be5e9d66bae719fc31634c28"></a>

### [`005a4240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4240.md) → [`005a4250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4250.md) FUN_005a4250

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a4868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4868.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a4258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4240.md#insn-005a4258)
- 新版 [`005a4268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4250.md#insn-005a4268)

~~~diff
- 005a4258 ["INT_ADD", "register:40f0:8", ["const:5a4258:8", "const:4:8"]]
- 005a4258 ["CALL", null, ["callee:005a4878:8"]]
+ 005a4268 ["INT_ADD", "register:40f0:8", ["const:5a4268:8", "const:4:8"]]
+ 005a4268 ["CALL", null, ["callee:005a4878:8"]]
- 005a4258 bytes 84010094
+ 005a4268 bytes 84010094
~~~


<a id="compare-155ae42fb07ca5d661ef330ed0e210c8"></a>

### [`005a4444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4444.md) → [`005a4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md) FUN_005a4454

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005a4c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4c7c.md) [`0079aa3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079a/0079aa3c.md) [`0079c7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079c/0079c7d4.md) · 呼出先 6件 [`005a4588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4588.md) [`005a45cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a45cc.md) [`005a4600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4600.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`005a4c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4c8c.md) [`0079aa74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079aa74.md) [`0079c8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c8d8.md) · 呼出先 6件 [`005a4598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4598.md) [`005a45dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45dc.md) [`005a4610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a44a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4444.md#insn-005a44a0) · [`005a44e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4444.md#insn-005a44e4) · [`005a4548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4444.md#insn-005a4548)
- 新版 [`005a44b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md#insn-005a44b0) · [`005a44f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md#insn-005a44f4) · [`005a4558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md#insn-005a4558)

~~~diff
- 005a44a0 ["INT_ADD", "register:40f0:8", ["const:5a44a0:8", "const:4:8"]]
- 005a44a0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a44b0 ["INT_ADD", "register:40f0:8", ["const:5a44b0:8", "const:4:8"]]
+ 005a44b0 ["CALL", null, ["callee:00c591c0:8"]]
- 005a44a0 bytes a4d21a94
+ 005a44b0 bytes 44d31a94
- 005a44e4 ["INT_ADD", "register:40f0:8", ["const:5a44e4:8", "const:4:8"]]
- 005a44e4 ["CALL", null, ["callee:005a4610:8"]]
+ 005a44f4 ["INT_ADD", "register:40f0:8", ["const:5a44f4:8", "const:4:8"]]
+ 005a44f4 ["CALL", null, ["callee:005a4610:8"]]
- 005a44e4 bytes 47000094
+ 005a44f4 bytes 47000094
- 005a4548 ["INT_ADD", "register:40f0:8", ["const:5a4548:8", "const:4:8"]]
- 005a4548 ["CALL", null, ["callee:005a45dc:8"]]
+ 005a4558 ["INT_ADD", "register:40f0:8", ["const:5a4558:8", "const:4:8"]]
+ 005a4558 ["CALL", null, ["callee:005a45dc:8"]]
- 005a4548 bytes 21000094
+ 005a4558 bytes 21000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e140a14a34eaed9b351a7fc5ef9b5bda"></a>

### [`005a4588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4588.md) → [`005a4598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4598.md) FUN_005a4598

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a4444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4444.md) · 呼出先 2件 [`005a4868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4868.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005a4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md) · 呼出先 2件 [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a45b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4588.md#insn-005a45b4)
- 新版 [`005a45c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4598.md#insn-005a45c4)

~~~diff
- 005a45b4 ["INT_ADD", "register:40f0:8", ["const:5a45b4:8", "const:4:8"]]
- 005a45b4 ["CALL", null, ["callee:005a4878:8"]]
+ 005a45c4 ["INT_ADD", "register:40f0:8", ["const:5a45c4:8", "const:4:8"]]
+ 005a45c4 ["CALL", null, ["callee:005a4878:8"]]
- 005a45b4 bytes ad000094
+ 005a45c4 bytes ad000094
~~~


<a id="compare-00058ace31122e9f399ae9bf154457a8"></a>

### [`005a45e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a45e0.md) → [`005a45f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45f0.md) FUN_005a45f0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0079d044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d044.md) · 呼出先 1件 [`005a47cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47cc.md)
- 新版 呼出元 1件 [`0079d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d160.md) · 呼出先 1件 [`005a47dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47dc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a45f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a45e0.md#insn-005a45f0)
- 新版 [`005a4600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45f0.md#insn-005a4600)

~~~diff
- 005a45f0 ["INT_ADD", "register:40f0:8", ["const:5a45f0:8", "const:4:8"]]
- 005a45f0 ["CALL", null, ["callee:005a47dc:8"]]
+ 005a4600 ["INT_ADD", "register:40f0:8", ["const:5a4600:8", "const:4:8"]]
+ 005a4600 ["CALL", null, ["callee:005a47dc:8"]]
- 005a45f0 bytes 77000094
+ 005a4600 bytes 77000094
~~~


<a id="compare-e2f7e02400dd3fa81657714f68a8a22c"></a>

### [`005a4600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4600.md) → [`005a4610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md) FUN_005a4610

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`005a3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a3/005a3680.md) [`005a4444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4444.md) [`005a48f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a48f4.md) [`0079a0c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079a/0079a0c8.md) [`0079aa3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079a/0079aa3c.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005a47b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47b8.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 7件 [`005a3690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3690.md) [`005a4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md) [`005a4904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md) [`0079a100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079a100.md) [`0079aa74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079aa74.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a463c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4600.md#insn-005a463c) · [`005a4670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4600.md#insn-005a4670) · [`005a46a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4600.md#insn-005a46a4)
- 新版 [`005a464c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md#insn-005a464c) · [`005a4680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md#insn-005a4680) · [`005a46b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md#insn-005a46b4)

~~~diff
- 005a463c ["INT_ADD", "register:40f0:8", ["const:5a463c:8", "const:4:8"]]
- 005a463c ["CALL", null, ["callee:0043be90:8"]]
+ 005a464c ["INT_ADD", "register:40f0:8", ["const:5a464c:8", "const:4:8"]]
+ 005a464c ["CALL", null, ["callee:0043be90:8"]]
- 005a463c bytes 115efa97
+ 005a464c bytes 115efa97
- 005a4670 ["INT_ADD", "register:40f0:8", ["const:5a4670:8", "const:4:8"]]
- 005a4670 ["CALL", null, ["callee:0043be90:8"]]
+ 005a4680 ["INT_ADD", "register:40f0:8", ["const:5a4680:8", "const:4:8"]]
+ 005a4680 ["CALL", null, ["callee:0043be90:8"]]
- 005a4670 bytes 045efa97
+ 005a4680 bytes 045efa97
- 005a46a4 ["INT_ADD", "register:40f0:8", ["const:5a46a4:8", "const:4:8"]]
- 005a46a4 ["CALL", null, ["callee:0043be90:8"]]
+ 005a46b4 ["INT_ADD", "register:40f0:8", ["const:5a46b4:8", "const:4:8"]]
+ 005a46b4 ["CALL", null, ["callee:0043be90:8"]]
- 005a46a4 bytes f75dfa97
+ 005a46b4 bytes f75dfa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3023a2a16c1f43c6d6614db00d27c954"></a>

### [`005a47cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47cc.md) → [`005a47dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47dc.md) FUN_005a47dc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a45e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a45e0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005a45f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45f0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a4810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47cc.md#insn-005a4810) · [`005a4834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47cc.md#insn-005a4834) · [`005a4844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47cc.md#insn-005a4844)
- 新版 [`005a4820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47dc.md#insn-005a4820) · [`005a4844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47dc.md#insn-005a4844) · [`005a4854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47dc.md#insn-005a4854)

~~~diff
- 005a4810 ["INT_ADD", "register:40f0:8", ["const:5a4810:8", "const:4:8"]]
- 005a4810 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4820 ["INT_ADD", "register:40f0:8", ["const:5a4820:8", "const:4:8"]]
+ 005a4820 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4810 bytes d0d11a94
+ 005a4820 bytes 70d21a94
- 005a4834 ["INT_ADD", "register:40f0:8", ["const:5a4834:8", "const:4:8"]]
- 005a4834 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4844 ["INT_ADD", "register:40f0:8", ["const:5a4844:8", "const:4:8"]]
+ 005a4844 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4834 bytes c7d11a94
+ 005a4844 bytes 67d21a94
- 005a4844 ["INT_ADD", "register:40f0:8", ["const:5a4844:8", "const:4:8"]]
- 005a4844 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4854 ["INT_ADD", "register:40f0:8", ["const:5a4854:8", "const:4:8"]]
+ 005a4854 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4844 bytes c3d11a94
+ 005a4854 bytes 63d21a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38f9a6bfbb11cc7898086e7101fb266e"></a>

### [`005a4868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4868.md) → [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) FUN_005a4878

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`005a4240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4240.md) [`005a4390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4390.md) [`005a43ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a43ec.md) [`005a4588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4588.md) [`005a4d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4d9c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 8件 [`005a4250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4250.md) [`005a43a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43a0.md) [`005a43fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43fc.md) [`005a4598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4598.md) [`005a4dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4dac.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a48b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4868.md#insn-005a48b8) · [`005a48c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4868.md#insn-005a48c8) · [`005a48d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4868.md#insn-005a48d8)
- 新版 [`005a48c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md#insn-005a48c8) · [`005a48d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md#insn-005a48d8) · [`005a48e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md#insn-005a48e8)

~~~diff
- 005a48b8 ["INT_ADD", "register:40f0:8", ["const:5a48b8:8", "const:4:8"]]
- 005a48b8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a48c8 ["INT_ADD", "register:40f0:8", ["const:5a48c8:8", "const:4:8"]]
+ 005a48c8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a48b8 bytes a6d11a94
+ 005a48c8 bytes 46d21a94
- 005a48c8 ["INT_ADD", "register:40f0:8", ["const:5a48c8:8", "const:4:8"]]
- 005a48c8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a48d8 ["INT_ADD", "register:40f0:8", ["const:5a48d8:8", "const:4:8"]]
+ 005a48d8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a48c8 bytes a2d11a94
+ 005a48d8 bytes 42d21a94
- 005a48d8 ["INT_ADD", "register:40f0:8", ["const:5a48d8:8", "const:4:8"]]
- 005a48d8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a48e8 ["INT_ADD", "register:40f0:8", ["const:5a48e8:8", "const:4:8"]]
+ 005a48e8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a48d8 bytes 9ed11a94
+ 005a48e8 bytes 3ed21a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eab77dc39cea4606b3cbdf0571ec6391"></a>

### [`005a48f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a48f4.md) → [`005a4904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md) FUN_005a4904

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005a3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a3/005a3680.md) [`0079a0c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079a/0079a0c8.md) [`007a0468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0468.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005a45cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a45cc.md) [`005a4600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4600.md) [`005a4ab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4ab4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`005a3690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3690.md) [`0079a100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079a100.md) [`007a05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005a45dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45dc.md) [`005a4610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md) [`005a4ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4ac4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a4994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a48f4.md#insn-005a4994) · [`005a49bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a48f4.md#insn-005a49bc) · [`005a49e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a48f4.md#insn-005a49e0)
- 新版 [`005a49a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md#insn-005a49a4) · [`005a49cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md#insn-005a49cc) · [`005a49f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md#insn-005a49f0)

~~~diff
- 005a4994 ["INT_ADD", "register:40f0:8", ["const:5a4994:8", "const:4:8"]]
- 005a4994 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a49a4 ["INT_ADD", "register:40f0:8", ["const:5a49a4:8", "const:4:8"]]
+ 005a49a4 ["CALL", null, ["callee:00c591c0:8"]]
- 005a4994 bytes 67d11a94
+ 005a49a4 bytes 07d21a94
- 005a49bc ["INT_ADD", "register:40f0:8", ["const:5a49bc:8", "const:4:8"]]
- 005a49bc ["CALL", null, ["callee:005a4610:8"]]
+ 005a49cc ["INT_ADD", "register:40f0:8", ["const:5a49cc:8", "const:4:8"]]
+ 005a49cc ["CALL", null, ["callee:005a4610:8"]]
- 005a49bc bytes 11ffff97
+ 005a49cc bytes 11ffff97
- 005a49e0 ["INT_ADD", "register:40f0:8", ["const:5a49e0:8", "const:4:8"]]
- 005a49e0 ["CALL", null, ["callee:005a4ac4:8"]]
+ 005a49f0 ["INT_ADD", "register:40f0:8", ["const:5a49f0:8", "const:4:8"]]
+ 005a49f0 ["CALL", null, ["callee:005a4ac4:8"]]
- 005a49e0 bytes 35000094
+ 005a49f0 bytes 35000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb6ee2d01859dbba7ffd28b32560674e"></a>

### [`005a4a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4a7c.md) → [`005a4a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4a8c.md) FUN_005a4a8c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a4bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4bd8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a4be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4be8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a4a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4a7c.md#insn-005a4a90)
- 新版 [`005a4aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4a8c.md#insn-005a4aa0)

~~~diff
- 005a4a90 ["INT_ADD", "register:40f0:8", ["const:5a4a90:8", "const:4:8"]]
- 005a4a90 ["CALL", null, ["callee:005a4be8:8"]]
+ 005a4aa0 ["INT_ADD", "register:40f0:8", ["const:5a4aa0:8", "const:4:8"]]
+ 005a4aa0 ["CALL", null, ["callee:005a4be8:8"]]
- 005a4a90 bytes 52000094
+ 005a4aa0 bytes 52000094
~~~


<a id="compare-6fa20f49d0ba4efb896162df24937f64"></a>

### [`005a4ab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4ab4.md) → [`005a4ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4ac4.md) FUN_005a4ac4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a48f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a48f4.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005a4904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a4b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4ab4.md#insn-005a4b80) · [`005a4ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4ab4.md#insn-005a4ba4) · [`005a4bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4ab4.md#insn-005a4bb4)
- 新版 [`005a4b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4ac4.md#insn-005a4b90) · [`005a4bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4ac4.md#insn-005a4bb4) · [`005a4bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4ac4.md#insn-005a4bc4)

~~~diff
- 005a4b80 ["INT_ADD", "register:40f0:8", ["const:5a4b80:8", "const:4:8"]]
- 005a4b80 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4b90 ["INT_ADD", "register:40f0:8", ["const:5a4b90:8", "const:4:8"]]
+ 005a4b90 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4b80 bytes f4d01a94
+ 005a4b90 bytes 94d11a94
- 005a4ba4 ["INT_ADD", "register:40f0:8", ["const:5a4ba4:8", "const:4:8"]]
- 005a4ba4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4bb4 ["INT_ADD", "register:40f0:8", ["const:5a4bb4:8", "const:4:8"]]
+ 005a4bb4 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4ba4 bytes ebd01a94
+ 005a4bb4 bytes 8bd11a94
- 005a4bb4 ["INT_ADD", "register:40f0:8", ["const:5a4bb4:8", "const:4:8"]]
- 005a4bb4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4bc4 ["INT_ADD", "register:40f0:8", ["const:5a4bc4:8", "const:4:8"]]
+ 005a4bc4 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4bb4 bytes e7d01a94
+ 005a4bc4 bytes 87d11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f91c9674d0a29055b06617ef1370a80"></a>

### [`005a4bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4bd8.md) → [`005a4be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4be8.md) FUN_005a4be8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a4a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4a7c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005a4a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4a8c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a4c20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4bd8.md#insn-005a4c20) · [`005a4c44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4bd8.md#insn-005a4c44) · [`005a4c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4bd8.md#insn-005a4c54)
- 新版 [`005a4c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4be8.md#insn-005a4c30) · [`005a4c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4be8.md#insn-005a4c54) · [`005a4c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4be8.md#insn-005a4c64)

~~~diff
- 005a4c20 ["INT_ADD", "register:40f0:8", ["const:5a4c20:8", "const:4:8"]]
- 005a4c20 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4c30 ["INT_ADD", "register:40f0:8", ["const:5a4c30:8", "const:4:8"]]
+ 005a4c30 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4c20 bytes ccd01a94
+ 005a4c30 bytes 6cd11a94
- 005a4c44 ["INT_ADD", "register:40f0:8", ["const:5a4c44:8", "const:4:8"]]
- 005a4c44 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4c54 ["INT_ADD", "register:40f0:8", ["const:5a4c54:8", "const:4:8"]]
+ 005a4c54 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4c44 bytes c3d01a94
+ 005a4c54 bytes 63d11a94
- 005a4c54 ["INT_ADD", "register:40f0:8", ["const:5a4c54:8", "const:4:8"]]
- 005a4c54 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4c64 ["INT_ADD", "register:40f0:8", ["const:5a4c64:8", "const:4:8"]]
+ 005a4c64 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4c54 bytes bfd01a94
+ 005a4c64 bytes 5fd11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1939d1bf4f8912d3ac203b316e8cfbb0"></a>

### [`005a541c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a541c.md) → [`005a542c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a542c.md) FUN_005a542c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00451afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00451/00451afc.md) [`0059c2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059c/0059c2a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a5448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a541c.md#insn-005a5448) · [`005a5480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a541c.md#insn-005a5480) · [`005a5490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a541c.md#insn-005a5490)
- 新版 [`005a5458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a542c.md#insn-005a5458) · [`005a5490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a542c.md#insn-005a5490) · [`005a54a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a542c.md#insn-005a54a0)

~~~diff
- 005a5448 ["INT_ADD", "register:40f0:8", ["const:5a5448:8", "const:4:8"]]
- 005a5448 ["CALL", null, ["callee:0059c2b4:8"]]
+ 005a5458 ["INT_ADD", "register:40f0:8", ["const:5a5458:8", "const:4:8"]]
+ 005a5458 ["CALL", null, ["callee:0059c2b4:8"]]
- 005a5448 bytes 97dbff97
+ 005a5458 bytes 97dbff97
- 005a5480 ["INT_ADD", "register:40f0:8", ["const:5a5480:8", "const:4:8"]]
- 005a5480 ["CALL", null, ["callee:00451b0c:8"]]
+ 005a5490 ["INT_ADD", "register:40f0:8", ["const:5a5490:8", "const:4:8"]]
+ 005a5490 ["CALL", null, ["callee:00451b0c:8"]]
- 005a5480 bytes 9fb1fa97
+ 005a5490 bytes 9fb1fa97
- 005a5490 ["INT_ADD", "register:40f0:8", ["const:5a5490:8", "const:4:8"]]
- 005a5490 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a54a0 ["INT_ADD", "register:40f0:8", ["const:5a54a0:8", "const:4:8"]]
+ 005a54a0 ["CALL", null, ["callee:00c591e0:8"]]
- 005a5490 bytes b0ce1a94
+ 005a54a0 bytes 50cf1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe9eaa9725f8eb10b9ad7146c756929b"></a>

### [`005a78ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a78ac.md) → [`005a78bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a78bc.md) FUN_005a78bc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a78f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a78ac.md#insn-005a78f4)
- 新版 [`005a7904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a78bc.md#insn-005a7904)

~~~diff
- 005a78f4 ["INT_ADD", "register:40f0:8", ["const:5a78f4:8", "const:4:8"]]
- 005a78f4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a7904 ["INT_ADD", "register:40f0:8", ["const:5a7904:8", "const:4:8"]]
+ 005a7904 ["CALL", null, ["callee:00c591e0:8"]]
- 005a78f4 bytes 97c51a94
+ 005a7904 bytes 37c61a94
~~~


<a id="compare-8fe05b723245ab7e0c7e78e5b7da8e36"></a>

### [`005a795c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a795c.md) → [`005a796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a796c.md) FUN_005a796c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) [`00c59270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c59500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59500.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a7984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a795c.md#insn-005a7984) · [`005a7998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a795c.md#insn-005a7998) · [`005a79c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a795c.md#insn-005a79c0)
- 新版 [`005a7994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a796c.md#insn-005a7994) · [`005a79a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a796c.md#insn-005a79a8) · [`005a79d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a796c.md#insn-005a79d0)

~~~diff
- 005a7984 ["INT_ADD", "register:40f0:8", ["const:5a7984:8", "const:4:8"]]
- 005a7984 ["CALL", null, ["callee:00c59500:8"]]
+ 005a7994 ["INT_ADD", "register:40f0:8", ["const:5a7994:8", "const:4:8"]]
+ 005a7994 ["CALL", null, ["callee:00c59500:8"]]
- 005a7984 bytes 3bc61a94
+ 005a7994 bytes dbc61a94
- 005a7998 ["INT_ADD", "register:40f0:8", ["const:5a7998:8", "const:4:8"]]
- 005a7998 ["CALL", null, ["callee:00c59290:8"]]
+ 005a79a8 ["INT_ADD", "register:40f0:8", ["const:5a79a8:8", "const:4:8"]]
+ 005a79a8 ["CALL", null, ["callee:00c59290:8"]]
- 005a7998 bytes 9ac51a94
+ 005a79a8 bytes 3ac61a94
- 005a79c0 ["INT_ADD", "register:40f0:8", ["const:5a79c0:8", "const:4:8"]]
- 005a79c0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a79d0 ["INT_ADD", "register:40f0:8", ["const:5a79d0:8", "const:4:8"]]
+ 005a79d0 ["CALL", null, ["callee:00c591e0:8"]]
- 005a79c0 bytes 64c51a94
+ 005a79d0 bytes 04c61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71cf9605d32390c665d066b65466e1bd"></a>

### [`005a7bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7bfc.md) → [`005a7c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md) FUN_005a7c0c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005a80a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a80a4.md) [`009a73a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a73a0.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005a7d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7d58.md) [`005a7de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7de0.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`005a80b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a80b4.md) [`009a7708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7708.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005a7d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7d68.md) [`005a7df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7df0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a7c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7bfc.md#insn-005a7c48) · [`005a7cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7bfc.md#insn-005a7cc8) · [`005a7d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7bfc.md#insn-005a7d18)
- 新版 [`005a7c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md#insn-005a7c58) · [`005a7cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md#insn-005a7cd8) · [`005a7d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md#insn-005a7d28)

~~~diff
- 005a7c48 ["INT_ADD", "register:40f0:8", ["const:5a7c48:8", "const:4:8"]]
- 005a7c48 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a7c58 ["INT_ADD", "register:40f0:8", ["const:5a7c58:8", "const:4:8"]]
+ 005a7c58 ["CALL", null, ["callee:00c591c0:8"]]
- 005a7c48 bytes bac41a94
+ 005a7c58 bytes 5ac51a94
- 005a7cc8 ["INT_ADD", "register:40f0:8", ["const:5a7cc8:8", "const:4:8"]]
- 005a7cc8 ["CALL", null, ["callee:0043be90:8"]]
+ 005a7cd8 ["INT_ADD", "register:40f0:8", ["const:5a7cd8:8", "const:4:8"]]
+ 005a7cd8 ["CALL", null, ["callee:0043be90:8"]]
- 005a7cc8 bytes 6e50fa97
+ 005a7cd8 bytes 6e50fa97
- 005a7d18 ["INT_ADD", "register:40f0:8", ["const:5a7d18:8", "const:4:8"]]
- 005a7d18 ["CALL", null, ["callee:005a7df0:8"]]
+ 005a7d28 ["INT_ADD", "register:40f0:8", ["const:5a7d28:8", "const:4:8"]]
+ 005a7d28 ["CALL", null, ["callee:005a7df0:8"]]
- 005a7d18 bytes 32000094
+ 005a7d28 bytes 32000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70720e5d8f6e2911396b985a59d2daa3"></a>

### [`005a7d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7d58.md) → [`005a7d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7d68.md) FUN_005a7d68

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a7bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7bfc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005a7c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a7dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7d58.md#insn-005a7dbc)
- 新版 [`005a7dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7d68.md#insn-005a7dcc)

~~~diff
- 005a7dbc ["INT_ADD", "register:40f0:8", ["const:5a7dbc:8", "const:4:8"]]
- 005a7dbc ["CALL", null, ["callee:00c591e0:8"]]
+ 005a7dcc ["INT_ADD", "register:40f0:8", ["const:5a7dcc:8", "const:4:8"]]
+ 005a7dcc ["CALL", null, ["callee:00c591e0:8"]]
- 005a7dbc bytes 65c41a94
+ 005a7dcc bytes 05c51a94
~~~


<a id="compare-f10856d432c52d779273a4e038376fcb"></a>

### [`005a7df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7df4.md) → [`005a7e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e04.md) FUN_005a7e04

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a7e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7df4.md#insn-005a7e34)
- 新版 [`005a7e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e04.md#insn-005a7e44)

~~~diff
- 005a7e34 ["INT_ADD", "register:40f0:8", ["const:5a7e34:8", "const:4:8"]]
- 005a7e34 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a7e44 ["INT_ADD", "register:40f0:8", ["const:5a7e44:8", "const:4:8"]]
+ 005a7e44 ["CALL", null, ["callee:00c591e0:8"]]
- 005a7e34 bytes 47c41a94
+ 005a7e44 bytes e7c41a94
~~~


<a id="compare-fe99287c8f08a60b6fd8fcbb51300302"></a>

### [`005a7e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7e48.md) → [`005a7e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e58.md) FUN_005a7e58

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a72fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a72fc.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005a7de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7de0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005a730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a730c.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005a7df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7df0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a7ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7e48.md#insn-005a7ecc) · [`005a7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7e48.md#insn-005a7f1c) · [`005a7f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7e48.md#insn-005a7f94)
- 新版 [`005a7edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e58.md#insn-005a7edc) · [`005a7f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e58.md#insn-005a7f2c) · [`005a7fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e58.md#insn-005a7fa4)

~~~diff
- 005a7ecc ["INT_ADD", "register:40f0:8", ["const:5a7ecc:8", "const:4:8"]]
- 005a7ecc ["CALL", null, ["callee:00c591c0:8"]]
+ 005a7edc ["INT_ADD", "register:40f0:8", ["const:5a7edc:8", "const:4:8"]]
+ 005a7edc ["CALL", null, ["callee:00c591c0:8"]]
- 005a7ecc bytes 19c41a94
+ 005a7edc bytes b9c41a94
- 005a7f1c ["INT_ADD", "register:40f0:8", ["const:5a7f1c:8", "const:4:8"]]
- 005a7f1c ["CALL", null, ["callee:0043be90:8"]]
+ 005a7f2c ["INT_ADD", "register:40f0:8", ["const:5a7f2c:8", "const:4:8"]]
+ 005a7f2c ["CALL", null, ["callee:0043be90:8"]]
- 005a7f1c bytes d94ffa97
+ 005a7f2c bytes d94ffa97
- 005a7f94 ["INT_ADD", "register:40f0:8", ["const:5a7f94:8", "const:4:8"]]
- 005a7f94 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a7fa4 ["INT_ADD", "register:40f0:8", ["const:5a7fa4:8", "const:4:8"]]
+ 005a7fa4 ["CALL", null, ["callee:00c591e0:8"]]
- 005a7f94 bytes efc31a94
+ 005a7fa4 bytes 8fc41a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1542a27e4118e6c637f6beffbe36311"></a>

### [`005a803c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a803c.md) → [`005a804c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a804c.md) FUN_005a804c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a808c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a803c.md#insn-005a808c)
- 新版 [`005a809c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a804c.md#insn-005a809c)

~~~diff
- 005a808c ["INT_ADD", "register:40f0:8", ["const:5a808c:8", "const:4:8"]]
- 005a808c ["CALL", null, ["callee:00c591e0:8"]]
+ 005a809c ["INT_ADD", "register:40f0:8", ["const:5a809c:8", "const:4:8"]]
+ 005a809c ["CALL", null, ["callee:00c591e0:8"]]
- 005a808c bytes b1c31a94
+ 005a809c bytes 51c41a94
~~~


<a id="compare-c85d1ff52b677a02f88c1f2852bfc0c8"></a>

### [`005a8a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8a74.md) → [`005a8a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8a84.md) FUN_005a8a84

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00451afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00451/00451afc.md) [`0059c2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059c/0059c2a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59500.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a8aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8a74.md#insn-005a8aa0) · [`005a8ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8a74.md#insn-005a8ad0) · [`005a8ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8a74.md#insn-005a8ae0)
- 新版 [`005a8ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8a84.md#insn-005a8ab0) · [`005a8ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8a84.md#insn-005a8ae0) · [`005a8af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8a84.md#insn-005a8af0)

~~~diff
- 005a8aa0 ["INT_ADD", "register:40f0:8", ["const:5a8aa0:8", "const:4:8"]]
- 005a8aa0 ["CALL", null, ["callee:0059c2b4:8"]]
+ 005a8ab0 ["INT_ADD", "register:40f0:8", ["const:5a8ab0:8", "const:4:8"]]
+ 005a8ab0 ["CALL", null, ["callee:0059c2b4:8"]]
- 005a8aa0 bytes 01ceff97
+ 005a8ab0 bytes 01ceff97
- 005a8ad0 ["INT_ADD", "register:40f0:8", ["const:5a8ad0:8", "const:4:8"]]
- 005a8ad0 ["CALL", null, ["callee:00c59500:8"]]
+ 005a8ae0 ["INT_ADD", "register:40f0:8", ["const:5a8ae0:8", "const:4:8"]]
+ 005a8ae0 ["CALL", null, ["callee:00c59500:8"]]
- 005a8ad0 bytes e8c11a94
+ 005a8ae0 bytes 88c21a94
- 005a8ae0 ["INT_ADD", "register:40f0:8", ["const:5a8ae0:8", "const:4:8"]]
- 005a8ae0 ["CALL", null, ["callee:00451b0c:8"]]
+ 005a8af0 ["INT_ADD", "register:40f0:8", ["const:5a8af0:8", "const:4:8"]]
+ 005a8af0 ["CALL", null, ["callee:00451b0c:8"]]
- 005a8ae0 bytes 07a4fa97
+ 005a8af0 bytes 07a4fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-acfffe9f5773d836be2ac7408556cff9"></a>

### [`005a9ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9ae4.md) → [`005a9af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9af4.md) FUN_005a9af4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005aa574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa574.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a9b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9ae4.md#insn-005a9b1c)
- 新版 [`005a9b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9af4.md#insn-005a9b2c)

~~~diff
- 005a9b1c ["INT_ADD", "register:40f0:8", ["const:5a9b1c:8", "const:4:8"]]
- 005a9b1c ["CALL", null, ["callee:005aa584:8"]]
+ 005a9b2c ["INT_ADD", "register:40f0:8", ["const:5a9b2c:8", "const:4:8"]]
+ 005a9b2c ["CALL", null, ["callee:005aa584:8"]]
- 005a9b1c bytes 96020094
+ 005a9b2c bytes 96020094
~~~


<a id="compare-ae6ff164b200c31777bcadbc0efa5794"></a>

### [`005aa0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa0f0.md) → [`005aa100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa100.md) FUN_005aa100

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005aa00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa00c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005aa01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa01c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa0f0.md#insn-005aa100)
- 新版 [`005aa110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa100.md#insn-005aa110)

~~~diff
- 005aa100 ["INT_ADD", "register:40f0:8", ["const:5aa100:8", "const:4:8"]]
- 005aa100 ["CALL", null, ["callee:005aa01c:8"]]
+ 005aa110 ["INT_ADD", "register:40f0:8", ["const:5aa110:8", "const:4:8"]]
+ 005aa110 ["CALL", null, ["callee:005aa01c:8"]]
- 005aa100 bytes c3ffff97
+ 005aa110 bytes c3ffff97
~~~


<a id="compare-0ea2d11a0b0fa86da213bc3bc3458016"></a>

### [`005aa114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa114.md) → [`005aa124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md) FUN_005aa124

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005a908c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a908c.md) [`00749ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00749/00749ddc.md) [`009b7c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7c58.md) · 呼出先 6件 [`005aa254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa254.md) [`005aa2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa2d4.md) [`005aa344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa344.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`005a909c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a909c.md) [`00749de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749de8.md) [`009b7fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7fc0.md) · 呼出先 6件 [`005aa264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa264.md) [`005aa2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa2e4.md) [`005aa354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa114.md#insn-005aa16c) · [`005aa1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa114.md#insn-005aa1b0) · [`005aa214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa114.md#insn-005aa214)
- 新版 [`005aa17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md#insn-005aa17c) · [`005aa1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md#insn-005aa1c0) · [`005aa224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md#insn-005aa224)

~~~diff
- 005aa16c ["INT_ADD", "register:40f0:8", ["const:5aa16c:8", "const:4:8"]]
- 005aa16c ["CALL", null, ["callee:00c591c0:8"]]
+ 005aa17c ["INT_ADD", "register:40f0:8", ["const:5aa17c:8", "const:4:8"]]
+ 005aa17c ["CALL", null, ["callee:00c591c0:8"]]
- 005aa16c bytes 71bb1a94
+ 005aa17c bytes 11bc1a94
- 005aa1b0 ["INT_ADD", "register:40f0:8", ["const:5aa1b0:8", "const:4:8"]]
- 005aa1b0 ["CALL", null, ["callee:005aa354:8"]]
+ 005aa1c0 ["INT_ADD", "register:40f0:8", ["const:5aa1c0:8", "const:4:8"]]
+ 005aa1c0 ["CALL", null, ["callee:005aa354:8"]]
- 005aa1b0 bytes 65000094
+ 005aa1c0 bytes 65000094
- 005aa214 ["INT_ADD", "register:40f0:8", ["const:5aa214:8", "const:4:8"]]
- 005aa214 ["CALL", null, ["callee:005aa2e4:8"]]
+ 005aa224 ["INT_ADD", "register:40f0:8", ["const:5aa224:8", "const:4:8"]]
+ 005aa224 ["CALL", null, ["callee:005aa2e4:8"]]
- 005aa214 bytes 30000094
+ 005aa224 bytes 30000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d8b822ed3b90060e71c4ae5fe565603"></a>

### [`005aa254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa254.md) → [`005aa264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa264.md) FUN_005aa264

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005aa114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa114.md) · 呼出先 2件 [`005aa574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa574.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005aa124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md) · 呼出先 2件 [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa2a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa254.md#insn-005aa2a8)
- 新版 [`005aa2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa264.md#insn-005aa2b8)

~~~diff
- 005aa2a8 ["INT_ADD", "register:40f0:8", ["const:5aa2a8:8", "const:4:8"]]
- 005aa2a8 ["CALL", null, ["callee:005aa584:8"]]
+ 005aa2b8 ["INT_ADD", "register:40f0:8", ["const:5aa2b8:8", "const:4:8"]]
+ 005aa2b8 ["CALL", null, ["callee:005aa584:8"]]
- 005aa2a8 bytes b3000094
+ 005aa2b8 bytes b3000094
~~~


<a id="compare-93a32ab7f4a1da0f9769d9fa4e6fa6c2"></a>

### [`005aa2e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa2e8.md) → [`005aa2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa2f8.md) FUN_005aa2f8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005aa574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa574.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa2e8.md#insn-005aa328)
- 新版 [`005aa338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa2f8.md#insn-005aa338)

~~~diff
- 005aa328 ["INT_ADD", "register:40f0:8", ["const:5aa328:8", "const:4:8"]]
- 005aa328 ["CALL", null, ["callee:005aa584:8"]]
+ 005aa338 ["INT_ADD", "register:40f0:8", ["const:5aa338:8", "const:4:8"]]
+ 005aa338 ["CALL", null, ["callee:005aa584:8"]]
- 005aa328 bytes 93000094
+ 005aa338 bytes 93000094
~~~


<a id="compare-266a5a35b4af37bd95b68f03f877104d"></a>

### [`005aa344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa344.md) → [`005aa354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md) FUN_005aa354

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`005aa114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa114.md) [`00749ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00749/00749ddc.md) [`009ab624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab624.md) [`009b4134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4134.md) [`009b6d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6d84.md) · 呼出先 7件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005aa46c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa46c.md) [`005aa560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa560.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 5件 [`005aa124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md) [`00749de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749de8.md) [`009ab98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab98c.md) [`009b449c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b449c.md) [`009b70ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b70ec.md) · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005aa47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa47c.md) [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa344.md#insn-005aa398) · [`005aa3dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa344.md#insn-005aa3dc) · [`005aa3f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa344.md#insn-005aa3f4)
- 新版 [`005aa3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md#insn-005aa3a8) · [`005aa3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md#insn-005aa3ec) · [`005aa404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md#insn-005aa404)

~~~diff
- 005aa398 ["INT_ADD", "register:40f0:8", ["const:5aa398:8", "const:4:8"]]
- 005aa398 ["CALL", null, ["callee:0043be90:8"]]
+ 005aa3a8 ["INT_ADD", "register:40f0:8", ["const:5aa3a8:8", "const:4:8"]]
+ 005aa3a8 ["CALL", null, ["callee:0043be90:8"]]
- 005aa398 bytes ba46fa97
+ 005aa3a8 bytes ba46fa97
- 005aa3dc ["INT_ADD", "register:40f0:8", ["const:5aa3dc:8", "const:4:8"]]
- 005aa3dc ["CALL", null, ["callee:00c591c0:8"]]
+ 005aa3ec ["INT_ADD", "register:40f0:8", ["const:5aa3ec:8", "const:4:8"]]
+ 005aa3ec ["CALL", null, ["callee:00c591c0:8"]]
- 005aa3dc bytes d5ba1a94
+ 005aa3ec bytes 75bb1a94
- 005aa3f4 ["INT_ADD", "register:40f0:8", ["const:5aa3f4:8", "const:4:8"]]
- 005aa3f4 ["CALL", null, ["callee:00c59330:8"]]
+ 005aa404 ["INT_ADD", "register:40f0:8", ["const:5aa404:8", "const:4:8"]]
+ 005aa404 ["CALL", null, ["callee:00c59330:8"]]
- 005aa3f4 bytes 2bbb1a94
+ 005aa404 bytes cbbb1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-125651f3e76664b4240530ff6ff8ac50"></a>

### [`005aa46c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa46c.md) → [`005aa47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa47c.md) FUN_005aa47c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005aa344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa344.md) · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 1件 [`005aa354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa46c.md#insn-005aa4a4) · [`005aa4d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa46c.md#insn-005aa4d8) · [`005aa504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa46c.md#insn-005aa504)
- 新版 [`005aa4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa47c.md#insn-005aa4b4) · [`005aa4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa47c.md#insn-005aa4e8) · [`005aa514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa47c.md#insn-005aa514)

~~~diff
- 005aa4a4 ["INT_ADD", "register:40f0:8", ["const:5aa4a4:8", "const:4:8"]]
- 005aa4a4 ["CALL", null, ["callee:0043be90:8"]]
+ 005aa4b4 ["INT_ADD", "register:40f0:8", ["const:5aa4b4:8", "const:4:8"]]
+ 005aa4b4 ["CALL", null, ["callee:0043be90:8"]]
- 005aa4a4 bytes 7746fa97
+ 005aa4b4 bytes 7746fa97
- 005aa4d8 ["INT_ADD", "register:40f0:8", ["const:5aa4d8:8", "const:4:8"]]
- 005aa4d8 ["CALL", null, ["callee:0043be90:8"]]
+ 005aa4e8 ["INT_ADD", "register:40f0:8", ["const:5aa4e8:8", "const:4:8"]]
+ 005aa4e8 ["CALL", null, ["callee:0043be90:8"]]
- 005aa4d8 bytes 6a46fa97
+ 005aa4e8 bytes 6a46fa97
- 005aa504 ["INT_ADD", "register:40f0:8", ["const:5aa504:8", "const:4:8"]]
- 005aa504 ["CALL", null, ["callee:0043be90:8"]]
+ 005aa514 ["INT_ADD", "register:40f0:8", ["const:5aa514:8", "const:4:8"]]
+ 005aa514 ["CALL", null, ["callee:0043be90:8"]]
- 005aa504 bytes 5f46fa97
+ 005aa514 bytes 5f46fa97
~~~


<a id="compare-f607be6adc60f9a766c33ee30507d0eb"></a>

### [`005aa574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa574.md) → [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md) FUN_005aa584

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`005a9218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9218.md) [`005a9ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9ae4.md) [`005aa00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa00c.md) [`005aa254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa254.md) [`005aa2e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa2e8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 9件 [`005a9228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9228.md) [`005a9af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9af4.md) [`005aa01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa01c.md) [`005aa264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa264.md) [`005aa2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa2f8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa5a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa574.md#insn-005aa5a8) · [`005aa5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa574.md#insn-005aa5c4) · [`005aa5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa574.md#insn-005aa5d4)
- 新版 [`005aa5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md#insn-005aa5b8) · [`005aa5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md#insn-005aa5d4) · [`005aa5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md#insn-005aa5e4)

~~~diff
- 005aa5a8 ["INT_ADD", "register:40f0:8", ["const:5aa5a8:8", "const:4:8"]]
- 005aa5a8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005aa5b8 ["INT_ADD", "register:40f0:8", ["const:5aa5b8:8", "const:4:8"]]
+ 005aa5b8 ["CALL", null, ["callee:00c591e0:8"]]
- 005aa5a8 bytes 6aba1a94
+ 005aa5b8 bytes 0abb1a94
- 005aa5c4 ["INT_ADD", "register:40f0:8", ["const:5aa5c4:8", "const:4:8"]]
- 005aa5c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005aa5d4 ["INT_ADD", "register:40f0:8", ["const:5aa5d4:8", "const:4:8"]]
+ 005aa5d4 ["CALL", null, ["callee:00c591e0:8"]]
- 005aa5c4 bytes 63ba1a94
+ 005aa5d4 bytes 03bb1a94
- 005aa5d4 ["INT_ADD", "register:40f0:8", ["const:5aa5d4:8", "const:4:8"]]
- 005aa5d4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005aa5e4 ["INT_ADD", "register:40f0:8", ["const:5aa5e4:8", "const:4:8"]]
+ 005aa5e4 ["CALL", null, ["callee:00c591e0:8"]]
- 005aa5d4 bytes 5fba1a94
+ 005aa5e4 bytes ffba1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f396800fdc0a68634e2a18bf531b2b57"></a>

### [`005ac68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac68c.md) → [`005ac69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac69c.md) FUN_005ac69c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00451afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00451/00451afc.md) [`0059c2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059c/0059c2a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ff0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ac6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac68c.md#insn-005ac6b8) · [`005ac6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac68c.md#insn-005ac6e4) · [`005ac6f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac68c.md#insn-005ac6f4)
- 新版 [`005ac6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac69c.md#insn-005ac6c8) · [`005ac6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac69c.md#insn-005ac6f4) · [`005ac704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac69c.md#insn-005ac704)

~~~diff
- 005ac6b8 ["INT_ADD", "register:40f0:8", ["const:5ac6b8:8", "const:4:8"]]
- 005ac6b8 ["CALL", null, ["callee:0059c2b4:8"]]
+ 005ac6c8 ["INT_ADD", "register:40f0:8", ["const:5ac6c8:8", "const:4:8"]]
+ 005ac6c8 ["CALL", null, ["callee:0059c2b4:8"]]
- 005ac6b8 bytes fbbeff97
+ 005ac6c8 bytes fbbeff97
- 005ac6e4 ["INT_ADD", "register:40f0:8", ["const:5ac6e4:8", "const:4:8"]]
- 005ac6e4 ["CALL", null, ["callee:00c59280:8"]]
+ 005ac6f4 ["INT_ADD", "register:40f0:8", ["const:5ac6f4:8", "const:4:8"]]
+ 005ac6f4 ["CALL", null, ["callee:00c59280:8"]]
- 005ac6e4 bytes 43b21a94
+ 005ac6f4 bytes e3b21a94
- 005ac6f4 ["INT_ADD", "register:40f0:8", ["const:5ac6f4:8", "const:4:8"]]
- 005ac6f4 ["CALL", null, ["callee:00451b0c:8"]]
+ 005ac704 ["INT_ADD", "register:40f0:8", ["const:5ac704:8", "const:4:8"]]
+ 005ac704 ["CALL", null, ["callee:00451b0c:8"]]
- 005ac6f4 bytes 0295fa97
+ 005ac704 bytes 0295fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7ddb0ed9b8fc2677d66b14739adbf57"></a>

### [`005ad220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad220.md) → [`005ad230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad230.md) FUN_005ad230

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ad23c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad220.md#insn-005ad23c) · [`005ad25c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad220.md#insn-005ad25c)
- 新版 [`005ad24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad230.md#insn-005ad24c) · [`005ad26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad230.md#insn-005ad26c)

~~~diff
- 005ad23c ["INT_ADD", "register:40f0:8", ["const:5ad23c:8", "const:4:8"]]
- 005ad23c ["CALL", null, ["callee:00c55020:8"]]
+ 005ad24c ["INT_ADD", "register:40f0:8", ["const:5ad24c:8", "const:4:8"]]
+ 005ad24c ["CALL", null, ["callee:00c55020:8"]]
- 005ad23c bytes d59e1a94
+ 005ad24c bytes 759f1a94
- 005ad25c ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad25c ["INT_ADD", "register:40f0:8", ["const:5ad25c:8", "const:4:8"]]
- 005ad25c ["CALLIND", null, ["register:0:8"]]
+ 005ad26c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ad26c ["INT_ADD", "register:40f0:8", ["const:5ad26c:8", "const:4:8"]]
+ 005ad26c ["CALLIND", null, ["register:0:8"]]
- 005ad25c bytes 00013fd6
+ 005ad26c bytes 00013fd6
~~~


<a id="compare-b91f9dddbc3131dda116c5c9f54bc2a1"></a>

### [`005ad270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad270.md) → [`005ad280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad280.md) FUN_005ad280

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005ace34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ace34.md) · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005ace44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ad28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad270.md#insn-005ad28c)
- 新版 [`005ad29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad280.md#insn-005ad29c)

~~~diff
- 005ad28c ["INT_ADD", "register:40f0:8", ["const:5ad28c:8", "const:4:8"]]
- 005ad28c ["CALL", null, ["callee:00c591e0:8"]]
+ 005ad29c ["INT_ADD", "register:40f0:8", ["const:5ad29c:8", "const:4:8"]]
+ 005ad29c ["CALL", null, ["callee:00c591e0:8"]]
- 005ad28c bytes 31af1a94
+ 005ad29c bytes d1af1a94
~~~


<a id="compare-1034839703d2e09f3bf574f4ea8c6877"></a>

### [`005ad678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad678.md) → [`005ad688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad688.md) FUN_005ad688

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ad694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad678.md#insn-005ad694) · [`005ad6a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad678.md#insn-005ad6a8) · [`005ad6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad678.md#insn-005ad6c8)
- 新版 [`005ad6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad688.md#insn-005ad6a4) · [`005ad6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad688.md#insn-005ad6b8) · [`005ad6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad688.md#insn-005ad6d8)

~~~diff
- 005ad694 ["INT_ADD", "register:40f0:8", ["const:5ad694:8", "const:4:8"]]
- 005ad694 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ad6a4 ["INT_ADD", "register:40f0:8", ["const:5ad6a4:8", "const:4:8"]]
+ 005ad6a4 ["CALL", null, ["callee:00c591e0:8"]]
- 005ad694 bytes 2fae1a94
+ 005ad6a4 bytes cfae1a94
- 005ad6a8 ["INT_ADD", "register:40f0:8", ["const:5ad6a8:8", "const:4:8"]]
- 005ad6a8 ["CALL", null, ["callee:00c55020:8"]]
+ 005ad6b8 ["INT_ADD", "register:40f0:8", ["const:5ad6b8:8", "const:4:8"]]
+ 005ad6b8 ["CALL", null, ["callee:00c55020:8"]]
- 005ad6a8 bytes ba9d1a94
+ 005ad6b8 bytes 5a9e1a94
- 005ad6c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad6c8 ["INT_ADD", "register:40f0:8", ["const:5ad6c8:8", "const:4:8"]]
- 005ad6c8 ["CALLIND", null, ["register:0:8"]]
+ 005ad6d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ad6d8 ["INT_ADD", "register:40f0:8", ["const:5ad6d8:8", "const:4:8"]]
+ 005ad6d8 ["CALLIND", null, ["register:0:8"]]
- 005ad6c8 bytes 00013fd6
+ 005ad6d8 bytes 00013fd6
~~~


<a id="compare-01d759aba2d3d5d9968980805e79b97a"></a>

### [`005ad6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad6dc.md) → [`005ad6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad6ec.md) FUN_005ad6ec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b4980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4980.md) · 呼出先 2件 [`005afb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005af/005afb70.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005b4990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md) · 呼出先 2件 [`005afb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afb80.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ad718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad6dc.md#insn-005ad718) · [`005ad744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad6dc.md#insn-005ad744) · [`005ad754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad6dc.md#insn-005ad754)
- 新版 [`005ad728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad6ec.md#insn-005ad728) · [`005ad754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad6ec.md#insn-005ad754) · [`005ad764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad6ec.md#insn-005ad764)

~~~diff
- 005ad718 ["COPY", "register:0:8", ["register:4048:8"]]
- 005ad718 ["INT_ADD", "register:40f0:8", ["const:5ad718:8", "const:4:8"]]
- 005ad718 ["CALLIND", null, ["register:0:8"]]
+ 005ad728 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005ad728 ["INT_ADD", "register:40f0:8", ["const:5ad728:8", "const:4:8"]]
+ 005ad728 ["CALLIND", null, ["register:0:8"]]
- 005ad718 bytes 20013fd6
+ 005ad728 bytes 20013fd6
- 005ad744 ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad744 ["INT_ADD", "register:40f0:8", ["const:5ad744:8", "const:4:8"]]
- 005ad744 ["CALLIND", null, ["register:0:8"]]
+ 005ad754 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ad754 ["INT_ADD", "register:40f0:8", ["const:5ad754:8", "const:4:8"]]
+ 005ad754 ["CALLIND", null, ["register:0:8"]]
- 005ad744 bytes 00013fd6
+ 005ad754 bytes 00013fd6
- 005ad754 ["INT_ADD", "register:40f0:8", ["const:5ad754:8", "const:4:8"]]
- 005ad754 ["CALL", null, ["callee:005afb80:8"]]
+ 005ad764 ["INT_ADD", "register:40f0:8", ["const:5ad764:8", "const:4:8"]]
+ 005ad764 ["CALL", null, ["callee:005afb80:8"]]
- 005ad754 bytes 07090094
+ 005ad764 bytes 07090094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98f279b1731e05d428b213a0be74bccb"></a>

### [`005ad7a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad7a8.md) → [`005ad7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad7b8.md) FUN_005ad7b8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b4980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4980.md) · 呼出先 2件 [`0058f794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f794.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005b4990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md) · 呼出先 2件 [`0058f7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f7a4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ad7e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad7a8.md#insn-005ad7e4) · [`005ad810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad7a8.md#insn-005ad810) · [`005ad820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad7a8.md#insn-005ad820)
- 新版 [`005ad7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad7b8.md#insn-005ad7f4) · [`005ad820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad7b8.md#insn-005ad820) · [`005ad830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad7b8.md#insn-005ad830)

~~~diff
- 005ad7e4 ["COPY", "register:0:8", ["register:4048:8"]]
- 005ad7e4 ["INT_ADD", "register:40f0:8", ["const:5ad7e4:8", "const:4:8"]]
- 005ad7e4 ["CALLIND", null, ["register:0:8"]]
+ 005ad7f4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005ad7f4 ["INT_ADD", "register:40f0:8", ["const:5ad7f4:8", "const:4:8"]]
+ 005ad7f4 ["CALLIND", null, ["register:0:8"]]
- 005ad7e4 bytes 20013fd6
+ 005ad7f4 bytes 20013fd6
- 005ad810 ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad810 ["INT_ADD", "register:40f0:8", ["const:5ad810:8", "const:4:8"]]
- 005ad810 ["CALLIND", null, ["register:0:8"]]
+ 005ad820 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ad820 ["INT_ADD", "register:40f0:8", ["const:5ad820:8", "const:4:8"]]
+ 005ad820 ["CALLIND", null, ["register:0:8"]]
- 005ad810 bytes 00013fd6
+ 005ad820 bytes 00013fd6
- 005ad820 ["INT_ADD", "register:40f0:8", ["const:5ad820:8", "const:4:8"]]
- 005ad820 ["CALL", null, ["callee:0058f7a4:8"]]
+ 005ad830 ["INT_ADD", "register:40f0:8", ["const:5ad830:8", "const:4:8"]]
+ 005ad830 ["CALL", null, ["callee:0058f7a4:8"]]
- 005ad820 bytes dd87ff97
+ 005ad830 bytes dd87ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-413966d3a553a5ac40905855754a4d26"></a>

### [`005adb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adb54.md) → [`005adb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adb64.md) FUN_005adb64

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005adb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adb54.md#insn-005adb70)
- 新版 [`005adb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adb64.md#insn-005adb80)

~~~diff
- 005adb70 ["INT_ADD", "register:40f0:8", ["const:5adb70:8", "const:4:8"]]
- 005adb70 ["CALL", null, ["callee:00c591e0:8"]]
+ 005adb80 ["INT_ADD", "register:40f0:8", ["const:5adb80:8", "const:4:8"]]
+ 005adb80 ["CALL", null, ["callee:00c591e0:8"]]
- 005adb70 bytes f8ac1a94
+ 005adb80 bytes 98ad1a94
~~~


<a id="compare-589584e78648cedbf111c1daf492758a"></a>

### [`005adb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adb94.md) → [`005adba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adba4.md) FUN_005adba4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005ace34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ace34.md) · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005ace44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005adbb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adb94.md#insn-005adbb0) · [`005adbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adb94.md#insn-005adbbc)
- 新版 [`005adbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adba4.md#insn-005adbc0) · [`005adbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adba4.md#insn-005adbcc)

~~~diff
- 005adbb0 ["INT_ADD", "register:40f0:8", ["const:5adbb0:8", "const:4:8"]]
- 005adbb0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005adbc0 ["INT_ADD", "register:40f0:8", ["const:5adbc0:8", "const:4:8"]]
+ 005adbc0 ["CALL", null, ["callee:00c591e0:8"]]
- 005adbb0 bytes e8ac1a94
+ 005adbc0 bytes 88ad1a94
- 005adbbc ["INT_ADD", "register:40f0:8", ["const:5adbbc:8", "const:4:8"]]
- 005adbbc ["CALL", null, ["callee:00c591b0:8"]]
+ 005adbcc ["INT_ADD", "register:40f0:8", ["const:5adbcc:8", "const:4:8"]]
+ 005adbcc ["CALL", null, ["callee:00c591b0:8"]]
- 005adbbc bytes d9ac1a94
+ 005adbcc bytes 79ad1a94
~~~


<a id="compare-2a6012ffa17da3ed776eb8dbf62123a9"></a>

### [`005aec10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aec10.md) → [`005aec20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec20.md) FUN_005aec20

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aec2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aec10.md#insn-005aec2c) · [`005aec40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aec10.md#insn-005aec40) · [`005aec60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aec10.md#insn-005aec60)
- 新版 [`005aec3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec20.md#insn-005aec3c) · [`005aec50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec20.md#insn-005aec50) · [`005aec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec20.md#insn-005aec70)

~~~diff
- 005aec2c ["INT_ADD", "register:40f0:8", ["const:5aec2c:8", "const:4:8"]]
- 005aec2c ["CALL", null, ["callee:00c591e0:8"]]
+ 005aec3c ["INT_ADD", "register:40f0:8", ["const:5aec3c:8", "const:4:8"]]
+ 005aec3c ["CALL", null, ["callee:00c591e0:8"]]
- 005aec2c bytes c9a81a94
+ 005aec3c bytes 69a91a94
- 005aec40 ["INT_ADD", "register:40f0:8", ["const:5aec40:8", "const:4:8"]]
- 005aec40 ["CALL", null, ["callee:00c55020:8"]]
+ 005aec50 ["INT_ADD", "register:40f0:8", ["const:5aec50:8", "const:4:8"]]
+ 005aec50 ["CALL", null, ["callee:00c55020:8"]]
- 005aec40 bytes 54981a94
+ 005aec50 bytes f4981a94
- 005aec60 ["COPY", "register:0:8", ["register:4040:8"]]
- 005aec60 ["INT_ADD", "register:40f0:8", ["const:5aec60:8", "const:4:8"]]
- 005aec60 ["CALLIND", null, ["register:0:8"]]
+ 005aec70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005aec70 ["INT_ADD", "register:40f0:8", ["const:5aec70:8", "const:4:8"]]
+ 005aec70 ["CALLIND", null, ["register:0:8"]]
- 005aec60 bytes 00013fd6
+ 005aec70 bytes 00013fd6
~~~


<a id="compare-d595456f334f67b7ae41e8a757960718"></a>

### [`005aec74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aec74.md) → [`005aec84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec84.md) FUN_005aec84

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005ad2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad2b0.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005ad2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad2c0.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aec90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aec74.md#insn-005aec90) · [`005aeca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aec74.md#insn-005aeca4) · [`005aecb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aec74.md#insn-005aecb8)
- 新版 [`005aeca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec84.md#insn-005aeca0) · [`005aecb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec84.md#insn-005aecb4) · [`005aecc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec84.md#insn-005aecc8)

~~~diff
- 005aec90 ["INT_ADD", "register:40f0:8", ["const:5aec90:8", "const:4:8"]]
- 005aec90 ["CALL", null, ["callee:00c591e0:8"]]
+ 005aeca0 ["INT_ADD", "register:40f0:8", ["const:5aeca0:8", "const:4:8"]]
+ 005aeca0 ["CALL", null, ["callee:00c591e0:8"]]
- 005aec90 bytes b0a81a94
+ 005aeca0 bytes 50a91a94
- 005aeca4 ["INT_ADD", "register:40f0:8", ["const:5aeca4:8", "const:4:8"]]
- 005aeca4 ["CALL", null, ["callee:00c55020:8"]]
+ 005aecb4 ["INT_ADD", "register:40f0:8", ["const:5aecb4:8", "const:4:8"]]
+ 005aecb4 ["CALL", null, ["callee:00c55020:8"]]
- 005aeca4 bytes 3b981a94
+ 005aecb4 bytes db981a94
- 005aecb8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005aecb8 ["INT_ADD", "register:40f0:8", ["const:5aecb8:8", "const:4:8"]]
- 005aecb8 ["CALLIND", null, ["register:0:8"]]
+ 005aecc8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005aecc8 ["INT_ADD", "register:40f0:8", ["const:5aecc8:8", "const:4:8"]]
+ 005aecc8 ["CALLIND", null, ["register:0:8"]]
- 005aecb8 bytes 00013fd6
+ 005aecc8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a50ed4cb54c1c0d9906fe9f54418afd4"></a>

### [`005afb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005af/005afb70.md) → [`005afb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afb80.md) FUN_005afb80

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005ad6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad6dc.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005ad6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad6ec.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005afbdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005af/005afb70.md#insn-005afbdc) · [`005afbec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005af/005afb70.md#insn-005afbec) · [`005afc0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005af/005afb70.md#insn-005afc0c)
- 新版 [`005afbec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afb80.md#insn-005afbec) · [`005afbfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afb80.md#insn-005afbfc) · [`005afc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afb80.md#insn-005afc1c)

~~~diff
- 005afbdc ["COPY", "register:0:8", ["register:4040:8"]]
- 005afbdc ["INT_ADD", "register:40f0:8", ["const:5afbdc:8", "const:4:8"]]
- 005afbdc ["CALLIND", null, ["register:0:8"]]
+ 005afbec ["COPY", "register:0:8", ["register:4040:8"]]
+ 005afbec ["INT_ADD", "register:40f0:8", ["const:5afbec:8", "const:4:8"]]
+ 005afbec ["CALLIND", null, ["register:0:8"]]
- 005afbdc bytes 00013fd6
+ 005afbec bytes 00013fd6
- 005afbec ["COPY", "register:0:8", ["register:4040:8"]]
- 005afbec ["INT_ADD", "register:40f0:8", ["const:5afbec:8", "const:4:8"]]
- 005afbec ["CALLIND", null, ["register:0:8"]]
+ 005afbfc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005afbfc ["INT_ADD", "register:40f0:8", ["const:5afbfc:8", "const:4:8"]]
+ 005afbfc ["CALLIND", null, ["register:0:8"]]
- 005afbec bytes 00013fd6
+ 005afbfc bytes 00013fd6
- 005afc0c ["COPY", "register:0:8", ["register:4040:8"]]
- 005afc0c ["INT_ADD", "register:40f0:8", ["const:5afc0c:8", "const:4:8"]]
- 005afc0c ["CALLIND", null, ["register:0:8"]]
+ 005afc1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005afc1c ["INT_ADD", "register:40f0:8", ["const:5afc1c:8", "const:4:8"]]
+ 005afc1c ["CALLIND", null, ["register:0:8"]]
- 005afc0c bytes 00013fd6
+ 005afc1c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9d41d1d8e826b57d576808a6f0171fe"></a>

### [`005b0068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0068.md) → [`005b0078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0078.md) FUN_005b0078

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 11件 [`005b01dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b01dc.md) [`005b01f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b01f8.md) [`005b034c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b034c.md) [`005b04b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b04b0.md) [`005b0530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0530.md) · 呼出先 7件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00904f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00904/00904f44.md) [`009e1fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1fc0.md) [`009e5704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e5/009e5704.md)
- 新版 呼出元 11件 [`005b01ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b01ec.md) [`005b0208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0208.md) [`005b035c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b035c.md) [`005b04c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b04c0.md) [`005b0540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0540.md) · 呼出先 7件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`009052ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009052ac.md) [`009e2328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e2328.md) [`009e5a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e5/009e5a6c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b0080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0068.md#insn-005b0080) · [`005b0094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0068.md#insn-005b0094) · [`005b009c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0068.md#insn-005b009c)
- 新版 [`005b0090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0078.md#insn-005b0090) · [`005b00a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0078.md#insn-005b00a4) · [`005b00ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0078.md#insn-005b00ac)

~~~diff
- 005b0080 ["INT_ADD", "register:40f0:8", ["const:5b0080:8", "const:4:8"]]
- 005b0080 ["CALL", null, ["callee:00852654:8"]]
+ 005b0090 ["INT_ADD", "register:40f0:8", ["const:5b0090:8", "const:4:8"]]
+ 005b0090 ["CALL", null, ["callee:00852654:8"]]
- 005b0080 bytes 1f890a94
+ 005b0090 bytes 71890a94
- 005b0094 ["INT_ADD", "register:40f0:8", ["const:5b0094:8", "const:4:8"]]
- 005b0094 ["CALL", null, ["callee:009052ac:8"]]
+ 005b00a4 ["INT_ADD", "register:40f0:8", ["const:5b00a4:8", "const:4:8"]]
+ 005b00a4 ["CALL", null, ["callee:009052ac:8"]]
- 005b0094 bytes ac530d94
+ 005b00a4 bytes 82540d94
- 005b009c ["INT_ADD", "register:40f0:8", ["const:5b009c:8", "const:4:8"]]
- 005b009c ["CALL", null, ["callee:00852654:8"]]
+ 005b00ac ["INT_ADD", "register:40f0:8", ["const:5b00ac:8", "const:4:8"]]
+ 005b00ac ["CALL", null, ["callee:00852654:8"]]
- 005b009c bytes 18890a94
+ 005b00ac bytes 6a890a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bfcdf3215863e5d9761b73ee68072e87"></a>

### [`005b01dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b01dc.md) → [`005b01ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b01ec.md) FUN_005b01ec

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a48f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a48/00a48f48.md) · 呼出先 1件 [`005b0068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0068.md)
- 新版 呼出元 1件 [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) · 呼出先 1件 [`005b0078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0078.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b01e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b01dc.md#insn-005b01e8)
- 新版 [`005b01f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b01ec.md#insn-005b01f8)

~~~diff
- 005b01e8 ["INT_ADD", "register:40f0:8", ["const:5b01e8:8", "const:4:8"]]
- 005b01e8 ["CALL", null, ["callee:005b0078:8"]]
+ 005b01f8 ["INT_ADD", "register:40f0:8", ["const:5b01f8:8", "const:4:8"]]
+ 005b01f8 ["CALL", null, ["callee:005b0078:8"]]
- 005b01e8 bytes a0ffff97
+ 005b01f8 bytes a0ffff97
~~~


<a id="compare-843147aae0bba0e7361e7620a4227d0f"></a>

### [`005b01f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b01f8.md) → [`005b0208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0208.md) FUN_005b0208

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a48f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a48/00a48f48.md) · 呼出先 8件 [`005b0068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0068.md) [`00662c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00662/00662c68.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008c3d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008c3/008c3d28.md) [`00904f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00904/00904f44.md)
- 新版 呼出元 1件 [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) · 呼出先 8件 [`005b0078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0078.md) [`00662c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00662/00662c78.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008c4090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c4/008c4090.md) [`009052ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009052ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b0208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b01f8.md#insn-005b0208) · [`005b0214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b01f8.md#insn-005b0214) · [`005b0238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b01f8.md#insn-005b0238)
- 新版 [`005b0218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0208.md#insn-005b0218) · [`005b0224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0208.md#insn-005b0224) · [`005b0248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0208.md#insn-005b0248)

~~~diff
- 005b0208 ["INT_ADD", "register:40f0:8", ["const:5b0208:8", "const:4:8"]]
- 005b0208 ["CALL", null, ["callee:005b0078:8"]]
+ 005b0218 ["INT_ADD", "register:40f0:8", ["const:5b0218:8", "const:4:8"]]
+ 005b0218 ["CALL", null, ["callee:005b0078:8"]]
- 005b0208 bytes 98ffff97
+ 005b0218 bytes 98ffff97
- 005b0214 ["INT_ADD", "register:40f0:8", ["const:5b0214:8", "const:4:8"]]
- 005b0214 ["CALL", null, ["callee:005b0078:8"]]
+ 005b0224 ["INT_ADD", "register:40f0:8", ["const:5b0224:8", "const:4:8"]]
+ 005b0224 ["CALL", null, ["callee:005b0078:8"]]
- 005b0214 bytes 95ffff97
+ 005b0224 bytes 95ffff97
- 005b0238 ["INT_ADD", "register:40f0:8", ["const:5b0238:8", "const:4:8"]]
- 005b0238 ["CALL", null, ["callee:005b0078:8"]]
+ 005b0248 ["INT_ADD", "register:40f0:8", ["const:5b0248:8", "const:4:8"]]
+ 005b0248 ["CALL", null, ["callee:005b0078:8"]]
- 005b0238 bytes 8cffff97
+ 005b0248 bytes 8cffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54e84c8c64311c94b7f6c03ac6755c07"></a>

### [`005b0454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0454.md) → [`005b0464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0464.md) FUN_005b0464

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a48f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a48/00a48f48.md) · 呼出先 2件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008c3d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008c3/008c3d28.md)
- 新版 呼出元 1件 [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008c4090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c4/008c4090.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b0464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0454.md#insn-005b0464) · [`005b0478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0454.md#insn-005b0478)
- 新版 [`005b0474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0464.md#insn-005b0474) · [`005b0488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0464.md#insn-005b0488)

~~~diff
- 005b0464 ["INT_ADD", "register:40f0:8", ["const:5b0464:8", "const:4:8"]]
- 005b0464 ["CALL", null, ["callee:00852654:8"]]
+ 005b0474 ["INT_ADD", "register:40f0:8", ["const:5b0474:8", "const:4:8"]]
+ 005b0474 ["CALL", null, ["callee:00852654:8"]]
- 005b0464 bytes 26880a94
+ 005b0474 bytes 78880a94
- 005b0478 ["INT_ADD", "register:40f0:8", ["const:5b0478:8", "const:4:8"]]
- 005b0478 ["CALL", null, ["callee:008c4090:8"]]
+ 005b0488 ["INT_ADD", "register:40f0:8", ["const:5b0488:8", "const:4:8"]]
+ 005b0488 ["CALL", null, ["callee:008c4090:8"]]
- 005b0478 bytes 2c4e0c94
+ 005b0488 bytes 024f0c94
~~~


<a id="compare-e5feb1b784fa0ebb3cc44c920eb650b8"></a>

### [`005b04b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b04b0.md) → [`005b04c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b04c0.md) FUN_005b04c0

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a48f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a48/00a48f48.md) · 呼出先 4件 [`005b0068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0068.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008c3d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008c3/008c3d28.md) [`00aba2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aba/00aba2e0.md)
- 新版 呼出元 1件 [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) · 呼出先 4件 [`005b0078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0078.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008c4090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c4/008c4090.md) [`00aba564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00aba564.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b04c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b04b0.md#insn-005b04c0) · [`005b04cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b04b0.md#insn-005b04cc) · [`005b04dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b04b0.md#insn-005b04dc)
- 新版 [`005b04d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b04c0.md#insn-005b04d0) · [`005b04dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b04c0.md#insn-005b04dc) · [`005b04ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b04c0.md#insn-005b04ec)

~~~diff
- 005b04c0 ["INT_ADD", "register:40f0:8", ["const:5b04c0:8", "const:4:8"]]
- 005b04c0 ["CALL", null, ["callee:005b0078:8"]]
+ 005b04d0 ["INT_ADD", "register:40f0:8", ["const:5b04d0:8", "const:4:8"]]
+ 005b04d0 ["CALL", null, ["callee:005b0078:8"]]
- 005b04c0 bytes eafeff97
+ 005b04d0 bytes eafeff97
- 005b04cc ["INT_ADD", "register:40f0:8", ["const:5b04cc:8", "const:4:8"]]
- 005b04cc ["CALL", null, ["callee:00852654:8"]]
+ 005b04dc ["INT_ADD", "register:40f0:8", ["const:5b04dc:8", "const:4:8"]]
+ 005b04dc ["CALL", null, ["callee:00852654:8"]]
- 005b04cc bytes 0c880a94
+ 005b04dc bytes 5e880a94
- 005b04dc ["INT_ADD", "register:40f0:8", ["const:5b04dc:8", "const:4:8"]]
- 005b04dc ["CALL", null, ["callee:00aba564:8"]]
+ 005b04ec ["INT_ADD", "register:40f0:8", ["const:5b04ec:8", "const:4:8"]]
+ 005b04ec ["CALL", null, ["callee:00aba564:8"]]
- 005b04dc bytes 81271494
+ 005b04ec bytes 1e281494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55fd8313a46eebca20affad80b8889f2"></a>

### [`005b0abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0abc.md) → [`005b0acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0acc.md) FUN_005b0acc

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`005f69bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f6/005f69bc.md) [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) [`00a48f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a48/00a48f48.md) [`00a53028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a53/00a53028.md) · 呼出先 11件 [`0049f750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f750.md) [`005b0068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0068.md) [`005e1f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e1/005e1f08.md) [`005e1f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e1/005e1f20.md) [`00664bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00664/00664bb0.md)
- 新版 呼出元 4件 [`005f69cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f6/005f69cc.md) [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) [`00a532ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a53/00a532ac.md) · 呼出先 11件 [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md) [`005b0078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0078.md) [`005e1f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1f18.md) [`005e1f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1f30.md) [`00664bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b0ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0abc.md#insn-005b0ad8) · [`005b0ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0abc.md#insn-005b0ae4) · [`005b0af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0abc.md#insn-005b0af4)
- 新版 [`005b0ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0acc.md#insn-005b0ae8) · [`005b0af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0acc.md#insn-005b0af4) · [`005b0b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0acc.md#insn-005b0b04)

~~~diff
- 005b0ad8 ["INT_ADD", "register:40f0:8", ["const:5b0ad8:8", "const:4:8"]]
- 005b0ad8 ["CALL", null, ["callee:00852654:8"]]
+ 005b0ae8 ["INT_ADD", "register:40f0:8", ["const:5b0ae8:8", "const:4:8"]]
+ 005b0ae8 ["CALL", null, ["callee:00852654:8"]]
- 005b0ad8 bytes 89860a94
+ 005b0ae8 bytes db860a94
- 005b0ae4 ["INT_ADD", "register:40f0:8", ["const:5b0ae4:8", "const:4:8"]]
- 005b0ae4 ["CALL", null, ["callee:00803c54:8"]]
+ 005b0af4 ["INT_ADD", "register:40f0:8", ["const:5b0af4:8", "const:4:8"]]
+ 005b0af4 ["CALL", null, ["callee:00803c54:8"]]
- 005b0ae4 bytes 0c4c0994
+ 005b0af4 bytes 584c0994
- 005b0af4 ["INT_ADD", "register:40f0:8", ["const:5b0af4:8", "const:4:8"]]
- 005b0af4 ["CALL", null, ["callee:0066aa1c:8"]]
+ 005b0b04 ["INT_ADD", "register:40f0:8", ["const:5b0b04:8", "const:4:8"]]
+ 005b0b04 ["CALL", null, ["callee:0066aa1c:8"]]
- 005b0af4 bytes c6e70294
+ 005b0b04 bytes c6e70294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee8899ef297e1399db61d02060f62726"></a>

### [`005b0fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0fcc.md) → [`005b0fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0fdc.md) FUN_005b0fdc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005b251c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b251c.md) [`005b3530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3530.md) [`005b6d08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6d08.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005b1038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1038.md)
- 新版 呼出元 3件 [`005b252c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b252c.md) [`005b3540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3540.md) [`005b6d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6d18.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005b1048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1048.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b1004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0fcc.md#insn-005b1004) · [`005b100c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0fcc.md#insn-005b100c)
- 新版 [`005b1014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0fdc.md#insn-005b1014) · [`005b101c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0fdc.md#insn-005b101c)

~~~diff
- 005b1004 ["INT_ADD", "register:40f0:8", ["const:5b1004:8", "const:4:8"]]
- 005b1004 ["CALL", null, ["callee:0043be90:8"]]
+ 005b1014 ["INT_ADD", "register:40f0:8", ["const:5b1014:8", "const:4:8"]]
+ 005b1014 ["CALL", null, ["callee:0043be90:8"]]
- 005b1004 bytes 9f2bfa97
+ 005b1014 bytes 9f2bfa97
- 005b100c ["INT_ADD", "register:40f0:8", ["const:5b100c:8", "const:4:8"]]
- 005b100c ["CALL", null, ["callee:005b1048:8"]]
+ 005b101c ["INT_ADD", "register:40f0:8", ["const:5b101c:8", "const:4:8"]]
+ 005b101c ["CALL", null, ["callee:005b1048:8"]]
- 005b100c bytes 0b000094
+ 005b101c bytes 0b000094
~~~


<a id="compare-4e3f76e9de1ca91ab5137dfd0d6fa2fb"></a>

### [`005b1728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1728.md) → [`005b1738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1738.md) FUN_005b1738

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00852508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/00852508.md) · 呼出先 2件 [`0087abbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087a/0087abbc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00852660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852660.md) · 呼出先 2件 [`0087af24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087af24.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b173c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1728.md#insn-005b173c) · [`005b1744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1728.md#insn-005b1744)
- 新版 [`005b174c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1738.md#insn-005b174c) · [`005b1754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1738.md#insn-005b1754)

~~~diff
- 005b173c ["INT_ADD", "register:40f0:8", ["const:5b173c:8", "const:4:8"]]
- 005b173c ["CALL", null, ["callee:00c591c0:8"]]
+ 005b174c ["INT_ADD", "register:40f0:8", ["const:5b174c:8", "const:4:8"]]
+ 005b174c ["CALL", null, ["callee:00c591c0:8"]]
- 005b173c bytes fd9d1a94
+ 005b174c bytes 9d9e1a94
- 005b1744 ["INT_ADD", "register:40f0:8", ["const:5b1744:8", "const:4:8"]]
- 005b1744 ["CALL", null, ["callee:0087af24:8"]]
+ 005b1754 ["INT_ADD", "register:40f0:8", ["const:5b1754:8", "const:4:8"]]
+ 005b1754 ["CALL", null, ["callee:0087af24:8"]]
- 005b1744 bytes 1e250b94
+ 005b1754 bytes f4250b94
~~~


<a id="compare-a09f4fc7e949b8ec6b9a7eaf59eac825"></a>

### [`005b1798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1798.md) → [`005b17a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b17a8.md) FUN_005b17a8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`008495f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/008495f0.md) [`00852508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/00852508.md) · 呼出先 4件 [`005b5610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5610.md) [`005b5680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5680.md) [`0087ad80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087a/0087ad80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`00849748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849748.md) [`00852660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852660.md) · 呼出先 4件 [`005b5620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md) [`005b5690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5690.md) [`0087b0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087b0e8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b17b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1798.md#insn-005b17b4) · [`005b17e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1798.md#insn-005b17e4) · [`005b17f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1798.md#insn-005b17f0)
- 新版 [`005b17c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b17a8.md#insn-005b17c4) · [`005b17f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b17a8.md#insn-005b17f4) · [`005b1800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b17a8.md#insn-005b1800)

~~~diff
- 005b17b4 ["INT_ADD", "register:40f0:8", ["const:5b17b4:8", "const:4:8"]]
- 005b17b4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b17c4 ["INT_ADD", "register:40f0:8", ["const:5b17c4:8", "const:4:8"]]
+ 005b17c4 ["CALL", null, ["callee:00c591e0:8"]]
- 005b17b4 bytes e79d1a94
+ 005b17c4 bytes 879e1a94
- 005b17e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b17e4 ["INT_ADD", "register:40f0:8", ["const:5b17e4:8", "const:4:8"]]
- 005b17e4 ["CALLIND", null, ["register:0:8"]]
+ 005b17f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b17f4 ["INT_ADD", "register:40f0:8", ["const:5b17f4:8", "const:4:8"]]
+ 005b17f4 ["CALLIND", null, ["register:0:8"]]
- 005b17e4 bytes 00013fd6
+ 005b17f4 bytes 00013fd6
- 005b17f0 ["INT_ADD", "register:40f0:8", ["const:5b17f0:8", "const:4:8"]]
- 005b17f0 ["CALL", null, ["callee:005b5690:8"]]
+ 005b1800 ["INT_ADD", "register:40f0:8", ["const:5b1800:8", "const:4:8"]]
+ 005b1800 ["CALL", null, ["callee:005b5690:8"]]
- 005b17f0 bytes a40f0094
+ 005b1800 bytes a40f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7762c6cbc4e818feb0712344982ccbc2"></a>

### [`005b1830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1830.md) → [`005b1840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1840.md) FUN_005b1840

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a8b47c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a8b/00a8b47c.md) · 呼出先 2件 [`005b5610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5610.md) [`005b5680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5680.md)
- 新版 呼出元 1件 [`00a8b700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8b/00a8b700.md) · 呼出先 2件 [`005b5620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md) [`005b5690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5690.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b1868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1830.md#insn-005b1868) · [`005b1880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1830.md#insn-005b1880)
- 新版 [`005b1878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1840.md#insn-005b1878) · [`005b1890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1840.md#insn-005b1890)

~~~diff
- 005b1868 ["INT_ADD", "register:40f0:8", ["const:5b1868:8", "const:4:8"]]
- 005b1868 ["CALL", null, ["callee:005b5620:8"]]
+ 005b1878 ["INT_ADD", "register:40f0:8", ["const:5b1878:8", "const:4:8"]]
+ 005b1878 ["CALL", null, ["callee:005b5620:8"]]
- 005b1868 bytes 6a0f0094
+ 005b1878 bytes 6a0f0094
- 005b1880 ["INT_ADD", "register:40f0:8", ["const:5b1880:8", "const:4:8"]]
- 005b1880 ["CALL", null, ["callee:005b5690:8"]]
+ 005b1890 ["INT_ADD", "register:40f0:8", ["const:5b1890:8", "const:4:8"]]
+ 005b1890 ["CALL", null, ["callee:005b5690:8"]]
- 005b1880 bytes 800f0094
+ 005b1890 bytes 800f0094
~~~


<a id="compare-0a70b2deba4abf86a35efdd44c6cd426"></a>

### [`005b2690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2690.md) → [`005b26a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26a0.md) FUN_005b26a0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b26ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2690.md#insn-005b26ac) · [`005b26cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2690.md#insn-005b26cc)
- 新版 [`005b26bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26a0.md#insn-005b26bc) · [`005b26dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26a0.md#insn-005b26dc)

~~~diff
- 005b26ac ["INT_ADD", "register:40f0:8", ["const:5b26ac:8", "const:4:8"]]
- 005b26ac ["CALL", null, ["callee:00c55020:8"]]
+ 005b26bc ["INT_ADD", "register:40f0:8", ["const:5b26bc:8", "const:4:8"]]
+ 005b26bc ["CALL", null, ["callee:00c55020:8"]]
- 005b26ac bytes b9891a94
+ 005b26bc bytes 598a1a94
- 005b26cc ["COPY", "register:0:8", ["register:4040:8"]]
- 005b26cc ["INT_ADD", "register:40f0:8", ["const:5b26cc:8", "const:4:8"]]
- 005b26cc ["CALLIND", null, ["register:0:8"]]
+ 005b26dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b26dc ["INT_ADD", "register:40f0:8", ["const:5b26dc:8", "const:4:8"]]
+ 005b26dc ["CALLIND", null, ["register:0:8"]]
- 005b26cc bytes 00013fd6
+ 005b26dc bytes 00013fd6
~~~


<a id="compare-38f741f1a750196207afbda1a98dd96b"></a>

### [`005b3080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3080.md) → [`005b3090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3090.md) FUN_005b3090

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`005b2ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2ef8.md) [`00866114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00866/00866114.md) [`008969d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00896/008969d4.md) [`008a82ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008a8/008a82ac.md) · 呼出先 6件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`005b9788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9788.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`005b2f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md) [`0086647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/0086647c.md) [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) [`008a8614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a8/008a8614.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`005b9798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9798.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b315c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3080.md#insn-005b315c) · [`005b318c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3080.md#insn-005b318c) · [`005b3194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3080.md#insn-005b3194)
- 新版 [`005b316c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3090.md#insn-005b316c) · [`005b319c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3090.md#insn-005b319c) · [`005b31a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3090.md#insn-005b31a4)

~~~diff
- 005b315c ["INT_ADD", "register:40f0:8", ["const:5b315c:8", "const:4:8"]]
- 005b315c ["CALL", null, ["callee:00494980:8"]]
+ 005b316c ["INT_ADD", "register:40f0:8", ["const:5b316c:8", "const:4:8"]]
+ 005b316c ["CALL", null, ["callee:00494980:8"]]
- 005b315c bytes 0586fb97
+ 005b316c bytes 0586fb97
- 005b318c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b318c ["INT_ADD", "register:40f0:8", ["const:5b318c:8", "const:4:8"]]
- 005b318c ["CALLIND", null, ["register:0:8"]]
+ 005b319c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b319c ["INT_ADD", "register:40f0:8", ["const:5b319c:8", "const:4:8"]]
+ 005b319c ["CALLIND", null, ["register:0:8"]]
- 005b318c bytes 00013fd6
+ 005b319c bytes 00013fd6
- 005b3194 ["INT_ADD", "register:40f0:8", ["const:5b3194:8", "const:4:8"]]
- 005b3194 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b31a4 ["INT_ADD", "register:40f0:8", ["const:5b31a4:8", "const:4:8"]]
+ 005b31a4 ["CALL", null, ["callee:00c591e0:8"]]
- 005b3194 bytes 6f971a94
+ 005b31a4 bytes 0f981a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69cfcea38dabe3a57e1f04ff5eeb11da"></a>

### [`005b32d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b32d8.md) → [`005b32e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b32e8.md) FUN_005b32e8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`005b2ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2ef8.md) [`00866114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00866/00866114.md) [`008969d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00896/008969d4.md) [`008a82ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008a8/008a82ac.md) · 呼出先 6件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`005b98f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b98f0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`005b2f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md) [`0086647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/0086647c.md) [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) [`008a8614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a8/008a8614.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`005b9900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9900.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b33b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b32d8.md#insn-005b33b4) · [`005b33e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b32d8.md#insn-005b33e4) · [`005b33ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b32d8.md#insn-005b33ec)
- 新版 [`005b33c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b32e8.md#insn-005b33c4) · [`005b33f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b32e8.md#insn-005b33f4) · [`005b33fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b32e8.md#insn-005b33fc)

~~~diff
- 005b33b4 ["INT_ADD", "register:40f0:8", ["const:5b33b4:8", "const:4:8"]]
- 005b33b4 ["CALL", null, ["callee:00494980:8"]]
+ 005b33c4 ["INT_ADD", "register:40f0:8", ["const:5b33c4:8", "const:4:8"]]
+ 005b33c4 ["CALL", null, ["callee:00494980:8"]]
- 005b33b4 bytes 6f85fb97
+ 005b33c4 bytes 6f85fb97
- 005b33e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b33e4 ["INT_ADD", "register:40f0:8", ["const:5b33e4:8", "const:4:8"]]
- 005b33e4 ["CALLIND", null, ["register:0:8"]]
+ 005b33f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b33f4 ["INT_ADD", "register:40f0:8", ["const:5b33f4:8", "const:4:8"]]
+ 005b33f4 ["CALLIND", null, ["register:0:8"]]
- 005b33e4 bytes 00013fd6
+ 005b33f4 bytes 00013fd6
- 005b33ec ["INT_ADD", "register:40f0:8", ["const:5b33ec:8", "const:4:8"]]
- 005b33ec ["CALL", null, ["callee:00c591e0:8"]]
+ 005b33fc ["INT_ADD", "register:40f0:8", ["const:5b33fc:8", "const:4:8"]]
+ 005b33fc ["CALL", null, ["callee:00c591e0:8"]]
- 005b33ec bytes d9961a94
+ 005b33fc bytes 79971a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8bd1587b846d59f04c89c87664e4066"></a>

### [`005b5244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5244.md) → [`005b5254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5254.md) FUN_005b5254

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005b2214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2214.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0059cbfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059c/0059cbfc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0059cc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cc0c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b527c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5244.md#insn-005b527c) · [`005b52a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5244.md#insn-005b52a8) · [`005b52d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5244.md#insn-005b52d4)
- 新版 [`005b528c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5254.md#insn-005b528c) · [`005b52b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5254.md#insn-005b52b8) · [`005b52e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5254.md#insn-005b52e4)

~~~diff
- 005b527c ["INT_ADD", "register:40f0:8", ["const:5b527c:8", "const:4:8"]]
- 005b527c ["CALL", null, ["callee:00c591c0:8"]]
+ 005b528c ["INT_ADD", "register:40f0:8", ["const:5b528c:8", "const:4:8"]]
+ 005b528c ["CALL", null, ["callee:00c591c0:8"]]
- 005b527c bytes 2d8f1a94
+ 005b528c bytes cd8f1a94
- 005b52a8 ["INT_ADD", "register:40f0:8", ["const:5b52a8:8", "const:4:8"]]
- 005b52a8 ["CALL", null, ["callee:0043be90:8"]]
+ 005b52b8 ["INT_ADD", "register:40f0:8", ["const:5b52b8:8", "const:4:8"]]
+ 005b52b8 ["CALL", null, ["callee:0043be90:8"]]
- 005b52a8 bytes f61afa97
+ 005b52b8 bytes f61afa97
- 005b52d4 ["INT_ADD", "register:40f0:8", ["const:5b52d4:8", "const:4:8"]]
- 005b52d4 ["CALL", null, ["callee:0043be90:8"]]
+ 005b52e4 ["INT_ADD", "register:40f0:8", ["const:5b52e4:8", "const:4:8"]]
+ 005b52e4 ["CALL", null, ["callee:0043be90:8"]]
- 005b52d4 bytes eb1afa97
+ 005b52e4 bytes eb1afa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a526b59486550c19733c62e21c9b7a2"></a>

### [`005b5610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5610.md) → [`005b5620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md) FUN_005b5620

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`005b1798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1798.md) [`005b1830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1830.md) [`005b5610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5610.md) · 呼出先 2件 [`005b5610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5610.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`005b17a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b17a8.md) [`005b1840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1840.md) [`005b5620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md) · 呼出先 2件 [`005b5620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b562c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5610.md#insn-005b562c) · [`005b5638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5610.md#insn-005b5638) · [`005b566c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5610.md#insn-005b566c)
- 新版 [`005b563c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md#insn-005b563c) · [`005b5648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md#insn-005b5648) · [`005b567c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md#insn-005b567c)

~~~diff
- 005b562c ["INT_ADD", "register:40f0:8", ["const:5b562c:8", "const:4:8"]]
- 005b562c ["CALL", null, ["local:b0:8"]]
+ 005b563c ["INT_ADD", "register:40f0:8", ["const:5b563c:8", "const:4:8"]]
+ 005b563c ["CALL", null, ["local:b0:8"]]
- 005b562c bytes f9ffff97
+ 005b563c bytes f9ffff97
- 005b5638 ["INT_ADD", "register:40f0:8", ["const:5b5638:8", "const:4:8"]]
- 005b5638 ["CALL", null, ["local:b0:8"]]
+ 005b5648 ["INT_ADD", "register:40f0:8", ["const:5b5648:8", "const:4:8"]]
+ 005b5648 ["CALL", null, ["local:b0:8"]]
- 005b5638 bytes f6ffff97
+ 005b5648 bytes f6ffff97
- 005b566c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b566c ["INT_ADD", "register:40f0:8", ["const:5b566c:8", "const:4:8"]]
- 005b566c ["CALLIND", null, ["register:0:8"]]
+ 005b567c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b567c ["INT_ADD", "register:40f0:8", ["const:5b567c:8", "const:4:8"]]
+ 005b567c ["CALLIND", null, ["register:0:8"]]
- 005b566c bytes 00013fd6
+ 005b567c bytes 00013fd6
~~~


<a id="compare-2fcdb2a434f30f1423cfd6e6afd59808"></a>

### [`005b5680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5680.md) → [`005b5690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5690.md) FUN_005b5690

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`005b1798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1798.md) [`005b1830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1830.md) [`005b5680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5680.md) · 呼出先 2件 [`005b5680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5680.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`005b17a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b17a8.md) [`005b1840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1840.md) [`005b5690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5690.md) · 呼出先 2件 [`005b5690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5690.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b569c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5680.md#insn-005b569c) · [`005b56a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5680.md#insn-005b56a8) · [`005b56dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5680.md#insn-005b56dc)
- 新版 [`005b56ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5690.md#insn-005b56ac) · [`005b56b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5690.md#insn-005b56b8) · [`005b56ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5690.md#insn-005b56ec)

~~~diff
- 005b569c ["INT_ADD", "register:40f0:8", ["const:5b569c:8", "const:4:8"]]
- 005b569c ["CALL", null, ["local:b0:8"]]
+ 005b56ac ["INT_ADD", "register:40f0:8", ["const:5b56ac:8", "const:4:8"]]
+ 005b56ac ["CALL", null, ["local:b0:8"]]
- 005b569c bytes f9ffff97
+ 005b56ac bytes f9ffff97
- 005b56a8 ["INT_ADD", "register:40f0:8", ["const:5b56a8:8", "const:4:8"]]
- 005b56a8 ["CALL", null, ["local:b0:8"]]
+ 005b56b8 ["INT_ADD", "register:40f0:8", ["const:5b56b8:8", "const:4:8"]]
+ 005b56b8 ["CALL", null, ["local:b0:8"]]
- 005b56a8 bytes f6ffff97
+ 005b56b8 bytes f6ffff97
- 005b56dc ["COPY", "register:0:8", ["register:4040:8"]]
- 005b56dc ["INT_ADD", "register:40f0:8", ["const:5b56dc:8", "const:4:8"]]
- 005b56dc ["CALLIND", null, ["register:0:8"]]
+ 005b56ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b56ec ["INT_ADD", "register:40f0:8", ["const:5b56ec:8", "const:4:8"]]
+ 005b56ec ["CALLIND", null, ["register:0:8"]]
- 005b56dc bytes 00013fd6
+ 005b56ec bytes 00013fd6
~~~


<a id="compare-0500053d8bc8b3659a72fb72f29b5054"></a>

### [`005b5954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5954.md) → [`005b5964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5964.md) FUN_005b5964

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005b1cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1cc0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005b1cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1cd0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b5974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5954.md#insn-005b5974)
- 新版 [`005b5984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5964.md#insn-005b5984)

~~~diff
- 005b5974 ["INT_ADD", "register:40f0:8", ["const:5b5974:8", "const:4:8"]]
- 005b5974 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b5984 ["INT_ADD", "register:40f0:8", ["const:5b5984:8", "const:4:8"]]
+ 005b5984 ["CALL", null, ["callee:00c591e0:8"]]
- 005b5974 bytes 778d1a94
+ 005b5984 bytes 178e1a94
~~~


<a id="compare-6b8362ea870321bbb977d682f407ef80"></a>

### [`005b5dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5dd4.md) → [`005b5de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5de4.md) FUN_005b5de4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b5df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5dd4.md#insn-005b5df0) · [`005b5e10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5dd4.md#insn-005b5e10)
- 新版 [`005b5e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5de4.md#insn-005b5e00) · [`005b5e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5de4.md#insn-005b5e20)

~~~diff
- 005b5df0 ["INT_ADD", "register:40f0:8", ["const:5b5df0:8", "const:4:8"]]
- 005b5df0 ["CALL", null, ["callee:00c55020:8"]]
+ 005b5e00 ["INT_ADD", "register:40f0:8", ["const:5b5e00:8", "const:4:8"]]
+ 005b5e00 ["CALL", null, ["callee:00c55020:8"]]
- 005b5df0 bytes e87b1a94
+ 005b5e00 bytes 887c1a94
- 005b5e10 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b5e10 ["INT_ADD", "register:40f0:8", ["const:5b5e10:8", "const:4:8"]]
- 005b5e10 ["CALLIND", null, ["register:0:8"]]
+ 005b5e20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b5e20 ["INT_ADD", "register:40f0:8", ["const:5b5e20:8", "const:4:8"]]
+ 005b5e20 ["CALLIND", null, ["register:0:8"]]
- 005b5e10 bytes 00013fd6
+ 005b5e20 bytes 00013fd6
~~~


<a id="compare-0a2abda83e96d27c59597ca48780337e"></a>

### [`005b60d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b60d0.md) → [`005b60e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60e0.md) FUN_005b60e0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b6140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b60d0.md#insn-005b6140) · [`005b6174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b60d0.md#insn-005b6174) · [`005b6178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b60d0.md#insn-005b6178)
- 新版 [`005b6150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60e0.md#insn-005b6150) · [`005b6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60e0.md#insn-005b6184) · [`005b6188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60e0.md#insn-005b6188)

~~~diff
- 005b6140 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b6140 ["INT_ADD", "register:40f0:8", ["const:5b6140:8", "const:4:8"]]
- 005b6140 ["CALLIND", null, ["register:0:8"]]
+ 005b6150 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b6150 ["INT_ADD", "register:40f0:8", ["const:5b6150:8", "const:4:8"]]
+ 005b6150 ["CALLIND", null, ["register:0:8"]]
- 005b6140 bytes 00013fd6
+ 005b6150 bytes 00013fd6
- 005b6174 ["INT_ADD", "register:40f0:8", ["const:5b6174:8", "const:4:8"]]
- 005b6174 ["CALL", null, ["callee:0045a0e4:8"]]
+ 005b6184 ["INT_ADD", "register:40f0:8", ["const:5b6184:8", "const:4:8"]]
+ 005b6184 ["CALL", null, ["callee:0045a0e4:8"]]
- 005b6174 bytes d88ffa97
+ 005b6184 bytes d88ffa97
- 005b6178 ["INT_ADD", "register:40f0:8", ["const:5b6178:8", "const:4:8"]]
- 005b6178 ["CALL", null, ["callee:00c59210:8"]]
+ 005b6188 ["INT_ADD", "register:40f0:8", ["const:5b6188:8", "const:4:8"]]
+ 005b6188 ["CALL", null, ["callee:00c59210:8"]]
- 005b6178 bytes 828b1a94
+ 005b6188 bytes 228c1a94
~~~


<a id="compare-c47811b928ce24a07f597ffe89495bd0"></a>

### [`005b6298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6298.md) → [`005b62a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b62a8.md) FUN_005b62a8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005b3530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3530.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005b3540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3540.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b62ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6298.md#insn-005b62ec) · [`005b62fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6298.md#insn-005b62fc) · [`005b630c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6298.md#insn-005b630c)
- 新版 [`005b62fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b62a8.md#insn-005b62fc) · [`005b630c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b62a8.md#insn-005b630c) · [`005b631c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b62a8.md#insn-005b631c)

~~~diff
- 005b62ec ["INT_ADD", "register:40f0:8", ["const:5b62ec:8", "const:4:8"]]
- 005b62ec ["CALL", null, ["callee:0043be90:8"]]
+ 005b62fc ["INT_ADD", "register:40f0:8", ["const:5b62fc:8", "const:4:8"]]
+ 005b62fc ["CALL", null, ["callee:0043be90:8"]]
- 005b62ec bytes e516fa97
+ 005b62fc bytes e516fa97
- 005b62fc ["INT_ADD", "register:40f0:8", ["const:5b62fc:8", "const:4:8"]]
- 005b62fc ["CALL", null, ["callee:005b3540:8"]]
+ 005b630c ["INT_ADD", "register:40f0:8", ["const:5b630c:8", "const:4:8"]]
+ 005b630c ["CALL", null, ["callee:005b3540:8"]]
- 005b62fc bytes 8df4ff97
+ 005b630c bytes 8df4ff97
- 005b630c ["INT_ADD", "register:40f0:8", ["const:5b630c:8", "const:4:8"]]
- 005b630c ["CALL", null, ["callee:00c591e0:8"]]
+ 005b631c ["INT_ADD", "register:40f0:8", ["const:5b631c:8", "const:4:8"]]
+ 005b631c ["CALL", null, ["callee:00c591e0:8"]]
- 005b630c bytes 118b1a94
+ 005b631c bytes b18b1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11a091989a642107c5d9d73b044753ea"></a>

### [`005b63ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b63ec.md) → [`005b63fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63fc.md) FUN_005b63fc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`005b3738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3738.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`005b3748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3748.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b6494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b63ec.md#insn-005b6494) · [`005b64c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b63ec.md#insn-005b64c8) · [`005b64cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b63ec.md#insn-005b64cc)
- 新版 [`005b64a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63fc.md#insn-005b64a4) · [`005b64d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63fc.md#insn-005b64d8) · [`005b64dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63fc.md#insn-005b64dc)

~~~diff
- 005b6494 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b6494 ["INT_ADD", "register:40f0:8", ["const:5b6494:8", "const:4:8"]]
- 005b6494 ["CALLIND", null, ["register:0:8"]]
+ 005b64a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b64a4 ["INT_ADD", "register:40f0:8", ["const:5b64a4:8", "const:4:8"]]
+ 005b64a4 ["CALLIND", null, ["register:0:8"]]
- 005b6494 bytes 00013fd6
+ 005b64a4 bytes 00013fd6
- 005b64c8 ["INT_ADD", "register:40f0:8", ["const:5b64c8:8", "const:4:8"]]
- 005b64c8 ["CALL", null, ["callee:0045a0e4:8"]]
+ 005b64d8 ["INT_ADD", "register:40f0:8", ["const:5b64d8:8", "const:4:8"]]
+ 005b64d8 ["CALL", null, ["callee:0045a0e4:8"]]
- 005b64c8 bytes 038ffa97
+ 005b64d8 bytes 038ffa97
- 005b64cc ["INT_ADD", "register:40f0:8", ["const:5b64cc:8", "const:4:8"]]
- 005b64cc ["CALL", null, ["callee:00c59210:8"]]
+ 005b64dc ["INT_ADD", "register:40f0:8", ["const:5b64dc:8", "const:4:8"]]
+ 005b64dc ["CALL", null, ["callee:00c59210:8"]]
- 005b64cc bytes ad8a1a94
+ 005b64dc bytes 4d8b1a94
~~~


<a id="compare-3cd9e202fa92c4654188c2186ed2f7fd"></a>

### [`005b6698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6698.md) → [`005b66a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b66a8.md) FUN_005b66a8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b6708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6698.md#insn-005b6708) · [`005b673c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6698.md#insn-005b673c) · [`005b6740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6698.md#insn-005b6740)
- 新版 [`005b6718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b66a8.md#insn-005b6718) · [`005b674c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b66a8.md#insn-005b674c) · [`005b6750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b66a8.md#insn-005b6750)

~~~diff
- 005b6708 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b6708 ["INT_ADD", "register:40f0:8", ["const:5b6708:8", "const:4:8"]]
- 005b6708 ["CALLIND", null, ["register:0:8"]]
+ 005b6718 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b6718 ["INT_ADD", "register:40f0:8", ["const:5b6718:8", "const:4:8"]]
+ 005b6718 ["CALLIND", null, ["register:0:8"]]
- 005b6708 bytes 00013fd6
+ 005b6718 bytes 00013fd6
- 005b673c ["INT_ADD", "register:40f0:8", ["const:5b673c:8", "const:4:8"]]
- 005b673c ["CALL", null, ["callee:0045a0e4:8"]]
+ 005b674c ["INT_ADD", "register:40f0:8", ["const:5b674c:8", "const:4:8"]]
+ 005b674c ["CALL", null, ["callee:0045a0e4:8"]]
- 005b673c bytes 668efa97
+ 005b674c bytes 668efa97
- 005b6740 ["INT_ADD", "register:40f0:8", ["const:5b6740:8", "const:4:8"]]
- 005b6740 ["CALL", null, ["callee:00c59210:8"]]
+ 005b6750 ["INT_ADD", "register:40f0:8", ["const:5b6750:8", "const:4:8"]]
+ 005b6750 ["CALL", null, ["callee:00c59210:8"]]
- 005b6740 bytes 108a1a94
+ 005b6750 bytes b08a1a94
~~~


<a id="compare-9bd32f9ac6cf5a58e4e3946e6516c2fa"></a>

### [`005b69ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b69ec.md) → [`005b69fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b69fc.md) FUN_005b69fc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b6a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b69ec.md#insn-005b6a08) · [`005b6a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b69ec.md#insn-005b6a28)
- 新版 [`005b6a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b69fc.md#insn-005b6a18) · [`005b6a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b69fc.md#insn-005b6a38)

~~~diff
- 005b6a08 ["INT_ADD", "register:40f0:8", ["const:5b6a08:8", "const:4:8"]]
- 005b6a08 ["CALL", null, ["callee:00c55020:8"]]
+ 005b6a18 ["INT_ADD", "register:40f0:8", ["const:5b6a18:8", "const:4:8"]]
+ 005b6a18 ["CALL", null, ["callee:00c55020:8"]]
- 005b6a08 bytes e2781a94
+ 005b6a18 bytes 82791a94
- 005b6a28 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b6a28 ["INT_ADD", "register:40f0:8", ["const:5b6a28:8", "const:4:8"]]
- 005b6a28 ["CALLIND", null, ["register:0:8"]]
+ 005b6a38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b6a38 ["INT_ADD", "register:40f0:8", ["const:5b6a38:8", "const:4:8"]]
+ 005b6a38 ["CALLIND", null, ["register:0:8"]]
- 005b6a28 bytes 00013fd6
+ 005b6a38 bytes 00013fd6
~~~


<a id="compare-9faae14bc3d155aa9104d6b0847182ae"></a>

### [`005b6a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6a7c.md) → [`005b6a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6a8c.md) FUN_005b6a8c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005b6858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6858.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005b6868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6868.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b6ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6a7c.md#insn-005b6ac8)
- 新版 [`005b6ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6a8c.md#insn-005b6ad8)

~~~diff
- 005b6ac8 ["INT_ADD", "register:40f0:8", ["const:5b6ac8:8", "const:4:8"]]
- 005b6ac8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b6ad8 ["INT_ADD", "register:40f0:8", ["const:5b6ad8:8", "const:4:8"]]
+ 005b6ad8 ["CALL", null, ["callee:00c591e0:8"]]
- 005b6ac8 bytes 22891a94
+ 005b6ad8 bytes c2891a94
~~~


<a id="compare-785f5f5fb718a93c96a7d17283a3b9ac"></a>

### [`005b714c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b714c.md) → [`005b715c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b715c.md) FUN_005b715c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b7168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b714c.md#insn-005b7168) · [`005b7188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b714c.md#insn-005b7188)
- 新版 [`005b7178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b715c.md#insn-005b7178) · [`005b7198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b715c.md#insn-005b7198)

~~~diff
- 005b7168 ["INT_ADD", "register:40f0:8", ["const:5b7168:8", "const:4:8"]]
- 005b7168 ["CALL", null, ["callee:00c55020:8"]]
+ 005b7178 ["INT_ADD", "register:40f0:8", ["const:5b7178:8", "const:4:8"]]
+ 005b7178 ["CALL", null, ["callee:00c55020:8"]]
- 005b7168 bytes 0a771a94
+ 005b7178 bytes aa771a94
- 005b7188 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b7188 ["INT_ADD", "register:40f0:8", ["const:5b7188:8", "const:4:8"]]
- 005b7188 ["CALLIND", null, ["register:0:8"]]
+ 005b7198 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b7198 ["INT_ADD", "register:40f0:8", ["const:5b7198:8", "const:4:8"]]
+ 005b7198 ["CALLIND", null, ["register:0:8"]]
- 005b7188 bytes 00013fd6
+ 005b7198 bytes 00013fd6
~~~


<a id="compare-5ffe7dc02fd8cfd17ea92de8245be967"></a>

### [`005b71dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b71dc.md) → [`005b71ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71ec.md) FUN_005b71ec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b6f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6f28.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005b6f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f38.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b720c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b71dc.md#insn-005b720c) · [`005b721c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b71dc.md#insn-005b721c) · [`005b7230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b71dc.md#insn-005b7230)
- 新版 [`005b721c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71ec.md#insn-005b721c) · [`005b722c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71ec.md#insn-005b722c) · [`005b7240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71ec.md#insn-005b7240)

~~~diff
- 005b720c ["INT_ADD", "register:40f0:8", ["const:5b720c:8", "const:4:8"]]
- 005b720c ["CALL", null, ["callee:00c591e0:8"]]
+ 005b721c ["INT_ADD", "register:40f0:8", ["const:5b721c:8", "const:4:8"]]
+ 005b721c ["CALL", null, ["callee:00c591e0:8"]]
- 005b720c bytes 51871a94
+ 005b721c bytes f1871a94
- 005b721c ["INT_ADD", "register:40f0:8", ["const:5b721c:8", "const:4:8"]]
- 005b721c ["CALL", null, ["callee:00c591e0:8"]]
+ 005b722c ["INT_ADD", "register:40f0:8", ["const:5b722c:8", "const:4:8"]]
+ 005b722c ["CALL", null, ["callee:00c591e0:8"]]
- 005b721c bytes 4d871a94
+ 005b722c bytes ed871a94
- 005b7230 ["INT_ADD", "register:40f0:8", ["const:5b7230:8", "const:4:8"]]
- 005b7230 ["CALL", null, ["callee:00c55020:8"]]
+ 005b7240 ["INT_ADD", "register:40f0:8", ["const:5b7240:8", "const:4:8"]]
+ 005b7240 ["CALL", null, ["callee:00c55020:8"]]
- 005b7230 bytes d8761a94
+ 005b7240 bytes 78771a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ee2a201b70a9c1489c5a9d5ba12697a"></a>

### [`005b7408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7408.md) → [`005b7418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7418.md) FUN_005b7418

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b7478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7408.md#insn-005b7478) · [`005b74ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7408.md#insn-005b74ac) · [`005b74b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7408.md#insn-005b74b0)
- 新版 [`005b7488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7418.md#insn-005b7488) · [`005b74bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7418.md#insn-005b74bc) · [`005b74c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7418.md#insn-005b74c0)

~~~diff
- 005b7478 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b7478 ["INT_ADD", "register:40f0:8", ["const:5b7478:8", "const:4:8"]]
- 005b7478 ["CALLIND", null, ["register:0:8"]]
+ 005b7488 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b7488 ["INT_ADD", "register:40f0:8", ["const:5b7488:8", "const:4:8"]]
+ 005b7488 ["CALLIND", null, ["register:0:8"]]
- 005b7478 bytes 00013fd6
+ 005b7488 bytes 00013fd6
- 005b74ac ["INT_ADD", "register:40f0:8", ["const:5b74ac:8", "const:4:8"]]
- 005b74ac ["CALL", null, ["callee:0045a0e4:8"]]
+ 005b74bc ["INT_ADD", "register:40f0:8", ["const:5b74bc:8", "const:4:8"]]
+ 005b74bc ["CALL", null, ["callee:0045a0e4:8"]]
- 005b74ac bytes 0a8bfa97
+ 005b74bc bytes 0a8bfa97
- 005b74b0 ["INT_ADD", "register:40f0:8", ["const:5b74b0:8", "const:4:8"]]
- 005b74b0 ["CALL", null, ["callee:00c59210:8"]]
+ 005b74c0 ["INT_ADD", "register:40f0:8", ["const:5b74c0:8", "const:4:8"]]
+ 005b74c0 ["CALL", null, ["callee:00c59210:8"]]
- 005b74b0 bytes b4861a94
+ 005b74c0 bytes 54871a94
~~~


<a id="compare-d7779538766e5f94f7888426d4fe888d"></a>

### [`005b7910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7910.md) → [`005b7920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7920.md) FUN_005b7920

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b3f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3f64.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005b3f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b794c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7910.md#insn-005b794c)
- 新版 [`005b795c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7920.md#insn-005b795c)

~~~diff
- 005b794c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b794c ["INT_ADD", "register:40f0:8", ["const:5b794c:8", "const:4:8"]]
- 005b794c ["CALLIND", null, ["register:0:8"]]
+ 005b795c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b795c ["INT_ADD", "register:40f0:8", ["const:5b795c:8", "const:4:8"]]
+ 005b795c ["CALLIND", null, ["register:0:8"]]
- 005b794c bytes 00013fd6
+ 005b795c bytes 00013fd6
~~~


<a id="compare-2402a2d68c930f65f0fd775ca82b02c1"></a>

### [`005b7960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7960.md) → [`005b7970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7970.md) FUN_005b7970

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0059dda8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059d/0059dda8.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0059ddb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059ddb8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b7998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7960.md#insn-005b7998) · [`005b79a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7960.md#insn-005b79a8) · [`005b79c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7960.md#insn-005b79c0)
- 新版 [`005b79a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7970.md#insn-005b79a8) · [`005b79b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7970.md#insn-005b79b8) · [`005b79d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7970.md#insn-005b79d0)

~~~diff
- 005b7998 ["INT_ADD", "register:40f0:8", ["const:5b7998:8", "const:4:8"]]
- 005b7998 ["CALL", null, ["callee:00c54ff0:8"]]
+ 005b79a8 ["INT_ADD", "register:40f0:8", ["const:5b79a8:8", "const:4:8"]]
+ 005b79a8 ["CALL", null, ["callee:00c54ff0:8"]]
- 005b7998 bytes f2741a94
+ 005b79a8 bytes 92751a94
- 005b79a8 ["INT_ADD", "register:40f0:8", ["const:5b79a8:8", "const:4:8"]]
- 005b79a8 ["CALL", null, ["callee:0059ddb8:8"]]
+ 005b79b8 ["INT_ADD", "register:40f0:8", ["const:5b79b8:8", "const:4:8"]]
+ 005b79b8 ["CALL", null, ["callee:0059ddb8:8"]]
- 005b79a8 bytes 0099ff97
+ 005b79b8 bytes 0099ff97
- 005b79c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b79c0 ["INT_ADD", "register:40f0:8", ["const:5b79c0:8", "const:4:8"]]
- 005b79c0 ["CALLIND", null, ["register:0:8"]]
+ 005b79d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b79d0 ["INT_ADD", "register:40f0:8", ["const:5b79d0:8", "const:4:8"]]
+ 005b79d0 ["CALLIND", null, ["register:0:8"]]
- 005b79c0 bytes 00013fd6
+ 005b79d0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b091e4fd0cfb1c6f1700e0c1b9b1d1df"></a>

### [`005b7ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7ad4.md) → [`005b7ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7ae4.md) FUN_005b7ae4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b7af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7ad4.md#insn-005b7af0) · [`005b7b10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7ad4.md#insn-005b7b10)
- 新版 [`005b7b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7ae4.md#insn-005b7b00) · [`005b7b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7ae4.md#insn-005b7b20)

~~~diff
- 005b7af0 ["INT_ADD", "register:40f0:8", ["const:5b7af0:8", "const:4:8"]]
- 005b7af0 ["CALL", null, ["callee:00c55020:8"]]
+ 005b7b00 ["INT_ADD", "register:40f0:8", ["const:5b7b00:8", "const:4:8"]]
+ 005b7b00 ["CALL", null, ["callee:00c55020:8"]]
- 005b7af0 bytes a8741a94
+ 005b7b00 bytes 48751a94
- 005b7b10 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b7b10 ["INT_ADD", "register:40f0:8", ["const:5b7b10:8", "const:4:8"]]
- 005b7b10 ["CALLIND", null, ["register:0:8"]]
+ 005b7b20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b7b20 ["INT_ADD", "register:40f0:8", ["const:5b7b20:8", "const:4:8"]]
+ 005b7b20 ["CALLIND", null, ["register:0:8"]]
- 005b7b10 bytes 00013fd6
+ 005b7b20 bytes 00013fd6
~~~


<a id="compare-e32a3da0bfa7ce6ab092344df77f4ce5"></a>

### [`005b7ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7ee8.md) → [`005b7ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7ef8.md) FUN_005b7ef8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b2214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2214.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b7f24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7ee8.md#insn-005b7f24)
- 新版 [`005b7f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7ef8.md#insn-005b7f34)

~~~diff
- 005b7f24 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b7f24 ["INT_ADD", "register:40f0:8", ["const:5b7f24:8", "const:4:8"]]
- 005b7f24 ["CALLIND", null, ["register:0:8"]]
+ 005b7f34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b7f34 ["INT_ADD", "register:40f0:8", ["const:5b7f34:8", "const:4:8"]]
+ 005b7f34 ["CALLIND", null, ["register:0:8"]]
- 005b7f24 bytes 00013fd6
+ 005b7f34 bytes 00013fd6
~~~


<a id="compare-db48292fd8052665d322a41d2f000b45"></a>

### [`005b7f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7f38.md) → [`005b7f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7f48.md) FUN_005b7f48

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b7f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7f38.md#insn-005b7f70) · [`005b7fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7f38.md#insn-005b7fa0) · [`005b7fb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7f38.md#insn-005b7fb8)
- 新版 [`005b7f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7f48.md#insn-005b7f80) · [`005b7fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7f48.md#insn-005b7fb0) · [`005b7fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7f48.md#insn-005b7fc8)

~~~diff
- 005b7f70 ["INT_ADD", "register:40f0:8", ["const:5b7f70:8", "const:4:8"]]
- 005b7f70 ["CALL", null, ["callee:00c54ff0:8"]]
+ 005b7f80 ["INT_ADD", "register:40f0:8", ["const:5b7f80:8", "const:4:8"]]
+ 005b7f80 ["CALL", null, ["callee:00c54ff0:8"]]
- 005b7f70 bytes 7c731a94
+ 005b7f80 bytes 1c741a94
- 005b7fa0 ["INT_ADD", "register:40f0:8", ["const:5b7fa0:8", "const:4:8"]]
- 005b7fa0 ["CALL", null, ["callee:0043be90:8"]]
+ 005b7fb0 ["INT_ADD", "register:40f0:8", ["const:5b7fb0:8", "const:4:8"]]
+ 005b7fb0 ["CALL", null, ["callee:0043be90:8"]]
- 005b7fa0 bytes b80ffa97
+ 005b7fb0 bytes b80ffa97
- 005b7fb8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b7fb8 ["INT_ADD", "register:40f0:8", ["const:5b7fb8:8", "const:4:8"]]
- 005b7fb8 ["CALLIND", null, ["register:0:8"]]
+ 005b7fc8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b7fc8 ["INT_ADD", "register:40f0:8", ["const:5b7fc8:8", "const:4:8"]]
+ 005b7fc8 ["CALLIND", null, ["register:0:8"]]
- 005b7fb8 bytes 00013fd6
+ 005b7fc8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-462224791f8b000620a6f105864259d3"></a>

### [`005b8098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8098.md) → [`005b80a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80a8.md) FUN_005b80a8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b80b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8098.md#insn-005b80b4) · [`005b80d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8098.md#insn-005b80d4)
- 新版 [`005b80c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80a8.md#insn-005b80c4) · [`005b80e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80a8.md#insn-005b80e4)

~~~diff
- 005b80b4 ["INT_ADD", "register:40f0:8", ["const:5b80b4:8", "const:4:8"]]
- 005b80b4 ["CALL", null, ["callee:00c55020:8"]]
+ 005b80c4 ["INT_ADD", "register:40f0:8", ["const:5b80c4:8", "const:4:8"]]
+ 005b80c4 ["CALL", null, ["callee:00c55020:8"]]
- 005b80b4 bytes 37731a94
+ 005b80c4 bytes d7731a94
- 005b80d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b80d4 ["INT_ADD", "register:40f0:8", ["const:5b80d4:8", "const:4:8"]]
- 005b80d4 ["CALLIND", null, ["register:0:8"]]
+ 005b80e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b80e4 ["INT_ADD", "register:40f0:8", ["const:5b80e4:8", "const:4:8"]]
+ 005b80e4 ["CALLIND", null, ["register:0:8"]]
- 005b80d4 bytes 00013fd6
+ 005b80e4 bytes 00013fd6
~~~


<a id="compare-7de587eaa4c3781c0e8017080a711e5e"></a>

### [`005b8434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8434.md) → [`005b8444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8444.md) FUN_005b8444

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b39e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b39e8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005b39f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b8470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8434.md#insn-005b8470)
- 新版 [`005b8480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8444.md#insn-005b8480)

~~~diff
- 005b8470 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b8470 ["INT_ADD", "register:40f0:8", ["const:5b8470:8", "const:4:8"]]
- 005b8470 ["CALLIND", null, ["register:0:8"]]
+ 005b8480 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b8480 ["INT_ADD", "register:40f0:8", ["const:5b8480:8", "const:4:8"]]
+ 005b8480 ["CALLIND", null, ["register:0:8"]]
- 005b8470 bytes 00013fd6
+ 005b8480 bytes 00013fd6
~~~


<a id="compare-bf2d931432f55efae2e54c5940c18004"></a>

### [`005b8484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8484.md) → [`005b8494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8494.md) FUN_005b8494

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b84a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8484.md#insn-005b84a0)
- 新版 [`005b84b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8494.md#insn-005b84b0)

~~~diff
- 005b84a0 ["INT_ADD", "register:40f0:8", ["const:5b84a0:8", "const:4:8"]]
- 005b84a0 ["CALL", null, ["callee:0045a0e4:8"]]
+ 005b84b0 ["INT_ADD", "register:40f0:8", ["const:5b84b0:8", "const:4:8"]]
+ 005b84b0 ["CALL", null, ["callee:0045a0e4:8"]]
- 005b84a0 bytes 0d87fa97
+ 005b84b0 bytes 0d87fa97
~~~


<a id="compare-35e40b5666f89e5368f84cb89b67ef76"></a>

### [`005b8818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8818.md) → [`005b8828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8828.md) FUN_005b8828

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b2b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2b4c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005b2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b8854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8818.md#insn-005b8854)
- 新版 [`005b8864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8828.md#insn-005b8864)

~~~diff
- 005b8854 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b8854 ["INT_ADD", "register:40f0:8", ["const:5b8854:8", "const:4:8"]]
- 005b8854 ["CALLIND", null, ["register:0:8"]]
+ 005b8864 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b8864 ["INT_ADD", "register:40f0:8", ["const:5b8864:8", "const:4:8"]]
+ 005b8864 ["CALLIND", null, ["register:0:8"]]
- 005b8854 bytes 00013fd6
+ 005b8864 bytes 00013fd6
~~~


<a id="compare-21c73dbb3f1d373feab64515fa506278"></a>

### [`005b8868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8868.md) → [`005b8878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8878.md) FUN_005b8878

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b8884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8868.md#insn-005b8884)
- 新版 [`005b8894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8878.md#insn-005b8894)

~~~diff
- 005b8884 ["INT_ADD", "register:40f0:8", ["const:5b8884:8", "const:4:8"]]
- 005b8884 ["CALL", null, ["callee:0045a0e4:8"]]
+ 005b8894 ["INT_ADD", "register:40f0:8", ["const:5b8894:8", "const:4:8"]]
+ 005b8894 ["CALL", null, ["callee:0045a0e4:8"]]
- 005b8884 bytes 1486fa97
+ 005b8894 bytes 1486fa97
~~~


<a id="compare-aead49700f92181d24f024c6e16f7bd2"></a>

### [`005b8bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8bfc.md) → [`005b8c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8c0c.md) FUN_005b8c0c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b4410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4410.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005b4420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b8c38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8bfc.md#insn-005b8c38)
- 新版 [`005b8c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8c0c.md#insn-005b8c48)

~~~diff
- 005b8c38 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b8c38 ["INT_ADD", "register:40f0:8", ["const:5b8c38:8", "const:4:8"]]
- 005b8c38 ["CALLIND", null, ["register:0:8"]]
+ 005b8c48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b8c48 ["INT_ADD", "register:40f0:8", ["const:5b8c48:8", "const:4:8"]]
+ 005b8c48 ["CALLIND", null, ["register:0:8"]]
- 005b8c38 bytes 00013fd6
+ 005b8c48 bytes 00013fd6
~~~


<a id="compare-a5209576e82511f1fa082770cca2cb3b"></a>

### [`005b8c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8c4c.md) → [`005b8c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8c5c.md) FUN_005b8c5c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b8c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8c4c.md#insn-005b8c84) · [`005b8cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8c4c.md#insn-005b8cb4) · [`005b8ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8c4c.md#insn-005b8ce0)
- 新版 [`005b8c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8c5c.md#insn-005b8c94) · [`005b8cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8c5c.md#insn-005b8cc4) · [`005b8cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8c5c.md#insn-005b8cf0)

~~~diff
- 005b8c84 ["INT_ADD", "register:40f0:8", ["const:5b8c84:8", "const:4:8"]]
- 005b8c84 ["CALL", null, ["callee:00c54ff0:8"]]
+ 005b8c94 ["INT_ADD", "register:40f0:8", ["const:5b8c94:8", "const:4:8"]]
+ 005b8c94 ["CALL", null, ["callee:00c54ff0:8"]]
- 005b8c84 bytes 37701a94
+ 005b8c94 bytes d7701a94
- 005b8cb4 ["INT_ADD", "register:40f0:8", ["const:5b8cb4:8", "const:4:8"]]
- 005b8cb4 ["CALL", null, ["callee:0043be90:8"]]
+ 005b8cc4 ["INT_ADD", "register:40f0:8", ["const:5b8cc4:8", "const:4:8"]]
+ 005b8cc4 ["CALL", null, ["callee:0043be90:8"]]
- 005b8cb4 bytes 730cfa97
+ 005b8cc4 bytes 730cfa97
- 005b8ce0 ["INT_ADD", "register:40f0:8", ["const:5b8ce0:8", "const:4:8"]]
- 005b8ce0 ["CALL", null, ["callee:0043be90:8"]]
+ 005b8cf0 ["INT_ADD", "register:40f0:8", ["const:5b8cf0:8", "const:4:8"]]
+ 005b8cf0 ["CALL", null, ["callee:0043be90:8"]]
- 005b8ce0 bytes 680cfa97
+ 005b8cf0 bytes 680cfa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3d0582e926c75b38e80a2712a6eb4d3"></a>

### [`005b8e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8e04.md) → [`005b8e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8e14.md) FUN_005b8e14

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b8e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8e04.md#insn-005b8e20) · [`005b8e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8e04.md#insn-005b8e40)
- 新版 [`005b8e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8e14.md#insn-005b8e30) · [`005b8e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8e14.md#insn-005b8e50)

~~~diff
- 005b8e20 ["INT_ADD", "register:40f0:8", ["const:5b8e20:8", "const:4:8"]]
- 005b8e20 ["CALL", null, ["callee:00c55020:8"]]
+ 005b8e30 ["INT_ADD", "register:40f0:8", ["const:5b8e30:8", "const:4:8"]]
+ 005b8e30 ["CALL", null, ["callee:00c55020:8"]]
- 005b8e20 bytes dc6f1a94
+ 005b8e30 bytes 7c701a94
- 005b8e40 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b8e40 ["INT_ADD", "register:40f0:8", ["const:5b8e40:8", "const:4:8"]]
- 005b8e40 ["CALLIND", null, ["register:0:8"]]
+ 005b8e50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b8e50 ["INT_ADD", "register:40f0:8", ["const:5b8e50:8", "const:4:8"]]
+ 005b8e50 ["CALLIND", null, ["register:0:8"]]
- 005b8e40 bytes 00013fd6
+ 005b8e50 bytes 00013fd6
~~~


<a id="compare-59ca1196e9c356a63e7340d25b6378a2"></a>

### [`005b91f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b91f0.md) → [`005b9200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9200.md) FUN_005b9200

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b4980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4980.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005b4990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b91f0.md#insn-005b922c)
- 新版 [`005b923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9200.md#insn-005b923c)

~~~diff
- 005b922c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b922c ["INT_ADD", "register:40f0:8", ["const:5b922c:8", "const:4:8"]]
- 005b922c ["CALLIND", null, ["register:0:8"]]
+ 005b923c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b923c ["INT_ADD", "register:40f0:8", ["const:5b923c:8", "const:4:8"]]
+ 005b923c ["CALLIND", null, ["register:0:8"]]
- 005b922c bytes 00013fd6
+ 005b923c bytes 00013fd6
~~~


<a id="compare-a0c81162f21ebfabbdaa40422c80acaa"></a>

### [`005b9240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9240.md) → [`005b9250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9250.md) FUN_005b9250

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b9278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9240.md#insn-005b9278) · [`005b929c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9240.md#insn-005b929c) · [`005b92ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9240.md#insn-005b92ac)
- 新版 [`005b9288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9250.md#insn-005b9288) · [`005b92ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9250.md#insn-005b92ac) · [`005b92bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9250.md#insn-005b92bc)

~~~diff
- 005b9278 ["INT_ADD", "register:40f0:8", ["const:5b9278:8", "const:4:8"]]
- 005b9278 ["CALL", null, ["callee:00c54ff0:8"]]
+ 005b9288 ["INT_ADD", "register:40f0:8", ["const:5b9288:8", "const:4:8"]]
+ 005b9288 ["CALL", null, ["callee:00c54ff0:8"]]
- 005b9278 bytes ba6e1a94
+ 005b9288 bytes 5a6f1a94
- 005b929c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b929c ["INT_ADD", "register:40f0:8", ["const:5b929c:8", "const:4:8"]]
- 005b929c ["CALLIND", null, ["register:0:8"]]
+ 005b92ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b92ac ["INT_ADD", "register:40f0:8", ["const:5b92ac:8", "const:4:8"]]
+ 005b92ac ["CALLIND", null, ["register:0:8"]]
- 005b929c bytes 00013fd6
+ 005b92ac bytes 00013fd6
- 005b92ac ["INT_ADD", "register:40f0:8", ["const:5b92ac:8", "const:4:8"]]
- 005b92ac ["CALL", null, ["callee:00c55020:8"]]
+ 005b92bc ["INT_ADD", "register:40f0:8", ["const:5b92bc:8", "const:4:8"]]
+ 005b92bc ["CALL", null, ["callee:00c55020:8"]]
- 005b92ac bytes b96e1a94
+ 005b92bc bytes 596f1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11215d69b0c2f9b935677f55aed8e616"></a>

### [`005b9354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9354.md) → [`005b9364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9364.md) FUN_005b9364

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b9370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9354.md#insn-005b9370) · [`005b9390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9354.md#insn-005b9390)
- 新版 [`005b9380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9364.md#insn-005b9380) · [`005b93a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9364.md#insn-005b93a0)

~~~diff
- 005b9370 ["INT_ADD", "register:40f0:8", ["const:5b9370:8", "const:4:8"]]
- 005b9370 ["CALL", null, ["callee:00c55020:8"]]
+ 005b9380 ["INT_ADD", "register:40f0:8", ["const:5b9380:8", "const:4:8"]]
+ 005b9380 ["CALL", null, ["callee:00c55020:8"]]
- 005b9370 bytes 886e1a94
+ 005b9380 bytes 286f1a94
- 005b9390 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b9390 ["INT_ADD", "register:40f0:8", ["const:5b9390:8", "const:4:8"]]
- 005b9390 ["CALLIND", null, ["register:0:8"]]
+ 005b93a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b93a0 ["INT_ADD", "register:40f0:8", ["const:5b93a0:8", "const:4:8"]]
+ 005b93a0 ["CALLIND", null, ["register:0:8"]]
- 005b9390 bytes 00013fd6
+ 005b93a0 bytes 00013fd6
~~~


<a id="compare-a7b4cecfc06c1a56c3a1459558545364"></a>

### [`005b96f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b96f0.md) → [`005b9700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9700.md) FUN_005b9700

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b4e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4e88.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005b4e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4e98.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b972c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b96f0.md#insn-005b972c)
- 新版 [`005b973c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9700.md#insn-005b973c)

~~~diff
- 005b972c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b972c ["INT_ADD", "register:40f0:8", ["const:5b972c:8", "const:4:8"]]
- 005b972c ["CALLIND", null, ["register:0:8"]]
+ 005b973c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b973c ["INT_ADD", "register:40f0:8", ["const:5b973c:8", "const:4:8"]]
+ 005b973c ["CALLIND", null, ["register:0:8"]]
- 005b972c bytes 00013fd6
+ 005b973c bytes 00013fd6
~~~


<a id="compare-f19fcdfc1f56ea40e229b4cb147f4845"></a>

### [`005b9740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9740.md) → [`005b9750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9750.md) FUN_005b9750

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b975c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9740.md#insn-005b975c)
- 新版 [`005b976c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9750.md#insn-005b976c)

~~~diff
- 005b975c ["INT_ADD", "register:40f0:8", ["const:5b975c:8", "const:4:8"]]
- 005b975c ["CALL", null, ["callee:0045a0e4:8"]]
+ 005b976c ["INT_ADD", "register:40f0:8", ["const:5b976c:8", "const:4:8"]]
+ 005b976c ["CALL", null, ["callee:0045a0e4:8"]]
- 005b975c bytes 5e82fa97
+ 005b976c bytes 5e82fa97
~~~


<a id="compare-f4a0730c1792023373f8e94f162f2774"></a>

### [`005b9788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9788.md) → [`005b9798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9798.md) FUN_005b9798

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b3080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3080.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005b3090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3090.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b97f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9788.md#insn-005b97f4) · [`005b9804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9788.md#insn-005b9804) · [`005b9824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9788.md#insn-005b9824)
- 新版 [`005b9804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9798.md#insn-005b9804) · [`005b9814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9798.md#insn-005b9814) · [`005b9834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9798.md#insn-005b9834)

~~~diff
- 005b97f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b97f4 ["INT_ADD", "register:40f0:8", ["const:5b97f4:8", "const:4:8"]]
- 005b97f4 ["CALLIND", null, ["register:0:8"]]
+ 005b9804 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b9804 ["INT_ADD", "register:40f0:8", ["const:5b9804:8", "const:4:8"]]
+ 005b9804 ["CALLIND", null, ["register:0:8"]]
- 005b97f4 bytes 00013fd6
+ 005b9804 bytes 00013fd6
- 005b9804 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b9804 ["INT_ADD", "register:40f0:8", ["const:5b9804:8", "const:4:8"]]
- 005b9804 ["CALLIND", null, ["register:0:8"]]
+ 005b9814 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b9814 ["INT_ADD", "register:40f0:8", ["const:5b9814:8", "const:4:8"]]
+ 005b9814 ["CALLIND", null, ["register:0:8"]]
- 005b9804 bytes 00013fd6
+ 005b9814 bytes 00013fd6
- 005b9824 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b9824 ["INT_ADD", "register:40f0:8", ["const:5b9824:8", "const:4:8"]]
- 005b9824 ["CALLIND", null, ["register:0:8"]]
+ 005b9834 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b9834 ["INT_ADD", "register:40f0:8", ["const:5b9834:8", "const:4:8"]]
+ 005b9834 ["CALLIND", null, ["register:0:8"]]
- 005b9824 bytes 00013fd6
+ 005b9834 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

