# v16.0.3 → v16.0.4 · 要調査の変更候補 (3)

[一覧の目次](README.md)

<a id="compare-233f924da760f8bdfa204c133353d9ae"></a>

### [`0046c0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0d4.md) → [`0046c0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0e4.md) FUN_0046c0e4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0046c0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0b4.md) · 呼出先 3件 [`0046e8e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046e8e8.md) [`0055d2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055d2ac.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) · 呼出先 3件 [`0046e8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046e8f8.md) [`0055d2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d2bc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046c15c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0d4.md#insn-0046c15c) · [`0046c1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0d4.md#insn-0046c1a0) · [`0046c1d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0d4.md#insn-0046c1d4)
- 新版 [`0046c16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0e4.md#insn-0046c16c) · [`0046c1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0e4.md#insn-0046c1b0) · [`0046c1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0e4.md#insn-0046c1e4)

~~~diff
- 0046c15c ["INT_ADD", "register:40f0:8", ["const:46c15c:8", "const:4:8"]]
- 0046c15c ["CALL", null, ["callee:0046e8f8:8"]]
+ 0046c16c ["INT_ADD", "register:40f0:8", ["const:46c16c:8", "const:4:8"]]
+ 0046c16c ["CALL", null, ["callee:0046e8f8:8"]]
- 0046c15c bytes e3090094
+ 0046c16c bytes e3090094
- 0046c1a0 ["INT_ADD", "register:40f0:8", ["const:46c1a0:8", "const:4:8"]]
- 0046c1a0 ["CALL", null, ["callee:0055d2bc:8"]]
+ 0046c1b0 ["INT_ADD", "register:40f0:8", ["const:46c1b0:8", "const:4:8"]]
+ 0046c1b0 ["CALL", null, ["callee:0055d2bc:8"]]
- 0046c1a0 bytes 43c40394
+ 0046c1b0 bytes 43c40394
- 0046c1d4 ["INT_ADD", "register:40f0:8", ["const:46c1d4:8", "const:4:8"]]
- 0046c1d4 ["CALL", null, ["callee:00c59210:8"]]
+ 0046c1e4 ["INT_ADD", "register:40f0:8", ["const:46c1e4:8", "const:4:8"]]
+ 0046c1e4 ["CALL", null, ["callee:00c59210:8"]]
- 0046c1d4 bytes 6bb31f94
+ 0046c1e4 bytes 0bb41f94
~~~


<a id="compare-ef28cd0674d72578e7cb2311e714abbe"></a>

### [`0046c1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c1d8.md) → [`0046c1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c1e8.md) FUN_0046c1e8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 3件 [`0046b000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046b/0046b000.md) [`0055d2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055d2ac.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 3件 [`0046b010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046b/0046b010.md) [`0055d2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d2bc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046c378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c1d8.md#insn-0046c378) · [`0046c440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c1d8.md#insn-0046c440) · [`0046c484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c1d8.md#insn-0046c484)
- 新版 [`0046c388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c1e8.md#insn-0046c388) · [`0046c450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c1e8.md#insn-0046c450) · [`0046c494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c1e8.md#insn-0046c494)

~~~diff
- 0046c378 ["INT_ADD", "register:40f0:8", ["const:46c378:8", "const:4:8"]]
- 0046c378 ["CALL", null, ["callee:0046b010:8"]]
+ 0046c388 ["INT_ADD", "register:40f0:8", ["const:46c388:8", "const:4:8"]]
+ 0046c388 ["CALL", null, ["callee:0046b010:8"]]
- 0046c378 bytes 22fbff97
+ 0046c388 bytes 22fbff97
- 0046c440 ["INT_ADD", "register:40f0:8", ["const:46c440:8", "const:4:8"]]
- 0046c440 ["CALL", null, ["callee:0055d2bc:8"]]
+ 0046c450 ["INT_ADD", "register:40f0:8", ["const:46c450:8", "const:4:8"]]
+ 0046c450 ["CALL", null, ["callee:0055d2bc:8"]]
- 0046c440 bytes 9bc30394
+ 0046c450 bytes 9bc30394
- 0046c484 ["INT_ADD", "register:40f0:8", ["const:46c484:8", "const:4:8"]]
- 0046c484 ["CALL", null, ["callee:0055d2bc:8"]]
+ 0046c494 ["INT_ADD", "register:40f0:8", ["const:46c494:8", "const:4:8"]]
+ 0046c494 ["CALL", null, ["callee:0055d2bc:8"]]
- 0046c484 bytes 8ac30394
+ 0046c494 bytes 8ac30394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8cf269f8528d634aa8aa451687b30bab"></a>

### [`0046c4c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c4c8.md) → [`0046c4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c4d8.md) FUN_0046c4d8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046c4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c4c8.md#insn-0046c4e4) · [`0046c504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c4c8.md#insn-0046c504)
- 新版 [`0046c4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c4d8.md#insn-0046c4f4) · [`0046c514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c4d8.md#insn-0046c514)

~~~diff
- 0046c4e4 ["INT_ADD", "register:40f0:8", ["const:46c4e4:8", "const:4:8"]]
- 0046c4e4 ["CALL", null, ["callee:00c55020:8"]]
+ 0046c4f4 ["INT_ADD", "register:40f0:8", ["const:46c4f4:8", "const:4:8"]]
+ 0046c4f4 ["CALL", null, ["callee:00c55020:8"]]
- 0046c4e4 bytes 2ba21f94
+ 0046c4f4 bytes cba21f94
- 0046c504 ["COPY", "register:0:8", ["register:4040:8"]]
- 0046c504 ["INT_ADD", "register:40f0:8", ["const:46c504:8", "const:4:8"]]
- 0046c504 ["CALLIND", null, ["register:0:8"]]
+ 0046c514 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0046c514 ["INT_ADD", "register:40f0:8", ["const:46c514:8", "const:4:8"]]
+ 0046c514 ["CALLIND", null, ["register:0:8"]]
- 0046c504 bytes 00013fd6
+ 0046c514 bytes 00013fd6
~~~


<a id="compare-f567a479a6dba15905982a07e7cda137"></a>

### [`0046c518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c518.md) → [`0046c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c528.md) FUN_0046c528

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`0048aff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048aff0.md) [`0048b238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b238.md) [`0048b43c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b43c.md) [`0048b5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b5b0.md) · 呼出先 3件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 4件 [`0048b000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b000.md) [`0048b248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b248.md) [`0048b44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b44c.md) [`0048b5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b5c0.md) · 呼出先 3件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046c53c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c518.md#insn-0046c53c) · [`0046c554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c518.md#insn-0046c554) · [`0046c578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c518.md#insn-0046c578)
- 新版 [`0046c54c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c528.md#insn-0046c54c) · [`0046c564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c528.md#insn-0046c564) · [`0046c588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c528.md#insn-0046c588)

~~~diff
- 0046c53c ["INT_ADD", "register:40f0:8", ["const:46c53c:8", "const:4:8"]]
- 0046c53c ["CALL", null, ["callee:00c54ff0:8"]]
+ 0046c54c ["INT_ADD", "register:40f0:8", ["const:46c54c:8", "const:4:8"]]
+ 0046c54c ["CALL", null, ["callee:00c54ff0:8"]]
- 0046c53c bytes 09a21f94
+ 0046c54c bytes a9a21f94
- 0046c554 ["INT_ADD", "register:40f0:8", ["const:46c554:8", "const:4:8"]]
- 0046c554 ["CALL", null, ["callee:00c55020:8"]]
+ 0046c564 ["INT_ADD", "register:40f0:8", ["const:46c564:8", "const:4:8"]]
+ 0046c564 ["CALL", null, ["callee:00c55020:8"]]
- 0046c554 bytes 0fa21f94
+ 0046c564 bytes afa21f94
- 0046c578 ["COPY", "register:0:8", ["register:4040:8"]]
- 0046c578 ["INT_ADD", "register:40f0:8", ["const:46c578:8", "const:4:8"]]
- 0046c578 ["CALLIND", null, ["register:0:8"]]
+ 0046c588 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0046c588 ["INT_ADD", "register:40f0:8", ["const:46c588:8", "const:4:8"]]
+ 0046c588 ["CALLIND", null, ["register:0:8"]]
- 0046c578 bytes 00013fd6
+ 0046c588 bytes 00013fd6
~~~


<a id="compare-63f7ea772e0c57ce94dd5d4d739122dd"></a>

### [`0046c590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c590.md) → [`0046c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md) FUN_0046c5a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0048aff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048aff0.md) [`0048b238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b238.md) [`0048b43c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b43c.md) [`0048b5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b5b0.md) · 呼出先 5件 [`0046c7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c7d4.md) [`0055d0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055d0e0.md) [`0055d298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055d298.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 4件 [`0048b000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b000.md) [`0048b248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b248.md) [`0048b44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b44c.md) [`0048b5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b5c0.md) · 呼出先 5件 [`0046c7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c7e4.md) [`0055d0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d0f0.md) [`0055d2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d2a8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046c67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c590.md#insn-0046c67c) · [`0046c694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c590.md#insn-0046c694) · [`0046c6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c590.md#insn-0046c6d8)
- 新版 [`0046c68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md#insn-0046c68c) · [`0046c6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md#insn-0046c6a4) · [`0046c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md#insn-0046c6e8)

~~~diff
- 0046c67c ["INT_ADD", "register:40f0:8", ["const:46c67c:8", "const:4:8"]]
- 0046c67c ["CALL", null, ["callee:0055d2a8:8"]]
+ 0046c68c ["INT_ADD", "register:40f0:8", ["const:46c68c:8", "const:4:8"]]
+ 0046c68c ["CALL", null, ["callee:0055d2a8:8"]]
- 0046c67c bytes 07c30394
+ 0046c68c bytes 07c30394
- 0046c694 ["INT_ADD", "register:40f0:8", ["const:46c694:8", "const:4:8"]]
- 0046c694 ["CALL", null, ["callee:0055d2a8:8"]]
+ 0046c6a4 ["INT_ADD", "register:40f0:8", ["const:46c6a4:8", "const:4:8"]]
+ 0046c6a4 ["CALL", null, ["callee:0055d2a8:8"]]
- 0046c694 bytes 01c30394
+ 0046c6a4 bytes 01c30394
- 0046c6d8 ["INT_ADD", "register:40f0:8", ["const:46c6d8:8", "const:4:8"]]
- 0046c6d8 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0046c6e8 ["INT_ADD", "register:40f0:8", ["const:46c6e8:8", "const:4:8"]]
+ 0046c6e8 ["CALL", null, ["callee:00c54ff0:8"]]
- 0046c6d8 bytes a2a11f94
+ 0046c6e8 bytes 42a21f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0835edc3d5897302f7c9a16371fabe72"></a>

### [`0046c7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c7d4.md) → [`0046c7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c7e4.md) FUN_0046c7e4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0046c590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c590.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0046c974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c974.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0046c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046c984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c984.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046c850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c7d4.md#insn-0046c850) · [`0046c890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c7d4.md#insn-0046c890) · [`0046c90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c7d4.md#insn-0046c90c)
- 新版 [`0046c860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c7e4.md#insn-0046c860) · [`0046c8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c7e4.md#insn-0046c8a0) · [`0046c91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c7e4.md#insn-0046c91c)

~~~diff
- 0046c850 ["INT_ADD", "register:40f0:8", ["const:46c850:8", "const:4:8"]]
- 0046c850 ["CALL", null, ["callee:00c591c0:8"]]
+ 0046c860 ["INT_ADD", "register:40f0:8", ["const:46c860:8", "const:4:8"]]
+ 0046c860 ["CALL", null, ["callee:00c591c0:8"]]
- 0046c850 bytes b8b11f94
+ 0046c860 bytes 58b21f94
- 0046c890 ["INT_ADD", "register:40f0:8", ["const:46c890:8", "const:4:8"]]
- 0046c890 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0046c8a0 ["INT_ADD", "register:40f0:8", ["const:46c8a0:8", "const:4:8"]]
+ 0046c8a0 ["CALL", null, ["callee:00c54ff0:8"]]
- 0046c890 bytes 34a11f94
+ 0046c8a0 bytes d4a11f94
- 0046c90c ["INT_ADD", "register:40f0:8", ["const:46c90c:8", "const:4:8"]]
- 0046c90c ["CALL", null, ["callee:00c55020:8"]]
+ 0046c91c ["INT_ADD", "register:40f0:8", ["const:46c91c:8", "const:4:8"]]
+ 0046c91c ["CALL", null, ["callee:00c55020:8"]]
- 0046c90c bytes 21a11f94
+ 0046c91c bytes c1a11f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7518e33441fd35ae0fb8dd43d12f0efc"></a>

### [`0046d75c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d75c.md) → [`0046d76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d76c.md) FUN_0046d76c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0046da0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046da0c.md)
- 新版 呼出元 1件 [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0046da1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046da1c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046d778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d75c.md#insn-0046d778)
- 新版 [`0046d788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d76c.md#insn-0046d788)

~~~diff
- 0046d778 ["INT_ADD", "register:40f0:8", ["const:46d778:8", "const:4:8"]]
- 0046d778 ["CALL", null, ["callee:0046da1c:8"]]
+ 0046d788 ["INT_ADD", "register:40f0:8", ["const:46d788:8", "const:4:8"]]
+ 0046d788 ["CALL", null, ["callee:0046da1c:8"]]
- 0046d778 bytes a5000094
+ 0046d788 bytes a5000094
~~~


<a id="compare-43b09d5d7182708b368e42157db2ec40"></a>

### [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) → [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) FUN_0046d800

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 129件 [`0046d478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d478.md) [`0046d480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d480.md) [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0048e0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e0a0.md) [`00493fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493fd8.md) · 呼出先 2件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 129件 [`0046d488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d488.md) [`0046d490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d490.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) [`00493fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493fe8.md) · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046d80c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md#insn-0046d80c) · [`0046d818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md#insn-0046d818) · [`0046d828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md#insn-0046d828)
- 新版 [`0046d81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md#insn-0046d81c) · [`0046d828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md#insn-0046d828) · [`0046d838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md#insn-0046d838)

~~~diff
- 0046d80c ["INT_ADD", "register:40f0:8", ["const:46d80c:8", "const:4:8"]]
- 0046d80c ["CALL", null, ["local:b0:8"]]
+ 0046d81c ["INT_ADD", "register:40f0:8", ["const:46d81c:8", "const:4:8"]]
+ 0046d81c ["CALL", null, ["local:b0:8"]]
- 0046d80c bytes f9ffff97
+ 0046d81c bytes f9ffff97
- 0046d818 ["INT_ADD", "register:40f0:8", ["const:46d818:8", "const:4:8"]]
- 0046d818 ["CALL", null, ["local:b0:8"]]
+ 0046d828 ["INT_ADD", "register:40f0:8", ["const:46d828:8", "const:4:8"]]
+ 0046d828 ["CALL", null, ["local:b0:8"]]
- 0046d818 bytes f6ffff97
+ 0046d828 bytes f6ffff97
- 0046d828 ["INT_ADD", "register:40f0:8", ["const:46d828:8", "const:4:8"]]
- 0046d828 ["CALL", null, ["callee:00c591e0:8"]]
+ 0046d838 ["INT_ADD", "register:40f0:8", ["const:46d838:8", "const:4:8"]]
+ 0046d838 ["CALL", null, ["callee:00c591e0:8"]]
- 0046d828 bytes caad1f94
+ 0046d838 bytes 6aae1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-447086394fb5f8e8929d5c9fb043d56e"></a>

### [`0046d908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d908.md) → [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) FUN_0046d918

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 21件 [`0046d480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d480.md) [`00494fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494fdc.md) [`005103c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00510/005103c0.md) [`0054ab44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054a/0054ab44.md) [`0054f4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054f/0054f4f4.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 21件 [`0046d490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d490.md) [`00494fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md) [`005103d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/005103d0.md) [`0054ab54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054ab54.md) [`0054f504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f504.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046d98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d908.md#insn-0046d98c) · [`0046d9b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d908.md#insn-0046d9b8)
- 新版 [`0046d99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md#insn-0046d99c) · [`0046d9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md#insn-0046d9c8)

~~~diff
- 0046d98c ["INT_ADD", "register:40f0:8", ["const:46d98c:8", "const:4:8"]]
- 0046d98c ["CALL", null, ["callee:00c59380:8"]]
+ 0046d99c ["INT_ADD", "register:40f0:8", ["const:46d99c:8", "const:4:8"]]
+ 0046d99c ["CALL", null, ["callee:00c59380:8"]]
- 0046d98c bytes d9ad1f94
+ 0046d99c bytes 79ae1f94
- 0046d9b8 ["INT_ADD", "register:40f0:8", ["const:46d9b8:8", "const:4:8"]]
- 0046d9b8 ["CALL", null, ["callee:00c59380:8"]]
+ 0046d9c8 ["INT_ADD", "register:40f0:8", ["const:46d9c8:8", "const:4:8"]]
+ 0046d9c8 ["CALL", null, ["callee:00c59380:8"]]
- 0046d9b8 bytes cead1f94
+ 0046d9c8 bytes 6eae1f94
~~~


<a id="compare-83fa43c8d865e1540c8641fed7375c1b"></a>

### [`0046da0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046da0c.md) → [`0046da1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046da1c.md) FUN_0046da1c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0046d75c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d75c.md) [`00865914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00865/00865914.md) [`008902f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00890/008902f8.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 3件 [`0046d76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d76c.md) [`00865c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/00865c7c.md) [`00890660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/00890660.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046da78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046da0c.md#insn-0046da78) · [`0046dad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046da0c.md#insn-0046dad4)
- 新版 [`0046da88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046da1c.md#insn-0046da88) · [`0046dae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046da1c.md#insn-0046dae4)

~~~diff
- 0046da78 ["INT_ADD", "register:40f0:8", ["const:46da78:8", "const:4:8"]]
- 0046da78 ["CALL", null, ["callee:00c59380:8"]]
+ 0046da88 ["INT_ADD", "register:40f0:8", ["const:46da88:8", "const:4:8"]]
+ 0046da88 ["CALL", null, ["callee:00c59380:8"]]
- 0046da78 bytes 9ead1f94
+ 0046da88 bytes 3eae1f94
- 0046dad4 ["INT_ADD", "register:40f0:8", ["const:46dad4:8", "const:4:8"]]
- 0046dad4 ["CALL", null, ["callee:00c59380:8"]]
+ 0046dae4 ["INT_ADD", "register:40f0:8", ["const:46dae4:8", "const:4:8"]]
+ 0046dae4 ["CALL", null, ["callee:00c59380:8"]]
- 0046dad4 bytes 87ad1f94
+ 0046dae4 bytes 27ae1f94
~~~


<a id="compare-6c955a64a21ede91f5ea93f9f0d5bb8e"></a>

### [`0046dcd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046dcd4.md) → [`0046dce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046dce4.md) FUN_0046dce4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 55件 [`00467964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467964.md) [`00467a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467a78.md) [`005c80f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c8/005c80f0.md) [`005e6bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e6/005e6bb0.md) [`005ec664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ec/005ec664.md) · 呼出先 1件 [`00c59480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59480.md)
- 新版 呼出元 55件 [`00467974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467974.md) [`00467a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467a88.md) [`005c8100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c8/005c8100.md) [`005e6bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e6/005e6bc0.md) [`005ec674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ec/005ec674.md) · 呼出先 1件 [`00c59710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59710.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046dcfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046dcd4.md#insn-0046dcfc)
- 新版 [`0046dd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046dce4.md#insn-0046dd0c)

~~~diff
- 0046dcfc ["INT_ADD", "register:40f0:8", ["const:46dcfc:8", "const:4:8"]]
- 0046dcfc ["CALL", null, ["callee:00c59710:8"]]
+ 0046dd0c ["INT_ADD", "register:40f0:8", ["const:46dd0c:8", "const:4:8"]]
+ 0046dd0c ["CALL", null, ["callee:00c59710:8"]]
- 0046dcfc bytes e1ad1f94
+ 0046dd0c bytes 81ae1f94
~~~


<a id="compare-144f13b07017779982c24846b20dd158"></a>

### [`0046dd0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046dd0c.md) → [`0046dd1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046dd1c.md) FUN_0046dd1c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 21件 [`00467964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467964.md) [`00467a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467a78.md) [`005ec664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ec/005ec664.md) [`005ee9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ee/005ee9c0.md) [`005f3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f3/005f3680.md) · 呼出先 1件 [`00c59490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59490.md)
- 新版 呼出元 21件 [`00467974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467974.md) [`00467a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467a88.md) [`005ec674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ec/005ec674.md) [`005ee9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ee/005ee9d0.md) [`005f3690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f3/005f3690.md) · 呼出先 1件 [`00c59720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59720.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046dd34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046dd0c.md#insn-0046dd34)
- 新版 [`0046dd44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046dd1c.md#insn-0046dd44)

~~~diff
- 0046dd34 ["INT_ADD", "register:40f0:8", ["const:46dd34:8", "const:4:8"]]
- 0046dd34 ["CALL", null, ["callee:00c59720:8"]]
+ 0046dd44 ["INT_ADD", "register:40f0:8", ["const:46dd44:8", "const:4:8"]]
+ 0046dd44 ["CALL", null, ["callee:00c59720:8"]]
- 0046dd34 bytes d7ad1f94
+ 0046dd44 bytes 77ae1f94
~~~


<a id="compare-364aae53b4024d5e0f840df9fdafc19e"></a>

### [`0046dd44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046dd44.md) → [`0046dd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046dd54.md) FUN_0046dd54

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`005f3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f3/005f3680.md) [`005fc790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fc/005fc790.md) [`006b2f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b2f64.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) · 呼出先 1件 [`00c594b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594b0.md)
- 新版 呼出元 7件 [`005f3690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f3/005f3690.md) [`005fc7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fc/005fc7a0.md) [`006b2f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2f74.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 1件 [`00c59740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59740.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046dd54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046dd44.md#insn-0046dd54)
- 新版 [`0046dd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046dd54.md#insn-0046dd64)

~~~diff
- 0046dd54 ["INT_ADD", "register:40f0:8", ["const:46dd54:8", "const:4:8"]]
- 0046dd54 ["CALL", null, ["callee:00c59740:8"]]
+ 0046dd64 ["INT_ADD", "register:40f0:8", ["const:46dd64:8", "const:4:8"]]
+ 0046dd64 ["CALL", null, ["callee:00c59740:8"]]
- 0046dd54 bytes d7ad1f94
+ 0046dd64 bytes 77ae1f94
~~~


<a id="compare-de0cd9335c5249fef5204f0774862b5f"></a>

### [`0046de60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046de60.md) → [`0046de70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de70.md) FUN_0046de70

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 15件 [`0046db20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046db20.md) [`0055ffdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055ffdc.md) [`00560034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/00560034.md) [`005e8588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8588.md) [`00866af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00866/00866af8.md) · 呼出先 2件 [`0046df90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046df90.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 15件 [`0046db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db30.md) [`0055ffec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055ffec.md) [`00560044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560044.md) [`005e8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8598.md) [`00866e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/00866e60.md) · 呼出先 2件 [`0046dfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046dfa0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046df14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046de60.md#insn-0046df14) · [`0046df64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046de60.md#insn-0046df64) · [`0046df8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046de60.md#insn-0046df8c)
- 新版 [`0046df24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de70.md#insn-0046df24) · [`0046df74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de70.md#insn-0046df74) · [`0046df9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de70.md#insn-0046df9c)

~~~diff
- 0046df14 ["INT_ADD", "register:40f0:8", ["const:46df14:8", "const:4:8"]]
- 0046df14 ["CALL", null, ["callee:0046dfa0:8"]]
+ 0046df24 ["INT_ADD", "register:40f0:8", ["const:46df24:8", "const:4:8"]]
+ 0046df24 ["CALL", null, ["callee:0046dfa0:8"]]
- 0046df14 bytes 1f000094
+ 0046df24 bytes 1f000094
- 0046df64 ["INT_ADD", "register:40f0:8", ["const:46df64:8", "const:4:8"]]
- 0046df64 ["CALL", null, ["callee:0046dfa0:8"]]
+ 0046df74 ["INT_ADD", "register:40f0:8", ["const:46df74:8", "const:4:8"]]
+ 0046df74 ["CALL", null, ["callee:0046dfa0:8"]]
- 0046df64 bytes 0b000094
+ 0046df74 bytes 0b000094
- 0046df8c ["INT_ADD", "register:40f0:8", ["const:46df8c:8", "const:4:8"]]
- 0046df8c ["CALL", null, ["callee:00c59210:8"]]
+ 0046df9c ["INT_ADD", "register:40f0:8", ["const:46df9c:8", "const:4:8"]]
+ 0046df9c ["CALL", null, ["callee:00c59210:8"]]
- 0046df8c bytes fdab1f94
+ 0046df9c bytes 9dac1f94
~~~


<a id="compare-93b6c2d1fe42fd3ba1ada143414148d5"></a>

### [`0046e184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046e184.md) → [`0046e194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046e194.md) FUN_0046e194

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0046fabc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046fabc.md) · 呼出先 12件 [`004679b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/004679b0.md) [`00467a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467a00.md) [`00467a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467a78.md) [`00467b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467b40.md) [`0048a2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048a2ac.md)
- 新版 呼出元 1件 [`0046facc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046facc.md) · 呼出先 12件 [`004679c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/004679c0.md) [`00467a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467a10.md) [`00467a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467a88.md) [`00467b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467b50.md) [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046e314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046e184.md#insn-0046e314) · [`0046e320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046e184.md#insn-0046e320) · [`0046e344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046e184.md#insn-0046e344)
- 新版 [`0046e324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046e194.md#insn-0046e324) · [`0046e330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046e194.md#insn-0046e330) · [`0046e354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046e194.md#insn-0046e354)

~~~diff
- 0046e314 ["INT_ADD", "register:40f0:8", ["const:46e314:8", "const:4:8"]]
- 0046e314 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0046e324 ["INT_ADD", "register:40f0:8", ["const:46e324:8", "const:4:8"]]
+ 0046e324 ["CALL", null, ["callee:00c54ff0:8"]]
- 0046e314 bytes 939a1f94
+ 0046e324 bytes 339b1f94
- 0046e320 ["INT_ADD", "register:40f0:8", ["const:46e320:8", "const:4:8"]]
- 0046e320 ["CALL", null, ["callee:00c55020:8"]]
+ 0046e330 ["INT_ADD", "register:40f0:8", ["const:46e330:8", "const:4:8"]]
+ 0046e330 ["CALL", null, ["callee:00c55020:8"]]
- 0046e320 bytes 9c9a1f94
+ 0046e330 bytes 3c9b1f94
- 0046e344 ["INT_ADD", "register:40f0:8", ["const:46e344:8", "const:4:8"]]
- 0046e344 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0046e354 ["INT_ADD", "register:40f0:8", ["const:46e354:8", "const:4:8"]]
+ 0046e354 ["CALL", null, ["callee:00c54ff0:8"]]
- 0046e344 bytes 879a1f94
+ 0046e354 bytes 279b1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1bab376353d5a87c19afc61ebe64f88"></a>

### [`0046e898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046e898.md) → [`0046e8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046e8a8.md) FUN_0046e8a8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 30件 [`005e3504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e3/005e3504.md) [`005ede6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ed/005ede6c.md) [`005ee9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ee/005ee9c0.md) [`005ef99c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ef/005ef99c.md) [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 30件 [`005e3514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e3/005e3514.md) [`005ede7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ed/005ede7c.md) [`005ee9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ee/005ee9d0.md) [`005ef9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046e8b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046e898.md#insn-0046e8b4) · [`0046e8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046e898.md#insn-0046e8d4)
- 新版 [`0046e8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046e8a8.md#insn-0046e8c4) · [`0046e8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046e8a8.md#insn-0046e8e4)

~~~diff
- 0046e8b4 ["INT_ADD", "register:40f0:8", ["const:46e8b4:8", "const:4:8"]]
- 0046e8b4 ["CALL", null, ["callee:00c55020:8"]]
+ 0046e8c4 ["INT_ADD", "register:40f0:8", ["const:46e8c4:8", "const:4:8"]]
+ 0046e8c4 ["CALL", null, ["callee:00c55020:8"]]
- 0046e8b4 bytes 37991f94
+ 0046e8c4 bytes d7991f94
- 0046e8d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0046e8d4 ["INT_ADD", "register:40f0:8", ["const:46e8d4:8", "const:4:8"]]
- 0046e8d4 ["CALLIND", null, ["register:0:8"]]
+ 0046e8e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0046e8e4 ["INT_ADD", "register:40f0:8", ["const:46e8e4:8", "const:4:8"]]
+ 0046e8e4 ["CALLIND", null, ["register:0:8"]]
- 0046e8d4 bytes 00013fd6
+ 0046e8e4 bytes 00013fd6
~~~


<a id="compare-92a75ad8177526c4b7ced73867963aea"></a>

### [`0046e8e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046e8e8.md) → [`0046e8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046e8f8.md) FUN_0046e8f8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0046c0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0d4.md) · 呼出先 7件 [`00467e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e50.md) [`00468f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/00468f3c.md) [`0046b000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046b/0046b000.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`0046c0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0e4.md) · 呼出先 7件 [`00467e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e60.md) [`00468f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468f4c.md) [`0046b010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046b/0046b010.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046e944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046e8e8.md#insn-0046e944) · [`0046e964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046e8e8.md#insn-0046e964) · [`0046e984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046e8e8.md#insn-0046e984)
- 新版 [`0046e954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046e8f8.md#insn-0046e954) · [`0046e974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046e8f8.md#insn-0046e974) · [`0046e994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046e8f8.md#insn-0046e994)

~~~diff
- 0046e944 ["INT_ADD", "register:40f0:8", ["const:46e944:8", "const:4:8"]]
- 0046e944 ["CALL", null, ["callee:00467e60:8"]]
+ 0046e954 ["INT_ADD", "register:40f0:8", ["const:46e954:8", "const:4:8"]]
+ 0046e954 ["CALL", null, ["callee:00467e60:8"]]
- 0046e944 bytes 43e5ff97
+ 0046e954 bytes 43e5ff97
- 0046e964 ["INT_ADD", "register:40f0:8", ["const:46e964:8", "const:4:8"]]
- 0046e964 ["CALL", null, ["callee:00468f4c:8"]]
+ 0046e974 ["INT_ADD", "register:40f0:8", ["const:46e974:8", "const:4:8"]]
+ 0046e974 ["CALL", null, ["callee:00468f4c:8"]]
- 0046e964 bytes 76e9ff97
+ 0046e974 bytes 76e9ff97
- 0046e984 ["INT_ADD", "register:40f0:8", ["const:46e984:8", "const:4:8"]]
- 0046e984 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0046e994 ["INT_ADD", "register:40f0:8", ["const:46e994:8", "const:4:8"]]
+ 0046e994 ["CALL", null, ["callee:00c54ff0:8"]]
- 0046e984 bytes f7981f94
+ 0046e994 bytes 97991f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80ca4591180eaee3c96a1fbc9f93149f"></a>

### [`0046eb8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046eb8c.md) → [`0046eb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb9c.md) FUN_0046eb9c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007f2a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f2/007f2a74.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007f2bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f2/007f2bb4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046ebd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046eb8c.md#insn-0046ebd4)
- 新版 [`0046ebe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb9c.md#insn-0046ebe4)

~~~diff
- 0046ebd4 ["INT_ADD", "register:40f0:8", ["const:46ebd4:8", "const:4:8"]]
- 0046ebd4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0046ebe4 ["INT_ADD", "register:40f0:8", ["const:46ebe4:8", "const:4:8"]]
+ 0046ebe4 ["CALL", null, ["callee:00c591e0:8"]]
- 0046ebd4 bytes dfa81f94
+ 0046ebe4 bytes 7fa91f94
~~~


<a id="compare-2d6d6d35fc95743f8d82f3678c19aea3"></a>

### [`0046f9cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f9cc.md) → [`0046f9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f9dc.md) FUN_0046f9dc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 13件 [`005ede6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ed/005ede6c.md) [`005ee9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ee/005ee9c0.md) [`005ef99c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ef/005ef99c.md) [`006dcd48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006dc/006dcd48.md) [`0078c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078c/0078c650.md) · 呼出先 3件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 13件 [`005ede7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ed/005ede7c.md) [`005ee9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ee/005ee9d0.md) [`005ef9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md) [`006dcd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dcd54.md) [`0078c65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078c/0078c65c.md) · 呼出先 3件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046f9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f9cc.md#insn-0046f9f0) · [`0046fa08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f9cc.md#insn-0046fa08) · [`0046fa2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f9cc.md#insn-0046fa2c)
- 新版 [`0046fa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f9dc.md#insn-0046fa00) · [`0046fa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f9dc.md#insn-0046fa18) · [`0046fa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f9dc.md#insn-0046fa3c)

~~~diff
- 0046f9f0 ["INT_ADD", "register:40f0:8", ["const:46f9f0:8", "const:4:8"]]
- 0046f9f0 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0046fa00 ["INT_ADD", "register:40f0:8", ["const:46fa00:8", "const:4:8"]]
+ 0046fa00 ["CALL", null, ["callee:00c54ff0:8"]]
- 0046f9f0 bytes dc941f94
+ 0046fa00 bytes 7c951f94
- 0046fa08 ["INT_ADD", "register:40f0:8", ["const:46fa08:8", "const:4:8"]]
- 0046fa08 ["CALL", null, ["callee:00c55020:8"]]
+ 0046fa18 ["INT_ADD", "register:40f0:8", ["const:46fa18:8", "const:4:8"]]
+ 0046fa18 ["CALL", null, ["callee:00c55020:8"]]
- 0046fa08 bytes e2941f94
+ 0046fa18 bytes 82951f94
- 0046fa2c ["COPY", "register:0:8", ["register:4040:8"]]
- 0046fa2c ["INT_ADD", "register:40f0:8", ["const:46fa2c:8", "const:4:8"]]
- 0046fa2c ["CALLIND", null, ["register:0:8"]]
+ 0046fa3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0046fa3c ["INT_ADD", "register:40f0:8", ["const:46fa3c:8", "const:4:8"]]
+ 0046fa3c ["CALLIND", null, ["register:0:8"]]
- 0046fa2c bytes 00013fd6
+ 0046fa3c bytes 00013fd6
~~~


<a id="compare-daa458bd4b7775ebe5746f7a8aab20fc"></a>

### [`0046fa44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046fa44.md) → [`0046fa54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046fa54.md) FUN_0046fa54

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 31件 [`005e1fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e1/005e1fa8.md) [`005e3504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e3/005e3504.md) [`005ede6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ed/005ede6c.md) [`005ee9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ee/005ee9c0.md) [`005ef99c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ef/005ef99c.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 31件 [`005e1fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1fb8.md) [`005e3514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e3/005e3514.md) [`005ede7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ed/005ede7c.md) [`005ee9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ee/005ee9d0.md) [`005ef9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0046fa70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046fa44.md#insn-0046fa70) · [`0046fa84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046fa44.md#insn-0046fa84) · [`0046fa8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046fa44.md#insn-0046fa8c)
- 新版 [`0046fa80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046fa54.md#insn-0046fa80) · [`0046fa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046fa54.md#insn-0046fa94) · [`0046fa9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046fa54.md#insn-0046fa9c)

~~~diff
- 0046fa70 ["INT_ADD", "register:40f0:8", ["const:46fa70:8", "const:4:8"]]
- 0046fa70 ["CALL", null, ["callee:00c55020:8"]]
+ 0046fa80 ["INT_ADD", "register:40f0:8", ["const:46fa80:8", "const:4:8"]]
+ 0046fa80 ["CALL", null, ["callee:00c55020:8"]]
- 0046fa70 bytes c8941f94
+ 0046fa80 bytes 68951f94
- 0046fa84 ["COPY", "register:0:8", ["register:4040:8"]]
- 0046fa84 ["INT_ADD", "register:40f0:8", ["const:46fa84:8", "const:4:8"]]
- 0046fa84 ["CALLIND", null, ["register:0:8"]]
+ 0046fa94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0046fa94 ["INT_ADD", "register:40f0:8", ["const:46fa94:8", "const:4:8"]]
+ 0046fa94 ["CALLIND", null, ["register:0:8"]]
- 0046fa84 bytes 00013fd6
+ 0046fa94 bytes 00013fd6
- 0046fa8c ["INT_ADD", "register:40f0:8", ["const:46fa8c:8", "const:4:8"]]
- 0046fa8c ["CALL", null, ["callee:00c591b0:8"]]
+ 0046fa9c ["INT_ADD", "register:40f0:8", ["const:46fa9c:8", "const:4:8"]]
+ 0046fa9c ["CALL", null, ["callee:00c591b0:8"]]
- 0046fa8c bytes 25a51f94
+ 0046fa9c bytes c5a51f94
~~~


<a id="compare-5618ad6931d508e653f18e8044ff9aa9"></a>

### [`004704c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/004704c4.md) → [`004704d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/004704d4.md) FUN_004704d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0046ecd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046ecd0.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004706b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/004706b4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`0046ece0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ece0.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004706c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/004706c4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047056c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/004704c4.md#insn-0047056c) · [`004705ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/004704c4.md#insn-004705ac) · [`004705f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/004704c4.md#insn-004705f0)
- 新版 [`0047057c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/004704d4.md#insn-0047057c) · [`004705bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/004704d4.md#insn-004705bc) · [`00470600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/004704d4.md#insn-00470600)

~~~diff
- 0047056c ["INT_ADD", "register:40f0:8", ["const:47056c:8", "const:4:8"]]
- 0047056c ["CALL", null, ["callee:00c591c0:8"]]
+ 0047057c ["INT_ADD", "register:40f0:8", ["const:47057c:8", "const:4:8"]]
+ 0047057c ["CALL", null, ["callee:00c591c0:8"]]
- 0047056c bytes 71a21f94
+ 0047057c bytes 11a31f94
- 004705ac ["INT_ADD", "register:40f0:8", ["const:4705ac:8", "const:4:8"]]
- 004705ac ["CALL", null, ["callee:00c593c0:8"]]
+ 004705bc ["INT_ADD", "register:40f0:8", ["const:4705bc:8", "const:4:8"]]
+ 004705bc ["CALL", null, ["callee:00c593c0:8"]]
- 004705ac bytes e1a21f94
+ 004705bc bytes 81a31f94
- 004705f0 ["INT_ADD", "register:40f0:8", ["const:4705f0:8", "const:4:8"]]
- 004705f0 ["CALL", null, ["callee:00c593c0:8"]]
+ 00470600 ["INT_ADD", "register:40f0:8", ["const:470600:8", "const:4:8"]]
+ 00470600 ["CALL", null, ["callee:00c593c0:8"]]
- 004705f0 bytes d0a21f94
+ 00470600 bytes 70a31f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7fae57335ca7f6a21e22cb968e44e95"></a>

### [`004706c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/004706c8.md) → [`004706d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/004706d8.md) FUN_004706d8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0046ecd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046ecd0.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004707f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/004707f4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`0046ece0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ece0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470804.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00470740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/004706c8.md#insn-00470740) · [`00470764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/004706c8.md#insn-00470764) · [`00470790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/004706c8.md#insn-00470790)
- 新版 [`00470750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/004706d8.md#insn-00470750) · [`00470774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/004706d8.md#insn-00470774) · [`004707a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/004706d8.md#insn-004707a0)

~~~diff
- 00470740 ["INT_ADD", "register:40f0:8", ["const:470740:8", "const:4:8"]]
- 00470740 ["CALL", null, ["callee:00c591c0:8"]]
+ 00470750 ["INT_ADD", "register:40f0:8", ["const:470750:8", "const:4:8"]]
+ 00470750 ["CALL", null, ["callee:00c591c0:8"]]
- 00470740 bytes fca11f94
+ 00470750 bytes 9ca21f94
- 00470764 ["INT_ADD", "register:40f0:8", ["const:470764:8", "const:4:8"]]
- 00470764 ["CALL", null, ["callee:00c593c0:8"]]
+ 00470774 ["INT_ADD", "register:40f0:8", ["const:470774:8", "const:4:8"]]
+ 00470774 ["CALL", null, ["callee:00c593c0:8"]]
- 00470764 bytes 73a21f94
+ 00470774 bytes 13a31f94
- 00470790 ["INT_ADD", "register:40f0:8", ["const:470790:8", "const:4:8"]]
- 00470790 ["CALL", null, ["callee:00c593c0:8"]]
+ 004707a0 ["INT_ADD", "register:40f0:8", ["const:4707a0:8", "const:4:8"]]
+ 004707a0 ["CALL", null, ["callee:00c593c0:8"]]
- 00470790 bytes 68a21f94
+ 004707a0 bytes 08a31f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8515891d48cea027a50f422bad43a0c"></a>

### [`00470808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470808.md) → [`00470818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470818.md) FUN_00470818

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0046f414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f414.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00467948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467948.md) [`00470a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470a60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0046f424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f424.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00467958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467958.md) [`00470a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470a70.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004708c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470808.md#insn-004708c0) · [`00470904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470808.md#insn-00470904) · [`0047098c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470808.md#insn-0047098c)
- 新版 [`004708d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470818.md#insn-004708d0) · [`00470914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470818.md#insn-00470914) · [`0047099c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470818.md#insn-0047099c)

~~~diff
- 004708c0 ["INT_ADD", "register:40f0:8", ["const:4708c0:8", "const:4:8"]]
- 004708c0 ["CALL", null, ["callee:00c591c0:8"]]
+ 004708d0 ["INT_ADD", "register:40f0:8", ["const:4708d0:8", "const:4:8"]]
+ 004708d0 ["CALL", null, ["callee:00c591c0:8"]]
- 004708c0 bytes 9ca11f94
+ 004708d0 bytes 3ca21f94
- 00470904 ["INT_ADD", "register:40f0:8", ["const:470904:8", "const:4:8"]]
- 00470904 ["CALL", null, ["callee:00467958:8"]]
+ 00470914 ["INT_ADD", "register:40f0:8", ["const:470914:8", "const:4:8"]]
+ 00470914 ["CALL", null, ["callee:00467958:8"]]
- 00470904 bytes 11dcff97
+ 00470914 bytes 11dcff97
- 0047098c ["INT_ADD", "register:40f0:8", ["const:47098c:8", "const:4:8"]]
- 0047098c ["CALL", null, ["callee:00467958:8"]]
+ 0047099c ["INT_ADD", "register:40f0:8", ["const:47099c:8", "const:4:8"]]
+ 0047099c ["CALL", null, ["callee:00467958:8"]]
- 0047098c bytes efdbff97
+ 0047099c bytes efdbff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b181a3195ef810374f48de5d11817695"></a>

### [`00470a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470a74.md) → [`00470a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470a84.md) FUN_00470a84

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0046f414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f414.md) [`0047b270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b270.md) [`009e4ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4ea8.md) [`00a365dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a36/00a365dc.md) [`00b1438c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b14/00b1438c.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 5件 [`0046f424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f424.md) [`0047b280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b280.md) [`009e5210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e5/009e5210.md) [`00a36944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36944.md) [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00470aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470a74.md#insn-00470aec) · [`00470b10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470a74.md#insn-00470b10) · [`00470b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470a74.md#insn-00470b3c)
- 新版 [`00470afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470a84.md#insn-00470afc) · [`00470b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470a84.md#insn-00470b20) · [`00470b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470a84.md#insn-00470b4c)

~~~diff
- 00470aec ["INT_ADD", "register:40f0:8", ["const:470aec:8", "const:4:8"]]
- 00470aec ["CALL", null, ["callee:00c591c0:8"]]
+ 00470afc ["INT_ADD", "register:40f0:8", ["const:470afc:8", "const:4:8"]]
+ 00470afc ["CALL", null, ["callee:00c591c0:8"]]
- 00470aec bytes 11a11f94
+ 00470afc bytes b1a11f94
- 00470b10 ["INT_ADD", "register:40f0:8", ["const:470b10:8", "const:4:8"]]
- 00470b10 ["CALL", null, ["callee:00c593c0:8"]]
+ 00470b20 ["INT_ADD", "register:40f0:8", ["const:470b20:8", "const:4:8"]]
+ 00470b20 ["CALL", null, ["callee:00c593c0:8"]]
- 00470b10 bytes 88a11f94
+ 00470b20 bytes 28a21f94
- 00470b3c ["INT_ADD", "register:40f0:8", ["const:470b3c:8", "const:4:8"]]
- 00470b3c ["CALL", null, ["callee:00c593c0:8"]]
+ 00470b4c ["INT_ADD", "register:40f0:8", ["const:470b4c:8", "const:4:8"]]
+ 00470b4c ["CALL", null, ["callee:00c593c0:8"]]
- 00470b3c bytes 7da11f94
+ 00470b4c bytes 1da21f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3dc1b83a8117a3084927cc7df3622bfa"></a>

### [`00470bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470bb4.md) → [`00470bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bc4.md) FUN_00470bc4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0046f414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f414.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ce0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`0046f424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f424.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470cf0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00470c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470bb4.md#insn-00470c2c) · [`00470c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470bb4.md#insn-00470c50) · [`00470c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470bb4.md#insn-00470c7c)
- 新版 [`00470c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bc4.md#insn-00470c3c) · [`00470c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bc4.md#insn-00470c60) · [`00470c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bc4.md#insn-00470c8c)

~~~diff
- 00470c2c ["INT_ADD", "register:40f0:8", ["const:470c2c:8", "const:4:8"]]
- 00470c2c ["CALL", null, ["callee:00c591c0:8"]]
+ 00470c3c ["INT_ADD", "register:40f0:8", ["const:470c3c:8", "const:4:8"]]
+ 00470c3c ["CALL", null, ["callee:00c591c0:8"]]
- 00470c2c bytes c1a01f94
+ 00470c3c bytes 61a11f94
- 00470c50 ["INT_ADD", "register:40f0:8", ["const:470c50:8", "const:4:8"]]
- 00470c50 ["CALL", null, ["callee:00c593c0:8"]]
+ 00470c60 ["INT_ADD", "register:40f0:8", ["const:470c60:8", "const:4:8"]]
+ 00470c60 ["CALL", null, ["callee:00c593c0:8"]]
- 00470c50 bytes 38a11f94
+ 00470c60 bytes d8a11f94
- 00470c7c ["INT_ADD", "register:40f0:8", ["const:470c7c:8", "const:4:8"]]
- 00470c7c ["CALL", null, ["callee:00c593c0:8"]]
+ 00470c8c ["INT_ADD", "register:40f0:8", ["const:470c8c:8", "const:4:8"]]
+ 00470c8c ["CALL", null, ["callee:00c593c0:8"]]
- 00470c7c bytes 2da11f94
+ 00470c8c bytes cda11f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0e272525d34e277deb3f7430d436516d"></a>

### [`00470cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470cf4.md) → [`00470d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470d04.md) FUN_00470d04

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 19件 [`0046fabc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046fabc.md) [`00641adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/00641adc.md) [`00684bec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00684/00684bec.md) [`0068b238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0068b/0068b238.md) [`0068ca18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0068c/0068ca18.md) · 呼出先 5件 [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 19件 [`0046facc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046facc.md) [`00641aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641aec.md) [`00684bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00684/00684bfc.md) [`0068b248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0068b/0068b248.md) [`0068ca28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0068c/0068ca28.md) · 呼出先 5件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00470d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470cf4.md#insn-00470d38) · [`00470d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470cf4.md#insn-00470d80) · [`00470da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470cf4.md#insn-00470da8)
- 新版 [`00470d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470d04.md#insn-00470d48) · [`00470d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470d04.md#insn-00470d90) · [`00470db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470d04.md#insn-00470db8)

~~~diff
- 00470d38 ["INT_ADD", "register:40f0:8", ["const:470d38:8", "const:4:8"]]
- 00470d38 ["CALL", null, ["callee:00c591e0:8"]]
+ 00470d48 ["INT_ADD", "register:40f0:8", ["const:470d48:8", "const:4:8"]]
+ 00470d48 ["CALL", null, ["callee:00c591e0:8"]]
- 00470d38 bytes 86a01f94
+ 00470d48 bytes 26a11f94
- 00470d80 ["INT_ADD", "register:40f0:8", ["const:470d80:8", "const:4:8"]]
- 00470d80 ["CALL", null, ["callee:00c591c0:8"]]
+ 00470d90 ["INT_ADD", "register:40f0:8", ["const:470d90:8", "const:4:8"]]
+ 00470d90 ["CALL", null, ["callee:00c591c0:8"]]
- 00470d80 bytes 6ca01f94
+ 00470d90 bytes 0ca11f94
- 00470da8 ["INT_ADD", "register:40f0:8", ["const:470da8:8", "const:4:8"]]
- 00470da8 ["CALL", null, ["callee:00c59330:8"]]
+ 00470db8 ["INT_ADD", "register:40f0:8", ["const:470db8:8", "const:4:8"]]
+ 00470db8 ["CALL", null, ["callee:00c59330:8"]]
- 00470da8 bytes bea01f94
+ 00470db8 bytes 5ea11f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d6b63d91f8086cd2d930483c9352af5"></a>

### [`00471250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471250.md) → [`00471260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471260.md) FUN_00471260

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004711b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/004711b4.md) · 呼出先 3件 [`00471f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471f90.md) [`0047201c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/0047201c.md) [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md)
- 新版 呼出元 1件 [`004711c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004711c4.md) · 呼出先 3件 [`00471fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md) [`0047202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00471264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471250.md#insn-00471264) · [`00471270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471250.md#insn-00471270) · [`0047127c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471250.md#insn-0047127c)
- 新版 [`00471274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471260.md#insn-00471274) · [`00471280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471260.md#insn-00471280) · [`0047128c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471260.md#insn-0047128c)

~~~diff
- 00471264 ["INT_ADD", "register:40f0:8", ["const:471264:8", "const:4:8"]]
- 00471264 ["CALL", null, ["callee:00c59190:8"]]
+ 00471274 ["INT_ADD", "register:40f0:8", ["const:471274:8", "const:4:8"]]
+ 00471274 ["CALL", null, ["callee:00c59190:8"]]
- 00471264 bytes 279f1f94
+ 00471274 bytes c79f1f94
- 00471270 ["INT_ADD", "register:40f0:8", ["const:471270:8", "const:4:8"]]
- 00471270 ["CALL", null, ["callee:00471fa0:8"]]
+ 00471280 ["INT_ADD", "register:40f0:8", ["const:471280:8", "const:4:8"]]
+ 00471280 ["CALL", null, ["callee:00471fa0:8"]]
- 00471270 bytes 48030094
+ 00471280 bytes 48030094
- 0047127c ["INT_ADD", "register:40f0:8", ["const:47127c:8", "const:4:8"]]
- 0047127c ["CALL", null, ["callee:00471fa0:8"]]
+ 0047128c ["INT_ADD", "register:40f0:8", ["const:47128c:8", "const:4:8"]]
+ 0047128c ["CALL", null, ["callee:00471fa0:8"]]
- 0047127c bytes 45030094
+ 0047128c bytes 45030094
~~~


<a id="compare-3274ab675ac8ae3418f82876fc8d2511"></a>

### [`00471a34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471a34.md) → [`00471a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471a44.md) FUN_00471a44

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00471a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471a34.md#insn-00471a50) · [`00471a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471a34.md#insn-00471a70)
- 新版 [`00471a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471a44.md#insn-00471a60) · [`00471a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471a44.md#insn-00471a80)

~~~diff
- 00471a50 ["INT_ADD", "register:40f0:8", ["const:471a50:8", "const:4:8"]]
- 00471a50 ["CALL", null, ["callee:00c55020:8"]]
+ 00471a60 ["INT_ADD", "register:40f0:8", ["const:471a60:8", "const:4:8"]]
+ 00471a60 ["CALL", null, ["callee:00c55020:8"]]
- 00471a50 bytes d08c1f94
+ 00471a60 bytes 708d1f94
- 00471a70 ["COPY", "register:0:8", ["register:4040:8"]]
- 00471a70 ["INT_ADD", "register:40f0:8", ["const:471a70:8", "const:4:8"]]
- 00471a70 ["CALLIND", null, ["register:0:8"]]
+ 00471a80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00471a80 ["INT_ADD", "register:40f0:8", ["const:471a80:8", "const:4:8"]]
+ 00471a80 ["CALLIND", null, ["register:0:8"]]
- 00471a70 bytes 00013fd6
+ 00471a80 bytes 00013fd6
~~~


<a id="compare-5994051a28843abedd2270ed90c5fa5d"></a>

### [`00471c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471c90.md) → [`00471ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471ca0.md) FUN_00471ca0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00484b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00484/00484b20.md) [`00488af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00488/00488af0.md) [`004899fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00489/004899fc.md) [`00b1217c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b12/00b1217c.md) · 呼出先 14件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043df04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043df04.md) [`00472314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472314.md) [`00472418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472418.md) [`004726c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004726c4.md)
- 新版 呼出元 4件 [`00484b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484b30.md) [`00488b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488b00.md) [`00489a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489a0c.md) [`00b12400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b12/00b12400.md) · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`00472324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472324.md) [`00472428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472428.md) [`004726d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004726d4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00471cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471c90.md#insn-00471cc8) · [`00471cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471c90.md#insn-00471cd4) · [`00471d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471c90.md#insn-00471d18)
- 新版 [`00471cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471ca0.md#insn-00471cd8) · [`00471ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471ca0.md#insn-00471ce4) · [`00471d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471ca0.md#insn-00471d28)

~~~diff
- 00471cc8 ["INT_ADD", "register:40f0:8", ["const:471cc8:8", "const:4:8"]]
- 00471cc8 ["CALL", null, ["callee:00c59410:8"]]
+ 00471cd8 ["INT_ADD", "register:40f0:8", ["const:471cd8:8", "const:4:8"]]
+ 00471cd8 ["CALL", null, ["callee:00c59410:8"]]
- 00471cc8 bytes 2e9d1f94
+ 00471cd8 bytes ce9d1f94
- 00471cd4 ["INT_ADD", "register:40f0:8", ["const:471cd4:8", "const:4:8"]]
- 00471cd4 ["CALL", null, ["callee:004726d4:8"]]
+ 00471ce4 ["INT_ADD", "register:40f0:8", ["const:471ce4:8", "const:4:8"]]
+ 00471ce4 ["CALL", null, ["callee:004726d4:8"]]
- 00471cd4 bytes 7c020094
+ 00471ce4 bytes 7c020094
- 00471d18 ["INT_ADD", "register:40f0:8", ["const:471d18:8", "const:4:8"]]
- 00471d18 ["CALL", null, ["callee:0043be90:8"]]
+ 00471d28 ["INT_ADD", "register:40f0:8", ["const:471d28:8", "const:4:8"]]
+ 00471d28 ["CALL", null, ["callee:0043be90:8"]]
- 00471d18 bytes 5a28ff97
+ 00471d28 bytes 5a28ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e71fd11359f20310f9c379bf50ecfcdf"></a>

### [`00471f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471f64.md) → [`00471f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471f74.md) FUN_00471f74

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009275b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00927/009275b0.md) · 呼出先 1件 [`004728cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004728cc.md)
- 新版 呼出元 1件 [`00927918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00927/00927918.md) · 呼出先 1件 [`004728dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004728dc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00471f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471f64.md#insn-00471f74)
- 新版 [`00471f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471f74.md#insn-00471f84)

~~~diff
- 00471f74 ["INT_ADD", "register:40f0:8", ["const:471f74:8", "const:4:8"]]
- 00471f74 ["CALL", null, ["callee:004728dc:8"]]
+ 00471f84 ["INT_ADD", "register:40f0:8", ["const:471f84:8", "const:4:8"]]
+ 00471f84 ["CALL", null, ["callee:004728dc:8"]]
- 00471f74 bytes 56020094
+ 00471f84 bytes 56020094
~~~


<a id="compare-5472b0260adf3bc5e071fde46c93b97a"></a>

### [`00471f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471f90.md) → [`00471fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md) FUN_00471fa0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00471250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471250.md) [`00471f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471f90.md) · 呼出先 4件 [`00471f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471f90.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00471260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471260.md) [`00471fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md) · 呼出先 4件 [`00471fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00471fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471f90.md#insn-00471fac) · [`00471fb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471f90.md#insn-00471fb8) · [`00471fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471f90.md#insn-00471fcc)
- 新版 [`00471fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md#insn-00471fbc) · [`00471fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md#insn-00471fc8) · [`00471fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md#insn-00471fdc)

~~~diff
- 00471fac ["INT_ADD", "register:40f0:8", ["const:471fac:8", "const:4:8"]]
- 00471fac ["CALL", null, ["local:b0:8"]]
+ 00471fbc ["INT_ADD", "register:40f0:8", ["const:471fbc:8", "const:4:8"]]
+ 00471fbc ["CALL", null, ["local:b0:8"]]
- 00471fac bytes f9ffff97
+ 00471fbc bytes f9ffff97
- 00471fb8 ["INT_ADD", "register:40f0:8", ["const:471fb8:8", "const:4:8"]]
- 00471fb8 ["CALL", null, ["local:b0:8"]]
+ 00471fc8 ["INT_ADD", "register:40f0:8", ["const:471fc8:8", "const:4:8"]]
+ 00471fc8 ["CALL", null, ["local:b0:8"]]
- 00471fb8 bytes f6ffff97
+ 00471fc8 bytes f6ffff97
- 00471fcc ["INT_ADD", "register:40f0:8", ["const:471fcc:8", "const:4:8"]]
- 00471fcc ["CALL", null, ["callee:00c55020:8"]]
+ 00471fdc ["INT_ADD", "register:40f0:8", ["const:471fdc:8", "const:4:8"]]
+ 00471fdc ["CALL", null, ["callee:00c55020:8"]]
- 00471fcc bytes 718b1f94
+ 00471fdc bytes 118c1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b23a4600226d72a0516efe74833eb1f"></a>

### [`0047201c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/0047201c.md) → [`0047202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md) FUN_0047202c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00471250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471250.md) [`0047201c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/0047201c.md) · 呼出先 2件 [`0047201c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/0047201c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00471260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471260.md) [`0047202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md) · 呼出先 2件 [`0047202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/0047201c.md#insn-00472038) · [`00472044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/0047201c.md#insn-00472044) · [`00472054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/0047201c.md#insn-00472054)
- 新版 [`00472048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md#insn-00472048) · [`00472054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md#insn-00472054) · [`00472064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md#insn-00472064)

~~~diff
- 00472038 ["INT_ADD", "register:40f0:8", ["const:472038:8", "const:4:8"]]
- 00472038 ["CALL", null, ["local:b0:8"]]
+ 00472048 ["INT_ADD", "register:40f0:8", ["const:472048:8", "const:4:8"]]
+ 00472048 ["CALL", null, ["local:b0:8"]]
- 00472038 bytes f9ffff97
+ 00472048 bytes f9ffff97
- 00472044 ["INT_ADD", "register:40f0:8", ["const:472044:8", "const:4:8"]]
- 00472044 ["CALL", null, ["local:b0:8"]]
+ 00472054 ["INT_ADD", "register:40f0:8", ["const:472054:8", "const:4:8"]]
+ 00472054 ["CALL", null, ["local:b0:8"]]
- 00472044 bytes f6ffff97
+ 00472054 bytes f6ffff97
- 00472054 ["INT_ADD", "register:40f0:8", ["const:472054:8", "const:4:8"]]
- 00472054 ["CALL", null, ["callee:00c591e0:8"]]
+ 00472064 ["INT_ADD", "register:40f0:8", ["const:472064:8", "const:4:8"]]
+ 00472064 ["CALL", null, ["callee:00c591e0:8"]]
- 00472054 bytes bf9b1f94
+ 00472064 bytes 5f9c1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b046e9a724add93dbdeaec61a991591"></a>

### [`0047207c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/0047207c.md) → [`0047208c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047208c.md) FUN_0047208c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00471294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471294.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`004721b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004721b4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`004721c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004721c4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004720b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/0047207c.md#insn-004720b0) · [`004720d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/0047207c.md#insn-004720d0) · [`0047210c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/0047207c.md#insn-0047210c)
- 新版 [`004720c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047208c.md#insn-004720c0) · [`004720e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047208c.md#insn-004720e0) · [`0047211c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047208c.md#insn-0047211c)

~~~diff
- 004720b0 ["INT_ADD", "register:40f0:8", ["const:4720b0:8", "const:4:8"]]
- 004720b0 ["CALL", null, ["callee:004721c4:8"]]
+ 004720c0 ["INT_ADD", "register:40f0:8", ["const:4720c0:8", "const:4:8"]]
+ 004720c0 ["CALL", null, ["callee:004721c4:8"]]
- 004720b0 bytes 41000094
+ 004720c0 bytes 41000094
- 004720d0 ["INT_ADD", "register:40f0:8", ["const:4720d0:8", "const:4:8"]]
- 004720d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 004720e0 ["INT_ADD", "register:40f0:8", ["const:4720e0:8", "const:4:8"]]
+ 004720e0 ["CALL", null, ["callee:00c591c0:8"]]
- 004720d0 bytes 989b1f94
+ 004720e0 bytes 389c1f94
- 0047210c ["INT_ADD", "register:40f0:8", ["const:47210c:8", "const:4:8"]]
- 0047210c ["CALL", null, ["callee:0043be90:8"]]
+ 0047211c ["INT_ADD", "register:40f0:8", ["const:47211c:8", "const:4:8"]]
+ 0047211c ["CALL", null, ["callee:0043be90:8"]]
- 0047210c bytes 5d27ff97
+ 0047211c bytes 5d27ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ce1465cda0de7c4cfe31e0b35e79503"></a>

### [`004721b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004721b4.md) → [`004721c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004721c4.md) FUN_004721c4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0047207c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/0047207c.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`0047208c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047208c.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004721b4.md#insn-00472238) · [`00472264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004721b4.md#insn-00472264)
- 新版 [`00472248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004721c4.md#insn-00472248) · [`00472274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004721c4.md#insn-00472274)

~~~diff
- 00472238 ["INT_ADD", "register:40f0:8", ["const:472238:8", "const:4:8"]]
- 00472238 ["CALL", null, ["callee:00c59380:8"]]
+ 00472248 ["INT_ADD", "register:40f0:8", ["const:472248:8", "const:4:8"]]
+ 00472248 ["CALL", null, ["callee:00c59380:8"]]
- 00472238 bytes ae9b1f94
+ 00472248 bytes 4e9c1f94
- 00472264 ["INT_ADD", "register:40f0:8", ["const:472264:8", "const:4:8"]]
- 00472264 ["CALL", null, ["callee:00c59380:8"]]
+ 00472274 ["INT_ADD", "register:40f0:8", ["const:472274:8", "const:4:8"]]
+ 00472274 ["CALL", null, ["callee:00c59380:8"]]
- 00472264 bytes a39b1f94
+ 00472274 bytes 439c1f94
~~~


<a id="compare-200af01d84caff0aade34a813d549de0"></a>

### [`004722b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004722b8.md) → [`004722c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004722c8.md) FUN_004722c8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004722e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004722b8.md#insn-004722e4) · [`004722f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004722b8.md#insn-004722f4)
- 新版 [`004722f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004722c8.md#insn-004722f4) · [`00472304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004722c8.md#insn-00472304)

~~~diff
- 004722e4 ["INT_ADD", "register:40f0:8", ["const:4722e4:8", "const:4:8"]]
- 004722e4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004722f4 ["INT_ADD", "register:40f0:8", ["const:4722f4:8", "const:4:8"]]
+ 004722f4 ["CALL", null, ["callee:00c591e0:8"]]
- 004722e4 bytes 1b9b1f94
+ 004722f4 bytes bb9b1f94
- 004722f4 ["INT_ADD", "register:40f0:8", ["const:4722f4:8", "const:4:8"]]
- 004722f4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00472304 ["INT_ADD", "register:40f0:8", ["const:472304:8", "const:4:8"]]
+ 00472304 ["CALL", null, ["callee:00c591e0:8"]]
- 004722f4 bytes 179b1f94
+ 00472304 bytes b79b1f94
~~~


<a id="compare-a4732a62307e6b3d73eb6b821208d576"></a>

### [`00472314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472314.md) → [`00472324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472324.md) FUN_00472324

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00471294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471294.md) [`00471c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471c90.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) [`00471ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471ca0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472314.md#insn-00472380) · [`004723dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472314.md#insn-004723dc)
- 新版 [`00472390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472324.md#insn-00472390) · [`004723ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472324.md#insn-004723ec)

~~~diff
- 00472380 ["INT_ADD", "register:40f0:8", ["const:472380:8", "const:4:8"]]
- 00472380 ["CALL", null, ["callee:00c59380:8"]]
+ 00472390 ["INT_ADD", "register:40f0:8", ["const:472390:8", "const:4:8"]]
+ 00472390 ["CALL", null, ["callee:00c59380:8"]]
- 00472380 bytes 5c9b1f94
+ 00472390 bytes fc9b1f94
- 004723dc ["INT_ADD", "register:40f0:8", ["const:4723dc:8", "const:4:8"]]
- 004723dc ["CALL", null, ["callee:00c59380:8"]]
+ 004723ec ["INT_ADD", "register:40f0:8", ["const:4723ec:8", "const:4:8"]]
+ 004723ec ["CALL", null, ["callee:00c59380:8"]]
- 004723dc bytes 459b1f94
+ 004723ec bytes e59b1f94
~~~


<a id="compare-15535f93f34decfe4408cae079cfef9c"></a>

### [`00472418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472418.md) → [`00472428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472428.md) FUN_00472428

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00471294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471294.md) [`00471c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471c90.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00472544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472544.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) [`00471ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471ca0.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00472554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472554.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047244c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472418.md#insn-0047244c) · [`0047246c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472418.md#insn-0047246c) · [`004724a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472418.md#insn-004724a8)
- 新版 [`0047245c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472428.md#insn-0047245c) · [`0047247c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472428.md#insn-0047247c) · [`004724b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472428.md#insn-004724b8)

~~~diff
- 0047244c ["INT_ADD", "register:40f0:8", ["const:47244c:8", "const:4:8"]]
- 0047244c ["CALL", null, ["callee:00472554:8"]]
+ 0047245c ["INT_ADD", "register:40f0:8", ["const:47245c:8", "const:4:8"]]
+ 0047245c ["CALL", null, ["callee:00472554:8"]]
- 0047244c bytes 3e000094
+ 0047245c bytes 3e000094
- 0047246c ["INT_ADD", "register:40f0:8", ["const:47246c:8", "const:4:8"]]
- 0047246c ["CALL", null, ["callee:00c591c0:8"]]
+ 0047247c ["INT_ADD", "register:40f0:8", ["const:47247c:8", "const:4:8"]]
+ 0047247c ["CALL", null, ["callee:00c591c0:8"]]
- 0047246c bytes b19a1f94
+ 0047247c bytes 519b1f94
- 004724a8 ["INT_ADD", "register:40f0:8", ["const:4724a8:8", "const:4:8"]]
- 004724a8 ["CALL", null, ["callee:0043be90:8"]]
+ 004724b8 ["INT_ADD", "register:40f0:8", ["const:4724b8:8", "const:4:8"]]
+ 004724b8 ["CALL", null, ["callee:0043be90:8"]]
- 004724a8 bytes 7626ff97
+ 004724b8 bytes 7626ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6708905562c008a8d59c7f5ee321b736"></a>

### [`00472544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472544.md) → [`00472554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472554.md) FUN_00472554

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00472418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472418.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00472428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472428.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004725c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472544.md#insn-004725c8) · [`004725f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472544.md#insn-004725f4)
- 新版 [`004725d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472554.md#insn-004725d8) · [`00472604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472554.md#insn-00472604)

~~~diff
- 004725c8 ["INT_ADD", "register:40f0:8", ["const:4725c8:8", "const:4:8"]]
- 004725c8 ["CALL", null, ["callee:00c59380:8"]]
+ 004725d8 ["INT_ADD", "register:40f0:8", ["const:4725d8:8", "const:4:8"]]
+ 004725d8 ["CALL", null, ["callee:00c59380:8"]]
- 004725c8 bytes ca9a1f94
+ 004725d8 bytes 6a9b1f94
- 004725f4 ["INT_ADD", "register:40f0:8", ["const:4725f4:8", "const:4:8"]]
- 004725f4 ["CALL", null, ["callee:00c59380:8"]]
+ 00472604 ["INT_ADD", "register:40f0:8", ["const:472604:8", "const:4:8"]]
+ 00472604 ["CALL", null, ["callee:00c59380:8"]]
- 004725f4 bytes bf9a1f94
+ 00472604 bytes 5f9b1f94
~~~


<a id="compare-bd4c9ec5b23ba1f6d84361f18a73dd6a"></a>

### [`00472648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472648.md) → [`00472658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472658.md) FUN_00472658

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472648.md#insn-00472678) · [`0047268c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472648.md#insn-0047268c) · [`00472694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472648.md#insn-00472694)
- 新版 [`00472688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472658.md#insn-00472688) · [`0047269c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472658.md#insn-0047269c) · [`004726a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472658.md#insn-004726a4)

~~~diff
- 00472678 ["INT_ADD", "register:40f0:8", ["const:472678:8", "const:4:8"]]
- 00472678 ["CALL", null, ["callee:00c55020:8"]]
+ 00472688 ["INT_ADD", "register:40f0:8", ["const:472688:8", "const:4:8"]]
+ 00472688 ["CALL", null, ["callee:00c55020:8"]]
- 00472678 bytes c6891f94
+ 00472688 bytes 668a1f94
- 0047268c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047268c ["INT_ADD", "register:40f0:8", ["const:47268c:8", "const:4:8"]]
- 0047268c ["CALLIND", null, ["register:0:8"]]
+ 0047269c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047269c ["INT_ADD", "register:40f0:8", ["const:47269c:8", "const:4:8"]]
+ 0047269c ["CALLIND", null, ["register:0:8"]]
- 0047268c bytes 00013fd6
+ 0047269c bytes 00013fd6
- 00472694 ["INT_ADD", "register:40f0:8", ["const:472694:8", "const:4:8"]]
- 00472694 ["CALL", null, ["callee:00c591b0:8"]]
+ 004726a4 ["INT_ADD", "register:40f0:8", ["const:4726a4:8", "const:4:8"]]
+ 004726a4 ["CALL", null, ["callee:00c591b0:8"]]
- 00472694 bytes 239a1f94
+ 004726a4 bytes c39a1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a8cb8bb103a4c43145ee7b21258b632"></a>

### [`004726c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004726c4.md) → [`004726d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004726d4.md) FUN_004726d4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00471a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471a84.md) [`00471c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471c90.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`00471a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471a94.md) [`00471ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471ca0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004726c4.md#insn-00472730) · [`0047278c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004726c4.md#insn-0047278c)
- 新版 [`00472740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004726d4.md#insn-00472740) · [`0047279c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004726d4.md#insn-0047279c)

~~~diff
- 00472730 ["INT_ADD", "register:40f0:8", ["const:472730:8", "const:4:8"]]
- 00472730 ["CALL", null, ["callee:00c59380:8"]]
+ 00472740 ["INT_ADD", "register:40f0:8", ["const:472740:8", "const:4:8"]]
+ 00472740 ["CALL", null, ["callee:00c59380:8"]]
- 00472730 bytes 709a1f94
+ 00472740 bytes 109b1f94
- 0047278c ["INT_ADD", "register:40f0:8", ["const:47278c:8", "const:4:8"]]
- 0047278c ["CALL", null, ["callee:00c59380:8"]]
+ 0047279c ["INT_ADD", "register:40f0:8", ["const:47279c:8", "const:4:8"]]
+ 0047279c ["CALL", null, ["callee:00c59380:8"]]
- 0047278c bytes 599a1f94
+ 0047279c bytes f99a1f94
~~~


<a id="compare-c1bf3525c19cd045fa49253218987023"></a>

### [`004727c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004727c8.md) → [`004727d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004727d8.md) FUN_004727d8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00471a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471a84.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00471a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471a94.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004727c8.md#insn-00472834) · [`00472890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004727c8.md#insn-00472890)
- 新版 [`00472844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004727d8.md#insn-00472844) · [`004728a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004727d8.md#insn-004728a0)

~~~diff
- 00472834 ["INT_ADD", "register:40f0:8", ["const:472834:8", "const:4:8"]]
- 00472834 ["CALL", null, ["callee:00c59380:8"]]
+ 00472844 ["INT_ADD", "register:40f0:8", ["const:472844:8", "const:4:8"]]
+ 00472844 ["CALL", null, ["callee:00c59380:8"]]
- 00472834 bytes 2f9a1f94
+ 00472844 bytes cf9a1f94
- 00472890 ["INT_ADD", "register:40f0:8", ["const:472890:8", "const:4:8"]]
- 00472890 ["CALL", null, ["callee:00c59380:8"]]
+ 004728a0 ["INT_ADD", "register:40f0:8", ["const:4728a0:8", "const:4:8"]]
+ 004728a0 ["CALL", null, ["callee:00c59380:8"]]
- 00472890 bytes 189a1f94
+ 004728a0 bytes b89a1f94
~~~


<a id="compare-02abf5b5d9a48dc7739d76dae59856ad"></a>

### [`004728cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004728cc.md) → [`004728dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004728dc.md) FUN_004728dc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00471f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471f64.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00471f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471f74.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004728cc.md#insn-00472938) · [`00472994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/004728cc.md#insn-00472994)
- 新版 [`00472948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004728dc.md#insn-00472948) · [`004729a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004728dc.md#insn-004729a4)

~~~diff
- 00472938 ["INT_ADD", "register:40f0:8", ["const:472938:8", "const:4:8"]]
- 00472938 ["CALL", null, ["callee:00c59380:8"]]
+ 00472948 ["INT_ADD", "register:40f0:8", ["const:472948:8", "const:4:8"]]
+ 00472948 ["CALL", null, ["callee:00c59380:8"]]
- 00472938 bytes ee991f94
+ 00472948 bytes 8e9a1f94
- 00472994 ["INT_ADD", "register:40f0:8", ["const:472994:8", "const:4:8"]]
- 00472994 ["CALL", null, ["callee:00c59380:8"]]
+ 004729a4 ["INT_ADD", "register:40f0:8", ["const:4729a4:8", "const:4:8"]]
+ 004729a4 ["CALL", null, ["callee:00c59380:8"]]
- 00472994 bytes d7991f94
+ 004729a4 bytes 779a1f94
~~~


<a id="compare-e42ff9311f45b80f49b25716ee9cf29d"></a>

### [`00472d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472d6c.md) → [`00472d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472d7c.md) FUN_00472d7c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472d6c.md#insn-00472dbc) · [`00472dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472d6c.md#insn-00472dd0) · [`00472dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472d6c.md#insn-00472dd8)
- 新版 [`00472dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472d7c.md#insn-00472dcc) · [`00472de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472d7c.md#insn-00472de0) · [`00472de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472d7c.md#insn-00472de8)

~~~diff
- 00472dbc ["INT_ADD", "register:40f0:8", ["const:472dbc:8", "const:4:8"]]
- 00472dbc ["CALL", null, ["callee:00c55020:8"]]
+ 00472dcc ["INT_ADD", "register:40f0:8", ["const:472dcc:8", "const:4:8"]]
+ 00472dcc ["CALL", null, ["callee:00c55020:8"]]
- 00472dbc bytes f5871f94
+ 00472dcc bytes 95881f94
- 00472dd0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00472dd0 ["INT_ADD", "register:40f0:8", ["const:472dd0:8", "const:4:8"]]
- 00472dd0 ["CALLIND", null, ["register:0:8"]]
+ 00472de0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00472de0 ["INT_ADD", "register:40f0:8", ["const:472de0:8", "const:4:8"]]
+ 00472de0 ["CALLIND", null, ["register:0:8"]]
- 00472dd0 bytes 00013fd6
+ 00472de0 bytes 00013fd6
- 00472dd8 ["INT_ADD", "register:40f0:8", ["const:472dd8:8", "const:4:8"]]
- 00472dd8 ["CALL", null, ["callee:00c591b0:8"]]
+ 00472de8 ["INT_ADD", "register:40f0:8", ["const:472de8:8", "const:4:8"]]
+ 00472de8 ["CALL", null, ["callee:00c591b0:8"]]
- 00472dd8 bytes 52981f94
+ 00472de8 bytes f2981f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e892522c46aeeb0764c2f868ed3b854"></a>

### [`00472e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472e58.md) → [`00472e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472e68.md) FUN_00472e68

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0088d124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0088d/0088d124.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0088d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d48c.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472e58.md#insn-00472ea0) · [`00472eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472e58.md#insn-00472eb4) · [`00472ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472e58.md#insn-00472ebc)
- 新版 [`00472eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472e68.md#insn-00472eb0) · [`00472ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472e68.md#insn-00472ec4) · [`00472ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472e68.md#insn-00472ecc)

~~~diff
- 00472ea0 ["INT_ADD", "register:40f0:8", ["const:472ea0:8", "const:4:8"]]
- 00472ea0 ["CALL", null, ["callee:00c55020:8"]]
+ 00472eb0 ["INT_ADD", "register:40f0:8", ["const:472eb0:8", "const:4:8"]]
+ 00472eb0 ["CALL", null, ["callee:00c55020:8"]]
- 00472ea0 bytes bc871f94
+ 00472eb0 bytes 5c881f94
- 00472eb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00472eb4 ["INT_ADD", "register:40f0:8", ["const:472eb4:8", "const:4:8"]]
- 00472eb4 ["CALLIND", null, ["register:0:8"]]
+ 00472ec4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00472ec4 ["INT_ADD", "register:40f0:8", ["const:472ec4:8", "const:4:8"]]
+ 00472ec4 ["CALLIND", null, ["register:0:8"]]
- 00472eb4 bytes 00013fd6
+ 00472ec4 bytes 00013fd6
- 00472ebc ["INT_ADD", "register:40f0:8", ["const:472ebc:8", "const:4:8"]]
- 00472ebc ["CALL", null, ["callee:00c591b0:8"]]
+ 00472ecc ["INT_ADD", "register:40f0:8", ["const:472ecc:8", "const:4:8"]]
+ 00472ecc ["CALL", null, ["callee:00c591b0:8"]]
- 00472ebc bytes 19981f94
+ 00472ecc bytes b9981f94
~~~


<a id="compare-386f3bf8650ff3632ff9720aa4d0efa0"></a>

### [`00472f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472f1c.md) → [`00472f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f2c.md) FUN_00472f2c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0088d124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0088d/0088d124.md) [`00894dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00894/00894dc0.md) [`0089e4cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089e/0089e4cc.md) · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 3件 [`0088d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d48c.md) [`00895128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00895/00895128.md) [`0089e834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089e/0089e834.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472f1c.md#insn-00472f40)
- 新版 [`00472f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f2c.md#insn-00472f50)

~~~diff
- 00472f40 ["INT_ADD", "register:40f0:8", ["const:472f40:8", "const:4:8"]]
- 00472f40 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00472f50 ["INT_ADD", "register:40f0:8", ["const:472f50:8", "const:4:8"]]
+ 00472f50 ["CALL", null, ["callee:00c54ff0:8"]]
- 00472f40 bytes 88871f94
+ 00472f50 bytes 28881f94
~~~


<a id="compare-9396ddb9e53b42e63a07cb8208b5c601"></a>

### [`00472f4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472f4c.md) → [`00472f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f5c.md) FUN_00472f5c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0088d874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0088d/0088d874.md) · 呼出先 4件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 4件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472f4c.md#insn-00472fa0) · [`00472fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472f4c.md#insn-00472fac) · [`00472fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00472/00472f4c.md#insn-00472fd0)
- 新版 [`00472fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f5c.md#insn-00472fb0) · [`00472fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f5c.md#insn-00472fbc) · [`00472fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f5c.md#insn-00472fe0)

~~~diff
- 00472fa0 ["INT_ADD", "register:40f0:8", ["const:472fa0:8", "const:4:8"]]
- 00472fa0 ["CALL", null, ["callee:00c59380:8"]]
+ 00472fb0 ["INT_ADD", "register:40f0:8", ["const:472fb0:8", "const:4:8"]]
+ 00472fb0 ["CALL", null, ["callee:00c59380:8"]]
- 00472fa0 bytes 54981f94
+ 00472fb0 bytes f4981f94
- 00472fac ["INT_ADD", "register:40f0:8", ["const:472fac:8", "const:4:8"]]
- 00472fac ["CALL", null, ["callee:00c591e0:8"]]
+ 00472fbc ["INT_ADD", "register:40f0:8", ["const:472fbc:8", "const:4:8"]]
+ 00472fbc ["CALL", null, ["callee:00c591e0:8"]]
- 00472fac bytes e9971f94
+ 00472fbc bytes 89981f94
- 00472fd0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00472fd0 ["INT_ADD", "register:40f0:8", ["const:472fd0:8", "const:4:8"]]
- 00472fd0 ["CALLIND", null, ["register:0:8"]]
+ 00472fe0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00472fe0 ["INT_ADD", "register:40f0:8", ["const:472fe0:8", "const:4:8"]]
+ 00472fe0 ["CALLIND", null, ["register:0:8"]]
- 00472fd0 bytes 20013fd6
+ 00472fe0 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3a29c71ae465342b01b7e916789e83e"></a>

### [`00473298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/00473298.md) → [`004732a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004732a8.md) FUN_004732a8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004732b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/00473298.md#insn-004732b4) · [`004732d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/00473298.md#insn-004732d4)
- 新版 [`004732c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004732a8.md#insn-004732c4) · [`004732e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004732a8.md#insn-004732e4)

~~~diff
- 004732b4 ["INT_ADD", "register:40f0:8", ["const:4732b4:8", "const:4:8"]]
- 004732b4 ["CALL", null, ["callee:00c55020:8"]]
+ 004732c4 ["INT_ADD", "register:40f0:8", ["const:4732c4:8", "const:4:8"]]
+ 004732c4 ["CALL", null, ["callee:00c55020:8"]]
- 004732b4 bytes b7861f94
+ 004732c4 bytes 57871f94
- 004732d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004732d4 ["INT_ADD", "register:40f0:8", ["const:4732d4:8", "const:4:8"]]
- 004732d4 ["CALLIND", null, ["register:0:8"]]
+ 004732e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004732e4 ["INT_ADD", "register:40f0:8", ["const:4732e4:8", "const:4:8"]]
+ 004732e4 ["CALLIND", null, ["register:0:8"]]
- 004732d4 bytes 00013fd6
+ 004732e4 bytes 00013fd6
~~~


<a id="compare-66aa71778fb066d2fe477836c807d935"></a>

### [`004732e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004732e8.md) → [`004732f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004732f8.md) FUN_004732f8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00473304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004732e8.md#insn-00473304) · [`00473324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004732e8.md#insn-00473324)
- 新版 [`00473314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004732f8.md#insn-00473314) · [`00473334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004732f8.md#insn-00473334)

~~~diff
- 00473304 ["INT_ADD", "register:40f0:8", ["const:473304:8", "const:4:8"]]
- 00473304 ["CALL", null, ["callee:00c55020:8"]]
+ 00473314 ["INT_ADD", "register:40f0:8", ["const:473314:8", "const:4:8"]]
+ 00473314 ["CALL", null, ["callee:00c55020:8"]]
- 00473304 bytes a3861f94
+ 00473314 bytes 43871f94
- 00473324 ["COPY", "register:0:8", ["register:4040:8"]]
- 00473324 ["INT_ADD", "register:40f0:8", ["const:473324:8", "const:4:8"]]
- 00473324 ["CALLIND", null, ["register:0:8"]]
+ 00473334 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00473334 ["INT_ADD", "register:40f0:8", ["const:473334:8", "const:4:8"]]
+ 00473334 ["CALLIND", null, ["register:0:8"]]
- 00473324 bytes 00013fd6
+ 00473334 bytes 00013fd6
~~~


<a id="compare-1126d021319aa8dd44b1f7e92688a062"></a>

### [`00473338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/00473338.md) → [`00473348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473348.md) FUN_00473348

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00473354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/00473338.md#insn-00473354) · [`00473374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/00473338.md#insn-00473374)
- 新版 [`00473364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473348.md#insn-00473364) · [`00473384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473348.md#insn-00473384)

~~~diff
- 00473354 ["INT_ADD", "register:40f0:8", ["const:473354:8", "const:4:8"]]
- 00473354 ["CALL", null, ["callee:00c55020:8"]]
+ 00473364 ["INT_ADD", "register:40f0:8", ["const:473364:8", "const:4:8"]]
+ 00473364 ["CALL", null, ["callee:00c55020:8"]]
- 00473354 bytes 8f861f94
+ 00473364 bytes 2f871f94
- 00473374 ["COPY", "register:0:8", ["register:4040:8"]]
- 00473374 ["INT_ADD", "register:40f0:8", ["const:473374:8", "const:4:8"]]
- 00473374 ["CALLIND", null, ["register:0:8"]]
+ 00473384 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00473384 ["INT_ADD", "register:40f0:8", ["const:473384:8", "const:4:8"]]
+ 00473384 ["CALLIND", null, ["register:0:8"]]
- 00473374 bytes 00013fd6
+ 00473384 bytes 00013fd6
~~~


<a id="compare-1019fa422708c4add844681cbe898f06"></a>

### [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) → [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) FUN_004738b0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 33件 [`004736f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004736f4.md) [`004817c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004817c0.md) [`00484570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00484/00484570.md) [`004bc474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc474.md) [`004c3e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3e9c.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004412bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412bc.md) [`00479984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479984.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 33件 [`00473704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473704.md) [`004817d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004817d0.md) [`00484580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484580.md) [`004bc484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc484.md) [`004c3eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00479994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479994.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00473904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md#insn-00473904) · [`00473964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md#insn-00473964) · [`004739b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md#insn-004739b0)
- 新版 [`00473914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md#insn-00473914) · [`00473974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md#insn-00473974) · [`004739c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md#insn-004739c0)

~~~diff
- 00473904 ["INT_ADD", "register:40f0:8", ["const:473904:8", "const:4:8"]]
- 00473904 ["CALL", null, ["callee:00c591c0:8"]]
+ 00473914 ["INT_ADD", "register:40f0:8", ["const:473914:8", "const:4:8"]]
+ 00473914 ["CALL", null, ["callee:00c591c0:8"]]
- 00473904 bytes 8b951f94
+ 00473914 bytes 2b961f94
- 00473964 ["INT_ADD", "register:40f0:8", ["const:473964:8", "const:4:8"]]
- 00473964 ["CALL", null, ["callee:0043be90:8"]]
+ 00473974 ["INT_ADD", "register:40f0:8", ["const:473974:8", "const:4:8"]]
+ 00473974 ["CALL", null, ["callee:0043be90:8"]]
- 00473964 bytes 4721ff97
+ 00473974 bytes 4721ff97
- 004739b0 ["INT_ADD", "register:40f0:8", ["const:4739b0:8", "const:4:8"]]
- 004739b0 ["CALL", null, ["callee:004412cc:8"]]
+ 004739c0 ["INT_ADD", "register:40f0:8", ["const:4739c0:8", "const:4:8"]]
+ 004739c0 ["CALL", null, ["callee:004412cc:8"]]
- 004739b0 bytes 4336ff97
+ 004739c0 bytes 4336ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40ae472d4b4470d7b556bd71de2a597a"></a>

### [`004741cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/004741cc.md) → [`004741dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004741dc.md) FUN_004741dc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0088d874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0088d/0088d874.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004741e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/004741cc.md#insn-004741e8) · [`00474208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/004741cc.md#insn-00474208)
- 新版 [`004741f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004741dc.md#insn-004741f8) · [`00474218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004741dc.md#insn-00474218)

~~~diff
- 004741e8 ["INT_ADD", "register:40f0:8", ["const:4741e8:8", "const:4:8"]]
- 004741e8 ["CALL", null, ["callee:00c55020:8"]]
+ 004741f8 ["INT_ADD", "register:40f0:8", ["const:4741f8:8", "const:4:8"]]
+ 004741f8 ["CALL", null, ["callee:00c55020:8"]]
- 004741e8 bytes ea821f94
+ 004741f8 bytes 8a831f94
- 00474208 ["COPY", "register:0:8", ["register:4040:8"]]
- 00474208 ["INT_ADD", "register:40f0:8", ["const:474208:8", "const:4:8"]]
- 00474208 ["CALLIND", null, ["register:0:8"]]
+ 00474218 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00474218 ["INT_ADD", "register:40f0:8", ["const:474218:8", "const:4:8"]]
+ 00474218 ["CALLIND", null, ["register:0:8"]]
- 00474208 bytes 00013fd6
+ 00474218 bytes 00013fd6
~~~


<a id="compare-74aa28d1e67175e77ebf29fccb69d2e0"></a>

### [`0047421c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/0047421c.md) → [`0047422c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/0047422c.md) FUN_0047422c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00474238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/0047421c.md#insn-00474238) · [`0047424c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/0047421c.md#insn-0047424c) · [`0047426c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/0047421c.md#insn-0047426c)
- 新版 [`00474248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/0047422c.md#insn-00474248) · [`0047425c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/0047422c.md#insn-0047425c) · [`0047427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/0047422c.md#insn-0047427c)

~~~diff
- 00474238 ["INT_ADD", "register:40f0:8", ["const:474238:8", "const:4:8"]]
- 00474238 ["CALL", null, ["callee:00c591e0:8"]]
+ 00474248 ["INT_ADD", "register:40f0:8", ["const:474248:8", "const:4:8"]]
+ 00474248 ["CALL", null, ["callee:00c591e0:8"]]
- 00474238 bytes 46931f94
+ 00474248 bytes e6931f94
- 0047424c ["INT_ADD", "register:40f0:8", ["const:47424c:8", "const:4:8"]]
- 0047424c ["CALL", null, ["callee:00c55020:8"]]
+ 0047425c ["INT_ADD", "register:40f0:8", ["const:47425c:8", "const:4:8"]]
+ 0047425c ["CALL", null, ["callee:00c55020:8"]]
- 0047424c bytes d1821f94
+ 0047425c bytes 71831f94
- 0047426c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047426c ["INT_ADD", "register:40f0:8", ["const:47426c:8", "const:4:8"]]
- 0047426c ["CALLIND", null, ["register:0:8"]]
+ 0047427c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047427c ["INT_ADD", "register:40f0:8", ["const:47427c:8", "const:4:8"]]
+ 0047427c ["CALLIND", null, ["register:0:8"]]
- 0047426c bytes 00013fd6
+ 0047427c bytes 00013fd6
~~~


<a id="compare-cfcc7bb177a92708442eaf4d0bf6b2ac"></a>

### [`00474280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474280.md) → [`00474290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474290.md) FUN_00474290

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047429c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474280.md#insn-0047429c) · [`004742bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474280.md#insn-004742bc)
- 新版 [`004742ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474290.md#insn-004742ac) · [`004742cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474290.md#insn-004742cc)

~~~diff
- 0047429c ["INT_ADD", "register:40f0:8", ["const:47429c:8", "const:4:8"]]
- 0047429c ["CALL", null, ["callee:00c55020:8"]]
+ 004742ac ["INT_ADD", "register:40f0:8", ["const:4742ac:8", "const:4:8"]]
+ 004742ac ["CALL", null, ["callee:00c55020:8"]]
- 0047429c bytes bd821f94
+ 004742ac bytes 5d831f94
- 004742bc ["COPY", "register:0:8", ["register:4040:8"]]
- 004742bc ["INT_ADD", "register:40f0:8", ["const:4742bc:8", "const:4:8"]]
- 004742bc ["CALLIND", null, ["register:0:8"]]
+ 004742cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004742cc ["INT_ADD", "register:40f0:8", ["const:4742cc:8", "const:4:8"]]
+ 004742cc ["CALLIND", null, ["register:0:8"]]
- 004742bc bytes 00013fd6
+ 004742cc bytes 00013fd6
~~~


<a id="compare-bc17bd319803295e2a4356ea51ffc04c"></a>

### [`004742d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/004742d0.md) → [`004742e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004742e0.md) FUN_004742e0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) [`00a8f618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a8f/00a8f618.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00a8f89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8f/00a8f89c.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004742ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/004742d0.md#insn-004742ec) · [`0047430c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/004742d0.md#insn-0047430c)
- 新版 [`004742fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004742e0.md#insn-004742fc) · [`0047431c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004742e0.md#insn-0047431c)

~~~diff
- 004742ec ["INT_ADD", "register:40f0:8", ["const:4742ec:8", "const:4:8"]]
- 004742ec ["CALL", null, ["callee:00c55020:8"]]
+ 004742fc ["INT_ADD", "register:40f0:8", ["const:4742fc:8", "const:4:8"]]
+ 004742fc ["CALL", null, ["callee:00c55020:8"]]
- 004742ec bytes a9821f94
+ 004742fc bytes 49831f94
- 0047430c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047430c ["INT_ADD", "register:40f0:8", ["const:47430c:8", "const:4:8"]]
- 0047430c ["CALLIND", null, ["register:0:8"]]
+ 0047431c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047431c ["INT_ADD", "register:40f0:8", ["const:47431c:8", "const:4:8"]]
+ 0047431c ["CALLIND", null, ["register:0:8"]]
- 0047430c bytes 00013fd6
+ 0047431c bytes 00013fd6
~~~


<a id="compare-ba89fd0e00c6061c55675da6023fd5bc"></a>

### [`00474320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474320.md) → [`00474330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474330.md) FUN_00474330

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) [`00a8f618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a8f/00a8f618.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00a8f89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8f/00a8f89c.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047433c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474320.md#insn-0047433c) · [`0047435c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474320.md#insn-0047435c)
- 新版 [`0047434c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474330.md#insn-0047434c) · [`0047436c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474330.md#insn-0047436c)

~~~diff
- 0047433c ["INT_ADD", "register:40f0:8", ["const:47433c:8", "const:4:8"]]
- 0047433c ["CALL", null, ["callee:00c55020:8"]]
+ 0047434c ["INT_ADD", "register:40f0:8", ["const:47434c:8", "const:4:8"]]
+ 0047434c ["CALL", null, ["callee:00c55020:8"]]
- 0047433c bytes 95821f94
+ 0047434c bytes 35831f94
- 0047435c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047435c ["INT_ADD", "register:40f0:8", ["const:47435c:8", "const:4:8"]]
- 0047435c ["CALLIND", null, ["register:0:8"]]
+ 0047436c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047436c ["INT_ADD", "register:40f0:8", ["const:47436c:8", "const:4:8"]]
+ 0047436c ["CALLIND", null, ["register:0:8"]]
- 0047435c bytes 00013fd6
+ 0047436c bytes 00013fd6
~~~


<a id="compare-f3987dca0e342dbaeb1a033f6ff846cc"></a>

### [`00474370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474370.md) → [`00474380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474380.md) FUN_00474380

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) · 呼出先 6件 [`0047ab70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047ab70.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md)
- 新版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 6件 [`0047ab80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab80.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004743a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474370.md#insn-004743a8) · [`004743b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474370.md#insn-004743b4) · [`004743c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474370.md#insn-004743c0)
- 新版 [`004743b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474380.md#insn-004743b8) · [`004743c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474380.md#insn-004743c4) · [`004743d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474380.md#insn-004743d0)

~~~diff
- 004743a8 ["INT_ADD", "register:40f0:8", ["const:4743a8:8", "const:4:8"]]
- 004743a8 ["CALL", null, ["callee:00c59410:8"]]
+ 004743b8 ["INT_ADD", "register:40f0:8", ["const:4743b8:8", "const:4:8"]]
+ 004743b8 ["CALL", null, ["callee:00c59410:8"]]
- 004743a8 bytes 76931f94
+ 004743b8 bytes 16941f94
- 004743b4 ["INT_ADD", "register:40f0:8", ["const:4743b4:8", "const:4:8"]]
- 004743b4 ["CALL", null, ["callee:0047ab80:8"]]
+ 004743c4 ["INT_ADD", "register:40f0:8", ["const:4743c4:8", "const:4:8"]]
+ 004743c4 ["CALL", null, ["callee:0047ab80:8"]]
- 004743b4 bytes ef190094
+ 004743c4 bytes ef190094
- 004743c0 ["INT_ADD", "register:40f0:8", ["const:4743c0:8", "const:4:8"]]
- 004743c0 ["CALL", null, ["callee:00c59420:8"]]
+ 004743d0 ["INT_ADD", "register:40f0:8", ["const:4743d0:8", "const:4:8"]]
+ 004743d0 ["CALL", null, ["callee:00c59420:8"]]
- 004743c0 bytes 74931f94
+ 004743d0 bytes 14941f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08522359326081f56b6f98ebeb811b57"></a>

### [`004744a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/004744a8.md) → [`004744b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004744b8.md) FUN_004744b8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004744c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/004744a8.md#insn-004744c4) · [`004744e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/004744a8.md#insn-004744e4)
- 新版 [`004744d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004744b8.md#insn-004744d4) · [`004744f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004744b8.md#insn-004744f4)

~~~diff
- 004744c4 ["INT_ADD", "register:40f0:8", ["const:4744c4:8", "const:4:8"]]
- 004744c4 ["CALL", null, ["callee:00c55020:8"]]
+ 004744d4 ["INT_ADD", "register:40f0:8", ["const:4744d4:8", "const:4:8"]]
+ 004744d4 ["CALL", null, ["callee:00c55020:8"]]
- 004744c4 bytes 33821f94
+ 004744d4 bytes d3821f94
- 004744e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004744e4 ["INT_ADD", "register:40f0:8", ["const:4744e4:8", "const:4:8"]]
- 004744e4 ["CALLIND", null, ["register:0:8"]]
+ 004744f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004744f4 ["INT_ADD", "register:40f0:8", ["const:4744f4:8", "const:4:8"]]
+ 004744f4 ["CALLIND", null, ["register:0:8"]]
- 004744e4 bytes 00013fd6
+ 004744f4 bytes 00013fd6
~~~


<a id="compare-d19e64b82ca88f9ea8d96e66df05eb97"></a>

### [`00474e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474e58.md) → [`00474e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e68.md) FUN_00474e68

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00474e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474e8c.md) [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00474e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e9c.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00474e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474e58.md#insn-00474e6c) · [`00474e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474e58.md#insn-00474e74)
- 新版 [`00474e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e68.md#insn-00474e7c) · [`00474e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e68.md#insn-00474e84)

~~~diff
- 00474e6c ["INT_ADD", "register:40f0:8", ["const:474e6c:8", "const:4:8"]]
- 00474e6c ["CALL", null, ["callee:00c59400:8"]]
+ 00474e7c ["INT_ADD", "register:40f0:8", ["const:474e7c:8", "const:4:8"]]
+ 00474e7c ["CALL", null, ["callee:00c59400:8"]]
- 00474e6c bytes c1901f94
+ 00474e7c bytes 61911f94
- 00474e74 ["INT_ADD", "register:40f0:8", ["const:474e74:8", "const:4:8"]]
- 00474e74 ["CALL", null, ["callee:00c59190:8"]]
+ 00474e84 ["INT_ADD", "register:40f0:8", ["const:474e84:8", "const:4:8"]]
+ 00474e84 ["CALL", null, ["callee:00c59190:8"]]
- 00474e74 bytes 23901f94
+ 00474e84 bytes c3901f94
~~~


<a id="compare-1bed3089f2d9613cde3dac799a12348b"></a>

### [`00474e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474e8c.md) → [`00474e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e9c.md) FUN_00474e9c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00474e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474e58.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00474e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e68.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00474f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474e8c.md#insn-00474f08) · [`00474f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474e8c.md#insn-00474f1c) · [`00474f24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474e8c.md#insn-00474f24)
- 新版 [`00474f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e9c.md#insn-00474f18) · [`00474f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e9c.md#insn-00474f2c) · [`00474f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e9c.md#insn-00474f34)

~~~diff
- 00474f08 ["INT_ADD", "register:40f0:8", ["const:474f08:8", "const:4:8"]]
- 00474f08 ["CALL", null, ["callee:00c55020:8"]]
+ 00474f18 ["INT_ADD", "register:40f0:8", ["const:474f18:8", "const:4:8"]]
+ 00474f18 ["CALL", null, ["callee:00c55020:8"]]
- 00474f08 bytes a27f1f94
+ 00474f18 bytes 42801f94
- 00474f1c ["COPY", "register:0:8", ["register:4040:8"]]
- 00474f1c ["INT_ADD", "register:40f0:8", ["const:474f1c:8", "const:4:8"]]
- 00474f1c ["CALLIND", null, ["register:0:8"]]
+ 00474f2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00474f2c ["INT_ADD", "register:40f0:8", ["const:474f2c:8", "const:4:8"]]
+ 00474f2c ["CALLIND", null, ["register:0:8"]]
- 00474f1c bytes 00013fd6
+ 00474f2c bytes 00013fd6
- 00474f24 ["INT_ADD", "register:40f0:8", ["const:474f24:8", "const:4:8"]]
- 00474f24 ["CALL", null, ["callee:00c591b0:8"]]
+ 00474f34 ["INT_ADD", "register:40f0:8", ["const:474f34:8", "const:4:8"]]
+ 00474f34 ["CALL", null, ["callee:00c591b0:8"]]
- 00474f24 bytes ff8f1f94
+ 00474f34 bytes 9f901f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04e22b1cf350f8a566d071a5496a2c6d"></a>

### [`0047505c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/0047505c.md) → [`0047506c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/0047506c.md) FUN_0047506c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00475090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475090.md) [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004750a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004750a0.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00475070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/0047505c.md#insn-00475070) · [`00475078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/0047505c.md#insn-00475078)
- 新版 [`00475080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/0047506c.md#insn-00475080) · [`00475088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/0047506c.md#insn-00475088)

~~~diff
- 00475070 ["INT_ADD", "register:40f0:8", ["const:475070:8", "const:4:8"]]
- 00475070 ["CALL", null, ["callee:00c59400:8"]]
+ 00475080 ["INT_ADD", "register:40f0:8", ["const:475080:8", "const:4:8"]]
+ 00475080 ["CALL", null, ["callee:00c59400:8"]]
- 00475070 bytes 40901f94
+ 00475080 bytes e0901f94
- 00475078 ["INT_ADD", "register:40f0:8", ["const:475078:8", "const:4:8"]]
- 00475078 ["CALL", null, ["callee:00c59190:8"]]
+ 00475088 ["INT_ADD", "register:40f0:8", ["const:475088:8", "const:4:8"]]
+ 00475088 ["CALL", null, ["callee:00c59190:8"]]
- 00475078 bytes a28f1f94
+ 00475088 bytes 42901f94
~~~


<a id="compare-b58efc433f4a5a31e78e639959e510b5"></a>

### [`00475090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475090.md) → [`004750a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004750a0.md) FUN_004750a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047505c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/0047505c.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0047506c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/0047506c.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00475114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475090.md#insn-00475114) · [`00475128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475090.md#insn-00475128) · [`00475130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475090.md#insn-00475130)
- 新版 [`00475124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004750a0.md#insn-00475124) · [`00475138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004750a0.md#insn-00475138) · [`00475140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004750a0.md#insn-00475140)

~~~diff
- 00475114 ["INT_ADD", "register:40f0:8", ["const:475114:8", "const:4:8"]]
- 00475114 ["CALL", null, ["callee:00c55020:8"]]
+ 00475124 ["INT_ADD", "register:40f0:8", ["const:475124:8", "const:4:8"]]
+ 00475124 ["CALL", null, ["callee:00c55020:8"]]
- 00475114 bytes 1f7f1f94
+ 00475124 bytes bf7f1f94
- 00475128 ["COPY", "register:0:8", ["register:4040:8"]]
- 00475128 ["INT_ADD", "register:40f0:8", ["const:475128:8", "const:4:8"]]
- 00475128 ["CALLIND", null, ["register:0:8"]]
+ 00475138 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00475138 ["INT_ADD", "register:40f0:8", ["const:475138:8", "const:4:8"]]
+ 00475138 ["CALLIND", null, ["register:0:8"]]
- 00475128 bytes 00013fd6
+ 00475138 bytes 00013fd6
- 00475130 ["INT_ADD", "register:40f0:8", ["const:475130:8", "const:4:8"]]
- 00475130 ["CALL", null, ["callee:00c591b0:8"]]
+ 00475140 ["INT_ADD", "register:40f0:8", ["const:475140:8", "const:4:8"]]
+ 00475140 ["CALL", null, ["callee:00c591b0:8"]]
- 00475130 bytes 7c8f1f94
+ 00475140 bytes 1c901f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9d0008d78c8c0fa5d56e78f7c7bc3df"></a>

### [`00475228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475228.md) → [`00475238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md) FUN_00475238

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00473388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/00473388.md) [`00475be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475be0.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004756e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/004756e8.md) [`00475870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475870.md) [`004759fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/004759fc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`00473398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473398.md) [`00475bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475bf0.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004756f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004756f8.md) [`00475880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475880.md) [`00475a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475a0c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004752c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475228.md#insn-004752c0) · [`00475304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475228.md#insn-00475304) · [`00475314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475228.md#insn-00475314)
- 新版 [`004752d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md#insn-004752d0) · [`00475314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md#insn-00475314) · [`00475324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md#insn-00475324)

~~~diff
- 004752c0 ["INT_ADD", "register:40f0:8", ["const:4752c0:8", "const:4:8"]]
- 004752c0 ["CALL", null, ["callee:00c59270:8"]]
+ 004752d0 ["INT_ADD", "register:40f0:8", ["const:4752d0:8", "const:4:8"]]
+ 004752d0 ["CALL", null, ["callee:00c59270:8"]]
- 004752c0 bytes 488f1f94
+ 004752d0 bytes e88f1f94
- 00475304 ["INT_ADD", "register:40f0:8", ["const:475304:8", "const:4:8"]]
- 00475304 ["CALL", null, ["callee:00c591c0:8"]]
+ 00475314 ["INT_ADD", "register:40f0:8", ["const:475314:8", "const:4:8"]]
+ 00475314 ["CALL", null, ["callee:00c591c0:8"]]
- 00475304 bytes 0b8f1f94
+ 00475314 bytes ab8f1f94
- 00475314 ["INT_ADD", "register:40f0:8", ["const:475314:8", "const:4:8"]]
- 00475314 ["CALL", null, ["callee:004756f8:8"]]
+ 00475324 ["INT_ADD", "register:40f0:8", ["const:475324:8", "const:4:8"]]
+ 00475324 ["CALL", null, ["callee:004756f8:8"]]
- 00475314 bytes f5000094
+ 00475324 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-398804a022d6e977d7c5b0ed391658f0"></a>

### [`004756e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/004756e8.md) → [`004756f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004756f8.md) FUN_004756f8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00475228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475228.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00475238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00475750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/004756e8.md#insn-00475750) · [`00475788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/004756e8.md#insn-00475788) · [`00475838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/004756e8.md#insn-00475838)
- 新版 [`00475760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004756f8.md#insn-00475760) · [`00475798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004756f8.md#insn-00475798) · [`00475848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004756f8.md#insn-00475848)

~~~diff
- 00475750 ["INT_ADD", "register:40f0:8", ["const:475750:8", "const:4:8"]]
- 00475750 ["CALL", null, ["callee:00c59270:8"]]
+ 00475760 ["INT_ADD", "register:40f0:8", ["const:475760:8", "const:4:8"]]
+ 00475760 ["CALL", null, ["callee:00c59270:8"]]
- 00475750 bytes 248e1f94
+ 00475760 bytes c48e1f94
- 00475788 ["INT_ADD", "register:40f0:8", ["const:475788:8", "const:4:8"]]
- 00475788 ["CALL", null, ["callee:00c591c0:8"]]
+ 00475798 ["INT_ADD", "register:40f0:8", ["const:475798:8", "const:4:8"]]
+ 00475798 ["CALL", null, ["callee:00c591c0:8"]]
- 00475788 bytes ea8d1f94
+ 00475798 bytes 8a8e1f94
- 00475838 ["INT_ADD", "register:40f0:8", ["const:475838:8", "const:4:8"]]
- 00475838 ["CALL", null, ["callee:00c591e0:8"]]
+ 00475848 ["INT_ADD", "register:40f0:8", ["const:475848:8", "const:4:8"]]
+ 00475848 ["CALL", null, ["callee:00c591e0:8"]]
- 00475838 bytes c68d1f94
+ 00475848 bytes 668e1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a9b7ce85f5248866b3b48045fbaefea"></a>

### [`00475870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475870.md) → [`00475880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475880.md) FUN_00475880

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00475228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475228.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00475238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004758e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475870.md#insn-004758e0) · [`00475918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475870.md#insn-00475918) · [`004759c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475870.md#insn-004759c8)
- 新版 [`004758f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475880.md#insn-004758f0) · [`00475928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475880.md#insn-00475928) · [`004759d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475880.md#insn-004759d8)

~~~diff
- 004758e0 ["INT_ADD", "register:40f0:8", ["const:4758e0:8", "const:4:8"]]
- 004758e0 ["CALL", null, ["callee:00c59270:8"]]
+ 004758f0 ["INT_ADD", "register:40f0:8", ["const:4758f0:8", "const:4:8"]]
+ 004758f0 ["CALL", null, ["callee:00c59270:8"]]
- 004758e0 bytes c08d1f94
+ 004758f0 bytes 608e1f94
- 00475918 ["INT_ADD", "register:40f0:8", ["const:475918:8", "const:4:8"]]
- 00475918 ["CALL", null, ["callee:00c591c0:8"]]
+ 00475928 ["INT_ADD", "register:40f0:8", ["const:475928:8", "const:4:8"]]
+ 00475928 ["CALL", null, ["callee:00c591c0:8"]]
- 00475918 bytes 868d1f94
+ 00475928 bytes 268e1f94
- 004759c8 ["INT_ADD", "register:40f0:8", ["const:4759c8:8", "const:4:8"]]
- 004759c8 ["CALL", null, ["callee:00c591e0:8"]]
+ 004759d8 ["INT_ADD", "register:40f0:8", ["const:4759d8:8", "const:4:8"]]
+ 004759d8 ["CALL", null, ["callee:00c591e0:8"]]
- 004759c8 bytes 628d1f94
+ 004759d8 bytes 028e1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6bb0e1e705a2463d681318c6fe5d3c1e"></a>

### [`004759fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/004759fc.md) → [`00475a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475a0c.md) FUN_00475a0c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00475228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475228.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00475238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00475a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/004759fc.md#insn-00475a6c) · [`00475aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/004759fc.md#insn-00475aa4) · [`00475b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/004759fc.md#insn-00475b54)
- 新版 [`00475a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475a0c.md#insn-00475a7c) · [`00475ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475a0c.md#insn-00475ab4) · [`00475b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475a0c.md#insn-00475b64)

~~~diff
- 00475a6c ["INT_ADD", "register:40f0:8", ["const:475a6c:8", "const:4:8"]]
- 00475a6c ["CALL", null, ["callee:00c59270:8"]]
+ 00475a7c ["INT_ADD", "register:40f0:8", ["const:475a7c:8", "const:4:8"]]
+ 00475a7c ["CALL", null, ["callee:00c59270:8"]]
- 00475a6c bytes 5d8d1f94
+ 00475a7c bytes fd8d1f94
- 00475aa4 ["INT_ADD", "register:40f0:8", ["const:475aa4:8", "const:4:8"]]
- 00475aa4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00475ab4 ["INT_ADD", "register:40f0:8", ["const:475ab4:8", "const:4:8"]]
+ 00475ab4 ["CALL", null, ["callee:00c591c0:8"]]
- 00475aa4 bytes 238d1f94
+ 00475ab4 bytes c38d1f94
- 00475b54 ["INT_ADD", "register:40f0:8", ["const:475b54:8", "const:4:8"]]
- 00475b54 ["CALL", null, ["callee:00c591e0:8"]]
+ 00475b64 ["INT_ADD", "register:40f0:8", ["const:475b64:8", "const:4:8"]]
+ 00475b64 ["CALL", null, ["callee:00c591e0:8"]]
- 00475b54 bytes ff8c1f94
+ 00475b64 bytes 9f8d1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84ff3904181d15ab1baf818d6aa99c5b"></a>

### [`00475be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475be0.md) → [`00475bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475bf0.md) FUN_00475bf0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00475228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475228.md) [`00475e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475e88.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00475238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md) [`00475e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475e98.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00475c20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475be0.md#insn-00475c20) · [`00475c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475be0.md#insn-00475c40) · [`00475c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475be0.md#insn-00475c54)
- 新版 [`00475c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475bf0.md#insn-00475c30) · [`00475c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475bf0.md#insn-00475c50) · [`00475c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475bf0.md#insn-00475c64)

~~~diff
- 00475c20 ["COPY", "register:0:8", ["register:4040:8"]]
- 00475c20 ["INT_ADD", "register:40f0:8", ["const:475c20:8", "const:4:8"]]
- 00475c20 ["CALLIND", null, ["register:0:8"]]
+ 00475c30 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00475c30 ["INT_ADD", "register:40f0:8", ["const:475c30:8", "const:4:8"]]
+ 00475c30 ["CALLIND", null, ["register:0:8"]]
- 00475c20 bytes 00013fd6
+ 00475c30 bytes 00013fd6
- 00475c40 ["COPY", "register:0:8", ["register:4048:8"]]
- 00475c40 ["INT_ADD", "register:40f0:8", ["const:475c40:8", "const:4:8"]]
- 00475c40 ["CALLIND", null, ["register:0:8"]]
+ 00475c50 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00475c50 ["INT_ADD", "register:40f0:8", ["const:475c50:8", "const:4:8"]]
+ 00475c50 ["CALLIND", null, ["register:0:8"]]
- 00475c40 bytes 20013fd6
+ 00475c50 bytes 20013fd6
- 00475c54 ["COPY", "register:0:8", ["register:4048:8"]]
- 00475c54 ["INT_ADD", "register:40f0:8", ["const:475c54:8", "const:4:8"]]
- 00475c54 ["CALLIND", null, ["register:0:8"]]
+ 00475c64 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00475c64 ["INT_ADD", "register:40f0:8", ["const:475c64:8", "const:4:8"]]
+ 00475c64 ["CALLIND", null, ["register:0:8"]]
- 00475c54 bytes 20013fd6
+ 00475c64 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d1232e3bbfc82a20896dd48bb5e3130"></a>

### [`00475e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475e88.md) → [`00475e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475e98.md) FUN_00475e98

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00475be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475be0.md) · 呼出先 8件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00475bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475bf0.md) · 呼出先 8件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00475ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475e88.md#insn-00475ed4) · [`00475ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475e88.md#insn-00475ee0) · [`00475ef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00475/00475e88.md#insn-00475ef4)
- 新版 [`00475ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475e98.md#insn-00475ee4) · [`00475ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475e98.md#insn-00475ef0) · [`00475f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475e98.md#insn-00475f04)

~~~diff
- 00475ed4 ["INT_ADD", "register:40f0:8", ["const:475ed4:8", "const:4:8"]]
- 00475ed4 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00475ee4 ["INT_ADD", "register:40f0:8", ["const:475ee4:8", "const:4:8"]]
+ 00475ee4 ["CALL", null, ["callee:00c54ff0:8"]]
- 00475ed4 bytes a37b1f94
+ 00475ee4 bytes 437c1f94
- 00475ee0 ["INT_ADD", "register:40f0:8", ["const:475ee0:8", "const:4:8"]]
- 00475ee0 ["CALL", null, ["callee:00c55020:8"]]
+ 00475ef0 ["INT_ADD", "register:40f0:8", ["const:475ef0:8", "const:4:8"]]
+ 00475ef0 ["CALL", null, ["callee:00c55020:8"]]
- 00475ee0 bytes ac7b1f94
+ 00475ef0 bytes 4c7c1f94
- 00475ef4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00475ef4 ["INT_ADD", "register:40f0:8", ["const:475ef4:8", "const:4:8"]]
- 00475ef4 ["CALLIND", null, ["register:0:8"]]
+ 00475f04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00475f04 ["INT_ADD", "register:40f0:8", ["const:475f04:8", "const:4:8"]]
+ 00475f04 ["CALLIND", null, ["register:0:8"]]
- 00475ef4 bytes 00013fd6
+ 00475f04 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd93f535c5556aa55cf1369a7b3afc8d"></a>

### [`004764b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/004764b4.md) → [`004764c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004764c4.md) FUN_004764c4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004764dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/004764b4.md#insn-004764dc) · [`004764e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/004764b4.md#insn-004764e4)
- 新版 [`004764ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004764c4.md#insn-004764ec) · [`004764f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004764c4.md#insn-004764f4)

~~~diff
- 004764dc ["INT_ADD", "register:40f0:8", ["const:4764dc:8", "const:4:8"]]
- 004764dc ["CALL", null, ["callee:00c59480:8"]]
+ 004764ec ["INT_ADD", "register:40f0:8", ["const:4764ec:8", "const:4:8"]]
+ 004764ec ["CALL", null, ["callee:00c59480:8"]]
- 004764dc bytes 458b1f94
+ 004764ec bytes e58b1f94
- 004764e4 ["INT_ADD", "register:40f0:8", ["const:4764e4:8", "const:4:8"]]
- 004764e4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004764f4 ["INT_ADD", "register:40f0:8", ["const:4764f4:8", "const:4:8"]]
+ 004764f4 ["CALL", null, ["callee:00c591e0:8"]]
- 004764e4 bytes 9b8a1f94
+ 004764f4 bytes 3b8b1f94
~~~


<a id="compare-e9e6c1ab0ee7a74ef0625b9e5908c4ca"></a>

### [`00476898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/00476898.md) → [`004768a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004768a8.md) FUN_004768a8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004768b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/00476898.md#insn-004768b4) · [`004768d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/00476898.md#insn-004768d4)
- 新版 [`004768c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004768a8.md#insn-004768c4) · [`004768e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004768a8.md#insn-004768e4)

~~~diff
- 004768b4 ["INT_ADD", "register:40f0:8", ["const:4768b4:8", "const:4:8"]]
- 004768b4 ["CALL", null, ["callee:00c55020:8"]]
+ 004768c4 ["INT_ADD", "register:40f0:8", ["const:4768c4:8", "const:4:8"]]
+ 004768c4 ["CALL", null, ["callee:00c55020:8"]]
- 004768b4 bytes 37791f94
+ 004768c4 bytes d7791f94
- 004768d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004768d4 ["INT_ADD", "register:40f0:8", ["const:4768d4:8", "const:4:8"]]
- 004768d4 ["CALLIND", null, ["register:0:8"]]
+ 004768e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004768e4 ["INT_ADD", "register:40f0:8", ["const:4768e4:8", "const:4:8"]]
+ 004768e4 ["CALLIND", null, ["register:0:8"]]
- 004768d4 bytes 00013fd6
+ 004768e4 bytes 00013fd6
~~~


<a id="compare-c6f106c2047317414c59c8ff5f7ab15d"></a>

### [`004768e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/004768e8.md) → [`004768f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004768f8.md) FUN_004768f8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00476100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/00476100.md) · 呼出先 5件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md)
- 新版 呼出元 1件 [`00476110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476110.md) · 呼出先 5件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047693c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/004768e8.md#insn-0047693c) · [`00476958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/004768e8.md#insn-00476958) · [`0047696c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/004768e8.md#insn-0047696c)
- 新版 [`0047694c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004768f8.md#insn-0047694c) · [`00476968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004768f8.md#insn-00476968) · [`0047697c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004768f8.md#insn-0047697c)

~~~diff
- 0047693c ["INT_ADD", "register:40f0:8", ["const:47693c:8", "const:4:8"]]
- 0047693c ["CALL", null, ["callee:00c54ff0:8"]]
+ 0047694c ["INT_ADD", "register:40f0:8", ["const:47694c:8", "const:4:8"]]
+ 0047694c ["CALL", null, ["callee:00c54ff0:8"]]
- 0047693c bytes 09791f94
+ 0047694c bytes a9791f94
- 00476958 ["INT_ADD", "register:40f0:8", ["const:476958:8", "const:4:8"]]
- 00476958 ["CALL", null, ["callee:00c55020:8"]]
+ 00476968 ["INT_ADD", "register:40f0:8", ["const:476968:8", "const:4:8"]]
+ 00476968 ["CALL", null, ["callee:00c55020:8"]]
- 00476958 bytes 0e791f94
+ 00476968 bytes ae791f94
- 0047696c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047696c ["INT_ADD", "register:40f0:8", ["const:47696c:8", "const:4:8"]]
- 0047696c ["CALLIND", null, ["register:0:8"]]
+ 0047697c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047697c ["INT_ADD", "register:40f0:8", ["const:47697c:8", "const:4:8"]]
+ 0047697c ["CALLIND", null, ["register:0:8"]]
- 0047696c bytes 00013fd6
+ 0047697c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1360fa1d20836e7adfb4ef257cc2882b"></a>

### [`004784a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/004784a8.md) → [`004784b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004784b8.md) FUN_004784b8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00476a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/00476a28.md) [`00477d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00477/00477d2c.md) · 呼出先 8件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md)
- 新版 呼出元 2件 [`00476a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476a38.md) [`00477d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00477/00477d3c.md) · 呼出先 8件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004784e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/004784a8.md#insn-004784e4) · [`004784f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/004784a8.md#insn-004784f0) · [`00478504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/004784a8.md#insn-00478504)
- 新版 [`004784f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004784b8.md#insn-004784f4) · [`00478500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004784b8.md#insn-00478500) · [`00478514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004784b8.md#insn-00478514)

~~~diff
- 004784e4 ["INT_ADD", "register:40f0:8", ["const:4784e4:8", "const:4:8"]]
- 004784e4 ["CALL", null, ["callee:00c59410:8"]]
+ 004784f4 ["INT_ADD", "register:40f0:8", ["const:4784f4:8", "const:4:8"]]
+ 004784f4 ["CALL", null, ["callee:00c59410:8"]]
- 004784e4 bytes 27831f94
+ 004784f4 bytes c7831f94
- 004784f0 ["INT_ADD", "register:40f0:8", ["const:4784f0:8", "const:4:8"]]
- 004784f0 ["CALL", null, ["callee:00c597d0:8"]]
+ 00478500 ["INT_ADD", "register:40f0:8", ["const:478500:8", "const:4:8"]]
+ 00478500 ["CALL", null, ["callee:00c597d0:8"]]
- 004784f0 bytes 14841f94
+ 00478500 bytes b4841f94
- 00478504 ["INT_ADD", "register:40f0:8", ["const:478504:8", "const:4:8"]]
- 00478504 ["CALL", null, ["callee:00c59620:8"]]
+ 00478514 ["INT_ADD", "register:40f0:8", ["const:478514:8", "const:4:8"]]
+ 00478514 ["CALL", null, ["callee:00c59620:8"]]
- 00478504 bytes a3831f94
+ 00478514 bytes 43841f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1c63049050019a779262e9c7205e9d5"></a>

### [`004785d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/004785d4.md) → [`004785e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004785e4.md) FUN_004785e4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004785f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/004785d4.md#insn-004785f0) · [`00478610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/004785d4.md#insn-00478610)
- 新版 [`00478600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004785e4.md#insn-00478600) · [`00478620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004785e4.md#insn-00478620)

~~~diff
- 004785f0 ["INT_ADD", "register:40f0:8", ["const:4785f0:8", "const:4:8"]]
- 004785f0 ["CALL", null, ["callee:00c55020:8"]]
+ 00478600 ["INT_ADD", "register:40f0:8", ["const:478600:8", "const:4:8"]]
+ 00478600 ["CALL", null, ["callee:00c55020:8"]]
- 004785f0 bytes e8711f94
+ 00478600 bytes 88721f94
- 00478610 ["COPY", "register:0:8", ["register:4040:8"]]
- 00478610 ["INT_ADD", "register:40f0:8", ["const:478610:8", "const:4:8"]]
- 00478610 ["CALLIND", null, ["register:0:8"]]
+ 00478620 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00478620 ["INT_ADD", "register:40f0:8", ["const:478620:8", "const:4:8"]]
+ 00478620 ["CALLIND", null, ["register:0:8"]]
- 00478610 bytes 00013fd6
+ 00478620 bytes 00013fd6
~~~


<a id="compare-33bd4f6777bf67f6f626fc7e34a8c64e"></a>

### [`00478624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/00478624.md) → [`00478634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478634.md) FUN_00478634

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00478640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/00478624.md#insn-00478640) · [`00478660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/00478624.md#insn-00478660)
- 新版 [`00478650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478634.md#insn-00478650) · [`00478670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478634.md#insn-00478670)

~~~diff
- 00478640 ["INT_ADD", "register:40f0:8", ["const:478640:8", "const:4:8"]]
- 00478640 ["CALL", null, ["callee:00c55020:8"]]
+ 00478650 ["INT_ADD", "register:40f0:8", ["const:478650:8", "const:4:8"]]
+ 00478650 ["CALL", null, ["callee:00c55020:8"]]
- 00478640 bytes d4711f94
+ 00478650 bytes 74721f94
- 00478660 ["COPY", "register:0:8", ["register:4040:8"]]
- 00478660 ["INT_ADD", "register:40f0:8", ["const:478660:8", "const:4:8"]]
- 00478660 ["CALLIND", null, ["register:0:8"]]
+ 00478670 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00478670 ["INT_ADD", "register:40f0:8", ["const:478670:8", "const:4:8"]]
+ 00478670 ["CALLIND", null, ["register:0:8"]]
- 00478660 bytes 00013fd6
+ 00478670 bytes 00013fd6
~~~


<a id="compare-0f3199ba1e7e3176ce42759719067b37"></a>

### [`00478f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/00478f74.md) → [`00478f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f84.md) FUN_00478f84

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00476eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/00476eb0.md) [`00478ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/00478ef0.md) [`00478f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/00478f74.md) [`0048d218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d218.md) · 呼出先 2件 [`00478f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/00478f74.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`00476ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476ec0.md) [`00478f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f00.md) [`00478f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f84.md) [`0048d228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d228.md) · 呼出先 2件 [`00478f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f84.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00478f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/00478f74.md#insn-00478f94) · [`00478fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/00478f74.md#insn-00478fa0)
- 新版 [`00478fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f84.md#insn-00478fa4) · [`00478fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f84.md#insn-00478fb0)

~~~diff
- 00478f94 ["INT_ADD", "register:40f0:8", ["const:478f94:8", "const:4:8"]]
- 00478f94 ["CALL", null, ["local:b0:8"]]
+ 00478fa4 ["INT_ADD", "register:40f0:8", ["const:478fa4:8", "const:4:8"]]
+ 00478fa4 ["CALL", null, ["local:b0:8"]]
- 00478f94 bytes f8ffff97
+ 00478fa4 bytes f8ffff97
- 00478fa0 ["INT_ADD", "register:40f0:8", ["const:478fa0:8", "const:4:8"]]
- 00478fa0 ["CALL", null, ["local:b0:8"]]
+ 00478fb0 ["INT_ADD", "register:40f0:8", ["const:478fb0:8", "const:4:8"]]
+ 00478fb0 ["CALL", null, ["local:b0:8"]]
- 00478fa0 bytes f5ffff97
+ 00478fb0 bytes f5ffff97
~~~


<a id="compare-46a7902022954f32f0ec4e298d573601"></a>

### [`00479024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479024.md) → [`00479034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md) FUN_00479034

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00476100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/00476100.md) [`00476a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/00476a28.md) [`00477d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00477/00477d2c.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004794e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/004794e4.md) [`0047966c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/0047966c.md) [`004797f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/004797f8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`00476110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476110.md) [`00476a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476a38.md) [`00477d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00477/00477d3c.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004794f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/004794f4.md) [`0047967c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/0047967c.md) [`00479808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479808.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004790bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479024.md#insn-004790bc) · [`00479100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479024.md#insn-00479100) · [`00479110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479024.md#insn-00479110)
- 新版 [`004790cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md#insn-004790cc) · [`00479110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md#insn-00479110) · [`00479120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md#insn-00479120)

~~~diff
- 004790bc ["INT_ADD", "register:40f0:8", ["const:4790bc:8", "const:4:8"]]
- 004790bc ["CALL", null, ["callee:00c59270:8"]]
+ 004790cc ["INT_ADD", "register:40f0:8", ["const:4790cc:8", "const:4:8"]]
+ 004790cc ["CALL", null, ["callee:00c59270:8"]]
- 004790bc bytes c97f1f94
+ 004790cc bytes 69801f94
- 00479100 ["INT_ADD", "register:40f0:8", ["const:479100:8", "const:4:8"]]
- 00479100 ["CALL", null, ["callee:00c591c0:8"]]
+ 00479110 ["INT_ADD", "register:40f0:8", ["const:479110:8", "const:4:8"]]
+ 00479110 ["CALL", null, ["callee:00c591c0:8"]]
- 00479100 bytes 8c7f1f94
+ 00479110 bytes 2c801f94
- 00479110 ["INT_ADD", "register:40f0:8", ["const:479110:8", "const:4:8"]]
- 00479110 ["CALL", null, ["callee:004794f4:8"]]
+ 00479120 ["INT_ADD", "register:40f0:8", ["const:479120:8", "const:4:8"]]
+ 00479120 ["CALL", null, ["callee:004794f4:8"]]
- 00479110 bytes f5000094
+ 00479120 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3500ae334b7d7ac9bc8dce562493b73e"></a>

### [`004794e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/004794e4.md) → [`004794f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/004794f4.md) FUN_004794f4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00479024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479024.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00479034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047954c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/004794e4.md#insn-0047954c) · [`00479584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/004794e4.md#insn-00479584) · [`00479634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/004794e4.md#insn-00479634)
- 新版 [`0047955c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/004794f4.md#insn-0047955c) · [`00479594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/004794f4.md#insn-00479594) · [`00479644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/004794f4.md#insn-00479644)

~~~diff
- 0047954c ["INT_ADD", "register:40f0:8", ["const:47954c:8", "const:4:8"]]
- 0047954c ["CALL", null, ["callee:00c59270:8"]]
+ 0047955c ["INT_ADD", "register:40f0:8", ["const:47955c:8", "const:4:8"]]
+ 0047955c ["CALL", null, ["callee:00c59270:8"]]
- 0047954c bytes a57e1f94
+ 0047955c bytes 457f1f94
- 00479584 ["INT_ADD", "register:40f0:8", ["const:479584:8", "const:4:8"]]
- 00479584 ["CALL", null, ["callee:00c591c0:8"]]
+ 00479594 ["INT_ADD", "register:40f0:8", ["const:479594:8", "const:4:8"]]
+ 00479594 ["CALL", null, ["callee:00c591c0:8"]]
- 00479584 bytes 6b7e1f94
+ 00479594 bytes 0b7f1f94
- 00479634 ["INT_ADD", "register:40f0:8", ["const:479634:8", "const:4:8"]]
- 00479634 ["CALL", null, ["callee:00c591e0:8"]]
+ 00479644 ["INT_ADD", "register:40f0:8", ["const:479644:8", "const:4:8"]]
+ 00479644 ["CALL", null, ["callee:00c591e0:8"]]
- 00479634 bytes 477e1f94
+ 00479644 bytes e77e1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da3ae08cf61889cc67aa76650110c15c"></a>

### [`0047966c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/0047966c.md) → [`0047967c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/0047967c.md) FUN_0047967c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00479024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479024.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00479034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004796dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/0047966c.md#insn-004796dc) · [`00479714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/0047966c.md#insn-00479714) · [`004797c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/0047966c.md#insn-004797c4)
- 新版 [`004796ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/0047967c.md#insn-004796ec) · [`00479724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/0047967c.md#insn-00479724) · [`004797d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/0047967c.md#insn-004797d4)

~~~diff
- 004796dc ["INT_ADD", "register:40f0:8", ["const:4796dc:8", "const:4:8"]]
- 004796dc ["CALL", null, ["callee:00c59270:8"]]
+ 004796ec ["INT_ADD", "register:40f0:8", ["const:4796ec:8", "const:4:8"]]
+ 004796ec ["CALL", null, ["callee:00c59270:8"]]
- 004796dc bytes 417e1f94
+ 004796ec bytes e17e1f94
- 00479714 ["INT_ADD", "register:40f0:8", ["const:479714:8", "const:4:8"]]
- 00479714 ["CALL", null, ["callee:00c591c0:8"]]
+ 00479724 ["INT_ADD", "register:40f0:8", ["const:479724:8", "const:4:8"]]
+ 00479724 ["CALL", null, ["callee:00c591c0:8"]]
- 00479714 bytes 077e1f94
+ 00479724 bytes a77e1f94
- 004797c4 ["INT_ADD", "register:40f0:8", ["const:4797c4:8", "const:4:8"]]
- 004797c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004797d4 ["INT_ADD", "register:40f0:8", ["const:4797d4:8", "const:4:8"]]
+ 004797d4 ["CALL", null, ["callee:00c591e0:8"]]
- 004797c4 bytes e37d1f94
+ 004797d4 bytes 837e1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e44fbbded44d54d2088f8ffc3afe46b7"></a>

### [`004797f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/004797f8.md) → [`00479808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479808.md) FUN_00479808

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00479024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479024.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00479034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00479868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/004797f8.md#insn-00479868) · [`004798a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/004797f8.md#insn-004798a0) · [`00479950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/004797f8.md#insn-00479950)
- 新版 [`00479878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479808.md#insn-00479878) · [`004798b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479808.md#insn-004798b0) · [`00479960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479808.md#insn-00479960)

~~~diff
- 00479868 ["INT_ADD", "register:40f0:8", ["const:479868:8", "const:4:8"]]
- 00479868 ["CALL", null, ["callee:00c59270:8"]]
+ 00479878 ["INT_ADD", "register:40f0:8", ["const:479878:8", "const:4:8"]]
+ 00479878 ["CALL", null, ["callee:00c59270:8"]]
- 00479868 bytes de7d1f94
+ 00479878 bytes 7e7e1f94
- 004798a0 ["INT_ADD", "register:40f0:8", ["const:4798a0:8", "const:4:8"]]
- 004798a0 ["CALL", null, ["callee:00c591c0:8"]]
+ 004798b0 ["INT_ADD", "register:40f0:8", ["const:4798b0:8", "const:4:8"]]
+ 004798b0 ["CALL", null, ["callee:00c591c0:8"]]
- 004798a0 bytes a47d1f94
+ 004798b0 bytes 447e1f94
- 00479950 ["INT_ADD", "register:40f0:8", ["const:479950:8", "const:4:8"]]
- 00479950 ["CALL", null, ["callee:00c591e0:8"]]
+ 00479960 ["INT_ADD", "register:40f0:8", ["const:479960:8", "const:4:8"]]
+ 00479960 ["CALL", null, ["callee:00c591e0:8"]]
- 00479950 bytes 807d1f94
+ 00479960 bytes 207e1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-596dc1256dafa437e9bc448b910ae910"></a>

### [`00479984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479984.md) → [`00479994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479994.md) FUN_00479994

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) [`00540abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540abc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004799ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479984.md#insn-004799ec)
- 新版 [`004799fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479994.md#insn-004799fc)

~~~diff
- 004799ec ["INT_ADD", "register:40f0:8", ["const:4799ec:8", "const:4:8"]]
- 004799ec ["CALL", null, ["callee:00c591e0:8"]]
+ 004799fc ["INT_ADD", "register:40f0:8", ["const:4799fc:8", "const:4:8"]]
+ 004799fc ["CALL", null, ["callee:00c591e0:8"]]
- 004799ec bytes 597d1f94
+ 004799fc bytes f97d1f94
~~~


<a id="compare-9b42f326a49f0801a0679f84b78f29b1"></a>

### [`00479a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479a10.md) → [`00479a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479a20.md) FUN_00479a20

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053f378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053f/0053f378.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0053f388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f388.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00479a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479a10.md#insn-00479a5c)
- 新版 [`00479a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479a20.md#insn-00479a6c)

~~~diff
- 00479a5c ["INT_ADD", "register:40f0:8", ["const:479a5c:8", "const:4:8"]]
- 00479a5c ["CALL", null, ["callee:00c591e0:8"]]
+ 00479a6c ["INT_ADD", "register:40f0:8", ["const:479a6c:8", "const:4:8"]]
+ 00479a6c ["CALL", null, ["callee:00c591e0:8"]]
- 00479a5c bytes 3d7d1f94
+ 00479a6c bytes dd7d1f94
~~~


<a id="compare-570ccc90d952b051cabb6e20000d96ec"></a>

### [`00479de4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479de4.md) → [`00479df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479df4.md) FUN_00479df4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00479e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479de4.md#insn-00479e00) · [`00479e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479de4.md#insn-00479e14) · [`00479e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479de4.md#insn-00479e34)
- 新版 [`00479e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479df4.md#insn-00479e10) · [`00479e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479df4.md#insn-00479e24) · [`00479e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479df4.md#insn-00479e44)

~~~diff
- 00479e00 ["INT_ADD", "register:40f0:8", ["const:479e00:8", "const:4:8"]]
- 00479e00 ["CALL", null, ["callee:00c591e0:8"]]
+ 00479e10 ["INT_ADD", "register:40f0:8", ["const:479e10:8", "const:4:8"]]
+ 00479e10 ["CALL", null, ["callee:00c591e0:8"]]
- 00479e00 bytes 547c1f94
+ 00479e10 bytes f47c1f94
- 00479e14 ["INT_ADD", "register:40f0:8", ["const:479e14:8", "const:4:8"]]
- 00479e14 ["CALL", null, ["callee:00c55020:8"]]
+ 00479e24 ["INT_ADD", "register:40f0:8", ["const:479e24:8", "const:4:8"]]
+ 00479e24 ["CALL", null, ["callee:00c55020:8"]]
- 00479e14 bytes df6b1f94
+ 00479e24 bytes 7f6c1f94
- 00479e34 ["COPY", "register:0:8", ["register:4040:8"]]
- 00479e34 ["INT_ADD", "register:40f0:8", ["const:479e34:8", "const:4:8"]]
- 00479e34 ["CALLIND", null, ["register:0:8"]]
+ 00479e44 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00479e44 ["INT_ADD", "register:40f0:8", ["const:479e44:8", "const:4:8"]]
+ 00479e44 ["CALLIND", null, ["register:0:8"]]
- 00479e34 bytes 00013fd6
+ 00479e44 bytes 00013fd6
~~~


<a id="compare-23d7ce6ab99859ef196e2909fa31f9c1"></a>

### [`00479e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479e48.md) → [`00479e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479e58.md) FUN_00479e58

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00473adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/00473adc.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00473aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473aec.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00479e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479e48.md#insn-00479e64) · [`00479e78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479e48.md#insn-00479e78) · [`00479e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00479/00479e48.md#insn-00479e8c)
- 新版 [`00479e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479e58.md#insn-00479e74) · [`00479e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479e58.md#insn-00479e88) · [`00479e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479e58.md#insn-00479e9c)

~~~diff
- 00479e64 ["INT_ADD", "register:40f0:8", ["const:479e64:8", "const:4:8"]]
- 00479e64 ["CALL", null, ["callee:00c591e0:8"]]
+ 00479e74 ["INT_ADD", "register:40f0:8", ["const:479e74:8", "const:4:8"]]
+ 00479e74 ["CALL", null, ["callee:00c591e0:8"]]
- 00479e64 bytes 3b7c1f94
+ 00479e74 bytes db7c1f94
- 00479e78 ["INT_ADD", "register:40f0:8", ["const:479e78:8", "const:4:8"]]
- 00479e78 ["CALL", null, ["callee:00c55020:8"]]
+ 00479e88 ["INT_ADD", "register:40f0:8", ["const:479e88:8", "const:4:8"]]
+ 00479e88 ["CALL", null, ["callee:00c55020:8"]]
- 00479e78 bytes c66b1f94
+ 00479e88 bytes 666c1f94
- 00479e8c ["COPY", "register:0:8", ["register:4040:8"]]
- 00479e8c ["INT_ADD", "register:40f0:8", ["const:479e8c:8", "const:4:8"]]
- 00479e8c ["CALLIND", null, ["register:0:8"]]
+ 00479e9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00479e9c ["INT_ADD", "register:40f0:8", ["const:479e9c:8", "const:4:8"]]
+ 00479e9c ["CALLIND", null, ["register:0:8"]]
- 00479e8c bytes 00013fd6
+ 00479e9c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e081dd93481ad0073aa05a7c35c531a"></a>

### [`0047a078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a078.md) → [`0047a088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a088.md) FUN_0047a088

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047a094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a078.md#insn-0047a094) · [`0047a0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a078.md#insn-0047a0b4)
- 新版 [`0047a0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a088.md#insn-0047a0a4) · [`0047a0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a088.md#insn-0047a0c4)

~~~diff
- 0047a094 ["INT_ADD", "register:40f0:8", ["const:47a094:8", "const:4:8"]]
- 0047a094 ["CALL", null, ["callee:00c55020:8"]]
+ 0047a0a4 ["INT_ADD", "register:40f0:8", ["const:47a0a4:8", "const:4:8"]]
+ 0047a0a4 ["CALL", null, ["callee:00c55020:8"]]
- 0047a094 bytes 3f6b1f94
+ 0047a0a4 bytes df6b1f94
- 0047a0b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047a0b4 ["INT_ADD", "register:40f0:8", ["const:47a0b4:8", "const:4:8"]]
- 0047a0b4 ["CALLIND", null, ["register:0:8"]]
+ 0047a0c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047a0c4 ["INT_ADD", "register:40f0:8", ["const:47a0c4:8", "const:4:8"]]
+ 0047a0c4 ["CALLIND", null, ["register:0:8"]]
- 0047a0b4 bytes 00013fd6
+ 0047a0c4 bytes 00013fd6
~~~


<a id="compare-ae1d728a9ad31d68121cdb8dbcce896e"></a>

### [`0047a2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a2ac.md) → [`0047a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a2bc.md) FUN_0047a2bc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00473adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/00473adc.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00473aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473aec.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047a2c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a2ac.md#insn-0047a2c8) · [`0047a2e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a2ac.md#insn-0047a2e8)
- 新版 [`0047a2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a2bc.md#insn-0047a2d8) · [`0047a2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a2bc.md#insn-0047a2f8)

~~~diff
- 0047a2c8 ["INT_ADD", "register:40f0:8", ["const:47a2c8:8", "const:4:8"]]
- 0047a2c8 ["CALL", null, ["callee:00c55020:8"]]
+ 0047a2d8 ["INT_ADD", "register:40f0:8", ["const:47a2d8:8", "const:4:8"]]
+ 0047a2d8 ["CALL", null, ["callee:00c55020:8"]]
- 0047a2c8 bytes b26a1f94
+ 0047a2d8 bytes 526b1f94
- 0047a2e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047a2e8 ["INT_ADD", "register:40f0:8", ["const:47a2e8:8", "const:4:8"]]
- 0047a2e8 ["CALLIND", null, ["register:0:8"]]
+ 0047a2f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047a2f8 ["INT_ADD", "register:40f0:8", ["const:47a2f8:8", "const:4:8"]]
+ 0047a2f8 ["CALLIND", null, ["register:0:8"]]
- 0047a2e8 bytes 00013fd6
+ 0047a2f8 bytes 00013fd6
~~~


<a id="compare-080ae4c8d81dc6d444887b6b2c2395ca"></a>

### [`0047a2fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a2fc.md) → [`0047a30c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a30c.md) FUN_0047a30c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00473adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/00473adc.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00473aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473aec.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047a31c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a2fc.md#insn-0047a31c) · [`0047a330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a2fc.md#insn-0047a330) · [`0047a338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a2fc.md#insn-0047a338)
- 新版 [`0047a32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a30c.md#insn-0047a32c) · [`0047a340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a30c.md#insn-0047a340) · [`0047a348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a30c.md#insn-0047a348)

~~~diff
- 0047a31c ["INT_ADD", "register:40f0:8", ["const:47a31c:8", "const:4:8"]]
- 0047a31c ["CALL", null, ["callee:00c55020:8"]]
+ 0047a32c ["INT_ADD", "register:40f0:8", ["const:47a32c:8", "const:4:8"]]
+ 0047a32c ["CALL", null, ["callee:00c55020:8"]]
- 0047a31c bytes 9d6a1f94
+ 0047a32c bytes 3d6b1f94
- 0047a330 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047a330 ["INT_ADD", "register:40f0:8", ["const:47a330:8", "const:4:8"]]
- 0047a330 ["CALLIND", null, ["register:0:8"]]
+ 0047a340 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047a340 ["INT_ADD", "register:40f0:8", ["const:47a340:8", "const:4:8"]]
+ 0047a340 ["CALLIND", null, ["register:0:8"]]
- 0047a330 bytes 00013fd6
+ 0047a340 bytes 00013fd6
- 0047a338 ["INT_ADD", "register:40f0:8", ["const:47a338:8", "const:4:8"]]
- 0047a338 ["CALL", null, ["callee:00c591b0:8"]]
+ 0047a348 ["INT_ADD", "register:40f0:8", ["const:47a348:8", "const:4:8"]]
+ 0047a348 ["CALL", null, ["callee:00c591b0:8"]]
- 0047a338 bytes fa7a1f94
+ 0047a348 bytes 9a7b1f94
~~~


<a id="compare-4740291d05cb2c3324714e7a7f461e1d"></a>

### [`0047a8c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a8c8.md) → [`0047a8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a8d8.md) FUN_0047a8d8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047a8e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a8c8.md#insn-0047a8e4) · [`0047a904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a8c8.md#insn-0047a904)
- 新版 [`0047a8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a8d8.md#insn-0047a8f4) · [`0047a914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a8d8.md#insn-0047a914)

~~~diff
- 0047a8e4 ["INT_ADD", "register:40f0:8", ["const:47a8e4:8", "const:4:8"]]
- 0047a8e4 ["CALL", null, ["callee:00c55020:8"]]
+ 0047a8f4 ["INT_ADD", "register:40f0:8", ["const:47a8f4:8", "const:4:8"]]
+ 0047a8f4 ["CALL", null, ["callee:00c55020:8"]]
- 0047a8e4 bytes 2b691f94
+ 0047a8f4 bytes cb691f94
- 0047a904 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047a904 ["INT_ADD", "register:40f0:8", ["const:47a904:8", "const:4:8"]]
- 0047a904 ["CALLIND", null, ["register:0:8"]]
+ 0047a914 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047a914 ["INT_ADD", "register:40f0:8", ["const:47a914:8", "const:4:8"]]
+ 0047a914 ["CALLIND", null, ["register:0:8"]]
- 0047a904 bytes 00013fd6
+ 0047a914 bytes 00013fd6
~~~


<a id="compare-981d44678182d1f4397b61553c15aed2"></a>

### [`0047a918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a918.md) → [`0047a928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a928.md) FUN_0047a928

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) [`00915e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00915/00915e30.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00916198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00916/00916198.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047a934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a918.md#insn-0047a934) · [`0047a954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a918.md#insn-0047a954)
- 新版 [`0047a944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a928.md#insn-0047a944) · [`0047a964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a928.md#insn-0047a964)

~~~diff
- 0047a934 ["INT_ADD", "register:40f0:8", ["const:47a934:8", "const:4:8"]]
- 0047a934 ["CALL", null, ["callee:00c55020:8"]]
+ 0047a944 ["INT_ADD", "register:40f0:8", ["const:47a944:8", "const:4:8"]]
+ 0047a944 ["CALL", null, ["callee:00c55020:8"]]
- 0047a934 bytes 17691f94
+ 0047a944 bytes b7691f94
- 0047a954 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047a954 ["INT_ADD", "register:40f0:8", ["const:47a954:8", "const:4:8"]]
- 0047a954 ["CALLIND", null, ["register:0:8"]]
+ 0047a964 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047a964 ["INT_ADD", "register:40f0:8", ["const:47a964:8", "const:4:8"]]
+ 0047a964 ["CALLIND", null, ["register:0:8"]]
- 0047a954 bytes 00013fd6
+ 0047a964 bytes 00013fd6
~~~


<a id="compare-d216cf8e5c69931bb9885b4c3bc7494d"></a>

### [`0047aaa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047aaa4.md) → [`0047aab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047aab4.md) FUN_0047aab4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047a4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a4e0.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0047a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a4f0.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047aac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047aaa4.md#insn-0047aac0) · [`0047aae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047aaa4.md#insn-0047aae0)
- 新版 [`0047aad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047aab4.md#insn-0047aad0) · [`0047aaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047aab4.md#insn-0047aaf0)

~~~diff
- 0047aac0 ["INT_ADD", "register:40f0:8", ["const:47aac0:8", "const:4:8"]]
- 0047aac0 ["CALL", null, ["callee:00c55020:8"]]
+ 0047aad0 ["INT_ADD", "register:40f0:8", ["const:47aad0:8", "const:4:8"]]
+ 0047aad0 ["CALL", null, ["callee:00c55020:8"]]
- 0047aac0 bytes b4681f94
+ 0047aad0 bytes 54691f94
- 0047aae0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047aae0 ["INT_ADD", "register:40f0:8", ["const:47aae0:8", "const:4:8"]]
- 0047aae0 ["CALLIND", null, ["register:0:8"]]
+ 0047aaf0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047aaf0 ["INT_ADD", "register:40f0:8", ["const:47aaf0:8", "const:4:8"]]
+ 0047aaf0 ["CALLIND", null, ["register:0:8"]]
- 0047aae0 bytes 00013fd6
+ 0047aaf0 bytes 00013fd6
~~~


<a id="compare-4eca608228a032a466f834c7c238e206"></a>

### [`0047aaf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047aaf4.md) → [`0047ab04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab04.md) FUN_0047ab04

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047a4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a4e0.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0047a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a4f0.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047ab14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047aaf4.md#insn-0047ab14) · [`0047ab28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047aaf4.md#insn-0047ab28) · [`0047ab30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047aaf4.md#insn-0047ab30)
- 新版 [`0047ab24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab04.md#insn-0047ab24) · [`0047ab38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab04.md#insn-0047ab38) · [`0047ab40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab04.md#insn-0047ab40)

~~~diff
- 0047ab14 ["INT_ADD", "register:40f0:8", ["const:47ab14:8", "const:4:8"]]
- 0047ab14 ["CALL", null, ["callee:00c55020:8"]]
+ 0047ab24 ["INT_ADD", "register:40f0:8", ["const:47ab24:8", "const:4:8"]]
+ 0047ab24 ["CALL", null, ["callee:00c55020:8"]]
- 0047ab14 bytes 9f681f94
+ 0047ab24 bytes 3f691f94
- 0047ab28 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047ab28 ["INT_ADD", "register:40f0:8", ["const:47ab28:8", "const:4:8"]]
- 0047ab28 ["CALLIND", null, ["register:0:8"]]
+ 0047ab38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047ab38 ["INT_ADD", "register:40f0:8", ["const:47ab38:8", "const:4:8"]]
+ 0047ab38 ["CALLIND", null, ["register:0:8"]]
- 0047ab28 bytes 00013fd6
+ 0047ab38 bytes 00013fd6
- 0047ab30 ["INT_ADD", "register:40f0:8", ["const:47ab30:8", "const:4:8"]]
- 0047ab30 ["CALL", null, ["callee:00c591b0:8"]]
+ 0047ab40 ["INT_ADD", "register:40f0:8", ["const:47ab40:8", "const:4:8"]]
+ 0047ab40 ["CALL", null, ["callee:00c591b0:8"]]
- 0047ab30 bytes fc781f94
+ 0047ab40 bytes 9c791f94
~~~


<a id="compare-1f78b9b4536a413514bbf60705df4851"></a>

### [`0047ab70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047ab70.md) → [`0047ab80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab80.md) FUN_0047ab80

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00474370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/00474370.md) · 呼出先 5件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md)
- 新版 呼出元 1件 [`00474380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474380.md) · 呼出先 5件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047abc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047ab70.md#insn-0047abc4) · [`0047abdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047ab70.md#insn-0047abdc) · [`0047abf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047ab70.md#insn-0047abf0)
- 新版 [`0047abd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab80.md#insn-0047abd4) · [`0047abec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab80.md#insn-0047abec) · [`0047ac00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab80.md#insn-0047ac00)

~~~diff
- 0047abc4 ["INT_ADD", "register:40f0:8", ["const:47abc4:8", "const:4:8"]]
- 0047abc4 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0047abd4 ["INT_ADD", "register:40f0:8", ["const:47abd4:8", "const:4:8"]]
+ 0047abd4 ["CALL", null, ["callee:00c54ff0:8"]]
- 0047abc4 bytes 67681f94
+ 0047abd4 bytes 07691f94
- 0047abdc ["INT_ADD", "register:40f0:8", ["const:47abdc:8", "const:4:8"]]
- 0047abdc ["CALL", null, ["callee:00c55020:8"]]
+ 0047abec ["INT_ADD", "register:40f0:8", ["const:47abec:8", "const:4:8"]]
+ 0047abec ["CALL", null, ["callee:00c55020:8"]]
- 0047abdc bytes 6d681f94
+ 0047abec bytes 0d691f94
- 0047abf0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047abf0 ["INT_ADD", "register:40f0:8", ["const:47abf0:8", "const:4:8"]]
- 0047abf0 ["CALLIND", null, ["register:0:8"]]
+ 0047ac00 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047ac00 ["INT_ADD", "register:40f0:8", ["const:47ac00:8", "const:4:8"]]
+ 0047ac00 ["CALLIND", null, ["register:0:8"]]
- 0047abf0 bytes 00013fd6
+ 0047ac00 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6cfb356e027723be8f7146942e962d5f"></a>

### [`0047b104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b104.md) → [`0047b114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b114.md) FUN_0047b114

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047fdac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047f/0047fdac.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047fdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047fdbc.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b104.md#insn-0047b124) · [`0047b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b104.md#insn-0047b130) · [`0047b144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b104.md#insn-0047b144)
- 新版 [`0047b134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b114.md#insn-0047b134) · [`0047b140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b114.md#insn-0047b140) · [`0047b154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b114.md#insn-0047b154)

~~~diff
- 0047b124 ["INT_ADD", "register:40f0:8", ["const:47b124:8", "const:4:8"]]
- 0047b124 ["CALL", null, ["callee:00c591e0:8"]]
+ 0047b134 ["INT_ADD", "register:40f0:8", ["const:47b134:8", "const:4:8"]]
+ 0047b134 ["CALL", null, ["callee:00c591e0:8"]]
- 0047b124 bytes 8b771f94
+ 0047b134 bytes 2b781f94
- 0047b130 ["INT_ADD", "register:40f0:8", ["const:47b130:8", "const:4:8"]]
- 0047b130 ["CALL", null, ["callee:00c591e0:8"]]
+ 0047b140 ["INT_ADD", "register:40f0:8", ["const:47b140:8", "const:4:8"]]
+ 0047b140 ["CALL", null, ["callee:00c591e0:8"]]
- 0047b130 bytes 88771f94
+ 0047b140 bytes 28781f94
- 0047b144 ["INT_ADD", "register:40f0:8", ["const:47b144:8", "const:4:8"]]
- 0047b144 ["CALL", null, ["callee:00c55020:8"]]
+ 0047b154 ["INT_ADD", "register:40f0:8", ["const:47b154:8", "const:4:8"]]
+ 0047b154 ["CALL", null, ["callee:00c55020:8"]]
- 0047b144 bytes 13671f94
+ 0047b154 bytes b3671f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77bf97f8a1b9663c6bfa766ccbbb991e"></a>

### [`0047b86c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b86c.md) → [`0047b87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b87c.md) FUN_0047b87c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0047b270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b270.md) [`007c8934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007c8/007c8934.md) [`0080cc94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080cc94.md) [`00b1438c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b14/00b1438c.md) · 呼出先 7件 [`0047d914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d914.md) [`0047da18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047da18.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 4件 [`0047b280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b280.md) [`007c8a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c8/007c8a74.md) [`0080cdd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080cdd4.md) [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 7件 [`0047d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d924.md) [`0047da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da28.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047b918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b86c.md#insn-0047b918) · [`0047b94c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b86c.md#insn-0047b94c) · [`0047b9b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b86c.md#insn-0047b9b0)
- 新版 [`0047b928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b87c.md#insn-0047b928) · [`0047b95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b87c.md#insn-0047b95c) · [`0047b9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b87c.md#insn-0047b9c0)

~~~diff
- 0047b918 ["INT_ADD", "register:40f0:8", ["const:47b918:8", "const:4:8"]]
- 0047b918 ["CALL", null, ["callee:0047d924:8"]]
+ 0047b928 ["INT_ADD", "register:40f0:8", ["const:47b928:8", "const:4:8"]]
+ 0047b928 ["CALL", null, ["callee:0047d924:8"]]
- 0047b918 bytes ff070094
+ 0047b928 bytes ff070094
- 0047b94c ["INT_ADD", "register:40f0:8", ["const:47b94c:8", "const:4:8"]]
- 0047b94c ["CALL", null, ["callee:00c59270:8"]]
+ 0047b95c ["INT_ADD", "register:40f0:8", ["const:47b95c:8", "const:4:8"]]
+ 0047b95c ["CALL", null, ["callee:00c59270:8"]]
- 0047b94c bytes a5751f94
+ 0047b95c bytes 45761f94
- 0047b9b0 ["INT_ADD", "register:40f0:8", ["const:47b9b0:8", "const:4:8"]]
- 0047b9b0 ["CALL", null, ["callee:00c591e0:8"]]
+ 0047b9c0 ["INT_ADD", "register:40f0:8", ["const:47b9c0:8", "const:4:8"]]
+ 0047b9c0 ["CALL", null, ["callee:00c591e0:8"]]
- 0047b9b0 bytes 68751f94
+ 0047b9c0 bytes 08761f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b391b9404a72661361c32b37fef6a46"></a>

### [`0047bb2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047bb2c.md) → [`0047bb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047bb3c.md) FUN_0047bb3c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b2d4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2d/00b2d4b4.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00b2d738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2d/00b2d738.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047bb64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047bb2c.md#insn-0047bb64) · [`0047bb78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047bb2c.md#insn-0047bb78) · [`0047bb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047bb2c.md#insn-0047bb80)
- 新版 [`0047bb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047bb3c.md#insn-0047bb74) · [`0047bb88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047bb3c.md#insn-0047bb88) · [`0047bb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047bb3c.md#insn-0047bb90)

~~~diff
- 0047bb64 ["INT_ADD", "register:40f0:8", ["const:47bb64:8", "const:4:8"]]
- 0047bb64 ["CALL", null, ["callee:00c55020:8"]]
+ 0047bb74 ["INT_ADD", "register:40f0:8", ["const:47bb74:8", "const:4:8"]]
+ 0047bb74 ["CALL", null, ["callee:00c55020:8"]]
- 0047bb64 bytes 8b641f94
+ 0047bb74 bytes 2b651f94
- 0047bb78 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047bb78 ["INT_ADD", "register:40f0:8", ["const:47bb78:8", "const:4:8"]]
- 0047bb78 ["CALLIND", null, ["register:0:8"]]
+ 0047bb88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047bb88 ["INT_ADD", "register:40f0:8", ["const:47bb88:8", "const:4:8"]]
+ 0047bb88 ["CALLIND", null, ["register:0:8"]]
- 0047bb78 bytes 00013fd6
+ 0047bb88 bytes 00013fd6
- 0047bb80 ["INT_ADD", "register:40f0:8", ["const:47bb80:8", "const:4:8"]]
- 0047bb80 ["CALL", null, ["callee:00c591b0:8"]]
+ 0047bb90 ["INT_ADD", "register:40f0:8", ["const:47bb90:8", "const:4:8"]]
+ 0047bb90 ["CALL", null, ["callee:00c591b0:8"]]
- 0047bb80 bytes e8741f94
+ 0047bb90 bytes 88751f94
~~~


<a id="compare-fe893c827b1df263373c269cc8a2f685"></a>

### [`0047ccc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047ccc8.md) → [`0047ccd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047ccd8.md) FUN_0047ccd8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 27件 [`0047c3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047c3a8.md) [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0061343c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00613/0061343c.md) [`006316e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/006316e4.md) [`00633104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00633/00633104.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0047dbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047dbc0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 27件 [`0047c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c3b8.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md) [`006316f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/006316f4.md) [`00633114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633114.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0047dbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047dbd0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047cd1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047ccc8.md#insn-0047cd1c) · [`0047cd2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047ccc8.md#insn-0047cd2c) · [`0047cd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047ccc8.md#insn-0047cd5c)
- 新版 [`0047cd2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047ccd8.md#insn-0047cd2c) · [`0047cd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047ccd8.md#insn-0047cd3c) · [`0047cd6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047ccd8.md#insn-0047cd6c)

~~~diff
- 0047cd1c ["INT_ADD", "register:40f0:8", ["const:47cd1c:8", "const:4:8"]]
- 0047cd1c ["CALL", null, ["callee:0043be90:8"]]
+ 0047cd2c ["INT_ADD", "register:40f0:8", ["const:47cd2c:8", "const:4:8"]]
+ 0047cd2c ["CALL", null, ["callee:0043be90:8"]]
- 0047cd1c bytes 59fcfe97
+ 0047cd2c bytes 59fcfe97
- 0047cd2c ["INT_ADD", "register:40f0:8", ["const:47cd2c:8", "const:4:8"]]
- 0047cd2c ["CALL", null, ["callee:0043be90:8"]]
+ 0047cd3c ["INT_ADD", "register:40f0:8", ["const:47cd3c:8", "const:4:8"]]
+ 0047cd3c ["CALL", null, ["callee:0043be90:8"]]
- 0047cd2c bytes 55fcfe97
+ 0047cd3c bytes 55fcfe97
- 0047cd5c ["INT_ADD", "register:40f0:8", ["const:47cd5c:8", "const:4:8"]]
- 0047cd5c ["CALL", null, ["callee:0047dbd0:8"]]
+ 0047cd6c ["INT_ADD", "register:40f0:8", ["const:47cd6c:8", "const:4:8"]]
+ 0047cd6c ["CALL", null, ["callee:0047dbd0:8"]]
- 0047cd5c bytes 99030094
+ 0047cd6c bytes 99030094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f01e59bafe68072554f29d8ec814d3ca"></a>

### [`0047cdec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047cdec.md) → [`0047cdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047cdfc.md) FUN_0047cdfc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 27件 [`0047c3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047c3a8.md) [`005e71ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e7/005e71ec.md) [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`00605644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md) [`0064e76c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064e/0064e76c.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 26件 [`0047c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c3b8.md) [`005e71fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e71fc.md) [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`0064e77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064e/0064e77c.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047cf1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047cdec.md#insn-0047cf1c) · [`0047cf3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047cdec.md#insn-0047cf3c) · [`0047cf50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047cdec.md#insn-0047cf50)
- 新版 [`0047cf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047cdfc.md#insn-0047cf2c) · [`0047cf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047cdfc.md#insn-0047cf4c) · [`0047cf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047cdfc.md#insn-0047cf60)

~~~diff
- 0047cf1c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047cf1c ["INT_ADD", "register:40f0:8", ["const:47cf1c:8", "const:4:8"]]
- 0047cf1c ["CALLIND", null, ["register:0:8"]]
+ 0047cf2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047cf2c ["INT_ADD", "register:40f0:8", ["const:47cf2c:8", "const:4:8"]]
+ 0047cf2c ["CALLIND", null, ["register:0:8"]]
- 0047cf1c bytes 00013fd6
+ 0047cf2c bytes 00013fd6
- 0047cf3c ["INT_ADD", "register:40f0:8", ["const:47cf3c:8", "const:4:8"]]
- 0047cf3c ["CALL", null, ["callee:00c55020:8"]]
+ 0047cf4c ["INT_ADD", "register:40f0:8", ["const:47cf4c:8", "const:4:8"]]
+ 0047cf4c ["CALL", null, ["callee:00c55020:8"]]
- 0047cf3c bytes 955f1f94
+ 0047cf4c bytes 35601f94
- 0047cf50 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047cf50 ["INT_ADD", "register:40f0:8", ["const:47cf50:8", "const:4:8"]]
- 0047cf50 ["CALLIND", null, ["register:0:8"]]
+ 0047cf60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047cf60 ["INT_ADD", "register:40f0:8", ["const:47cf60:8", "const:4:8"]]
+ 0047cf60 ["CALLIND", null, ["register:0:8"]]
- 0047cf50 bytes 00013fd6
+ 0047cf60 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c357939abc80b75382f20e9637f8eaa9"></a>

### [`0047d088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d088.md) → [`0047d098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d098.md) FUN_0047d098

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047c3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047c3a8.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0047c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c3b8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d088.md#insn-0047d0b4) · [`0047d0c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d088.md#insn-0047d0c8) · [`0047d0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d088.md#insn-0047d0d0)
- 新版 [`0047d0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d098.md#insn-0047d0c4) · [`0047d0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d098.md#insn-0047d0d8) · [`0047d0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d098.md#insn-0047d0e0)

~~~diff
- 0047d0b4 ["INT_ADD", "register:40f0:8", ["const:47d0b4:8", "const:4:8"]]
- 0047d0b4 ["CALL", null, ["callee:00c55020:8"]]
+ 0047d0c4 ["INT_ADD", "register:40f0:8", ["const:47d0c4:8", "const:4:8"]]
+ 0047d0c4 ["CALL", null, ["callee:00c55020:8"]]
- 0047d0b4 bytes 375f1f94
+ 0047d0c4 bytes d75f1f94
- 0047d0c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047d0c8 ["INT_ADD", "register:40f0:8", ["const:47d0c8:8", "const:4:8"]]
- 0047d0c8 ["CALLIND", null, ["register:0:8"]]
+ 0047d0d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047d0d8 ["INT_ADD", "register:40f0:8", ["const:47d0d8:8", "const:4:8"]]
+ 0047d0d8 ["CALLIND", null, ["register:0:8"]]
- 0047d0c8 bytes 00013fd6
+ 0047d0d8 bytes 00013fd6
- 0047d0d0 ["INT_ADD", "register:40f0:8", ["const:47d0d0:8", "const:4:8"]]
- 0047d0d0 ["CALL", null, ["callee:00c591b0:8"]]
+ 0047d0e0 ["INT_ADD", "register:40f0:8", ["const:47d0e0:8", "const:4:8"]]
+ 0047d0e0 ["CALL", null, ["callee:00c591b0:8"]]
- 0047d0d0 bytes 946f1f94
+ 0047d0e0 bytes 34701f94
~~~


<a id="compare-2a7bd9bbbd7869d79068137b49a77760"></a>

### [`0047d0e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d0e4.md) → [`0047d0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d0f4.md) FUN_0047d0f4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047c3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047c3a8.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0047c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c3b8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d0e4.md#insn-0047d100) · [`0047d120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d0e4.md#insn-0047d120)
- 新版 [`0047d110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d0f4.md#insn-0047d110) · [`0047d130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d0f4.md#insn-0047d130)

~~~diff
- 0047d100 ["INT_ADD", "register:40f0:8", ["const:47d100:8", "const:4:8"]]
- 0047d100 ["CALL", null, ["callee:00c55020:8"]]
+ 0047d110 ["INT_ADD", "register:40f0:8", ["const:47d110:8", "const:4:8"]]
+ 0047d110 ["CALL", null, ["callee:00c55020:8"]]
- 0047d100 bytes 245f1f94
+ 0047d110 bytes c45f1f94
- 0047d120 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047d120 ["INT_ADD", "register:40f0:8", ["const:47d120:8", "const:4:8"]]
- 0047d120 ["CALLIND", null, ["register:0:8"]]
+ 0047d130 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047d130 ["INT_ADD", "register:40f0:8", ["const:47d130:8", "const:4:8"]]
+ 0047d130 ["CALLIND", null, ["register:0:8"]]
- 0047d120 bytes 00013fd6
+ 0047d130 bytes 00013fd6
~~~


<a id="compare-59b2618e8c32a3d58948b53017478584"></a>

### [`0047d13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d13c.md) → [`0047d14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d14c.md) FUN_0047d14c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`005f1ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f1ec4.md) [`005f24fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f24fc.md) [`005f2730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2730.md) [`005f2b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2b88.md) [`005f8c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f8/005f8c10.md) · 呼出先 2件 [`0047c3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047c3a8.md) [`005e1158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e1/005e1158.md)
- 新版 呼出元 9件 [`005f1ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f1ed4.md) [`005f250c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f250c.md) [`005f2740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2740.md) [`005f2b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2b98.md) [`005f8c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f8/005f8c20.md) · 呼出先 2件 [`0047c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c3b8.md) [`005e1168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1168.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d13c.md#insn-0047d150)
- 新版 [`0047d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d14c.md#insn-0047d160)

~~~diff
- 0047d150 ["INT_ADD", "register:40f0:8", ["const:47d150:8", "const:4:8"]]
- 0047d150 ["CALL", null, ["callee:005e1168:8"]]
+ 0047d160 ["INT_ADD", "register:40f0:8", ["const:47d160:8", "const:4:8"]]
+ 0047d160 ["CALL", null, ["callee:005e1168:8"]]
- 0047d150 bytes 02900594
+ 0047d160 bytes 02900594
~~~


<a id="compare-5e52b785dfc0cb63893284a03d277ff4"></a>

### [`0047d188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d188.md) → [`0047d198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d198.md) FUN_0047d198

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`00616b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616b0c.md) [`006ff720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ff/006ff720.md) [`007fe338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fe/007fe338.md) [`00855610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00855/00855610.md) [`00892f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00892/00892f64.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 6件 [`00616b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616b1c.md) [`006ff72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff72c.md) [`007fe478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe478.md) [`00855768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00855/00855768.md) [`008932cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00893/008932cc.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d188.md#insn-0047d1b8) · [`0047d210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d188.md#insn-0047d210) · [`0047d230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d188.md#insn-0047d230)
- 新版 [`0047d1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d198.md#insn-0047d1c8) · [`0047d220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d198.md#insn-0047d220) · [`0047d240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d198.md#insn-0047d240)

~~~diff
- 0047d1b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047d1b8 ["INT_ADD", "register:40f0:8", ["const:47d1b8:8", "const:4:8"]]
- 0047d1b8 ["CALLIND", null, ["register:0:8"]]
+ 0047d1c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047d1c8 ["INT_ADD", "register:40f0:8", ["const:47d1c8:8", "const:4:8"]]
+ 0047d1c8 ["CALLIND", null, ["register:0:8"]]
- 0047d1b8 bytes 00013fd6
+ 0047d1c8 bytes 00013fd6
- 0047d210 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047d210 ["INT_ADD", "register:40f0:8", ["const:47d210:8", "const:4:8"]]
- 0047d210 ["CALLIND", null, ["register:0:8"]]
+ 0047d220 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047d220 ["INT_ADD", "register:40f0:8", ["const:47d220:8", "const:4:8"]]
+ 0047d220 ["CALLIND", null, ["register:0:8"]]
- 0047d210 bytes 00013fd6
+ 0047d220 bytes 00013fd6
- 0047d230 ["INT_ADD", "register:40f0:8", ["const:47d230:8", "const:4:8"]]
- 0047d230 ["CALL", null, ["callee:00c55020:8"]]
+ 0047d240 ["INT_ADD", "register:40f0:8", ["const:47d240:8", "const:4:8"]]
+ 0047d240 ["CALL", null, ["callee:00c55020:8"]]
- 0047d230 bytes d85e1f94
+ 0047d240 bytes 785f1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca32e1fb49ffc165ba263237524b6b60"></a>

### [`0047d268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d268.md) → [`0047d278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d278.md) FUN_0047d278

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`005bab88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005bab88.md) [`00616d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616d40.md) [`006ffa48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ff/006ffa48.md) [`007fe5ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fe/007fe5ac.md) [`00854c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00854/00854c7c.md) · 呼出先 1件 [`0047c3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047c3a8.md)
- 新版 呼出元 7件 [`005bab98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab98.md) [`00616d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616d50.md) [`006ffa54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ffa54.md) [`007fe6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe6ec.md) [`00854dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/00854dd4.md) · 呼出先 1件 [`0047c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c3b8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d268.md#insn-0047d2d0)
- 新版 [`0047d2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d278.md#insn-0047d2e0)

~~~diff
- 0047d2d0 ["INT_ADD", "register:40f0:8", ["const:47d2d0:8", "const:4:8"]]
- 0047d2d0 ["CALL", null, ["callee:0047c3b8:8"]]
+ 0047d2e0 ["INT_ADD", "register:40f0:8", ["const:47d2e0:8", "const:4:8"]]
+ 0047d2e0 ["CALL", null, ["callee:0047c3b8:8"]]
- 0047d2d0 bytes 36fcff97
+ 0047d2e0 bytes 36fcff97
~~~


