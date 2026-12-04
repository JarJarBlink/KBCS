# v16.0.3 → v16.0.4 · 要調査の変更候補 (1)

[一覧の目次](README.md)

<a id="compare-b58a30634f98a30f3741fc15e938bf0c"></a>

### [`0043b234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b234.md) → [`0043b244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b244.md) FUN_0043b244

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0043c134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c134.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0043c144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c144.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b234.md#insn-0043b250) · [`0043b270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b234.md#insn-0043b270)
- 新版 [`0043b260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b244.md#insn-0043b260) · [`0043b280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b244.md#insn-0043b280)

~~~diff
- 0043b250 ["INT_ADD", "register:40f0:8", ["const:43b250:8", "const:4:8"]]
- 0043b250 ["CALL", null, ["callee:00c55020:8"]]
+ 0043b260 ["INT_ADD", "register:40f0:8", ["const:43b260:8", "const:4:8"]]
+ 0043b260 ["CALL", null, ["callee:00c55020:8"]]
- 0043b250 bytes d0662094
+ 0043b260 bytes 70672094
- 0043b270 ["COPY", "register:0:8", ["register:4040:8"]]
- 0043b270 ["INT_ADD", "register:40f0:8", ["const:43b270:8", "const:4:8"]]
- 0043b270 ["CALLIND", null, ["register:0:8"]]
+ 0043b280 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0043b280 ["INT_ADD", "register:40f0:8", ["const:43b280:8", "const:4:8"]]
+ 0043b280 ["CALLIND", null, ["register:0:8"]]
- 0043b270 bytes 00013fd6
+ 0043b280 bytes 00013fd6
~~~


<a id="compare-4983cea0eb6a06026f32ec80b1079cfc"></a>

### [`0043b55c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b55c.md) → [`0043b56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b56c.md) FUN_0043b56c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0043b448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b448.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0043b458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b458.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043b578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b55c.md#insn-0043b578) · [`0043b598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b55c.md#insn-0043b598)
- 新版 [`0043b588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b56c.md#insn-0043b588) · [`0043b5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b56c.md#insn-0043b5a8)

~~~diff
- 0043b578 ["INT_ADD", "register:40f0:8", ["const:43b578:8", "const:4:8"]]
- 0043b578 ["CALL", null, ["callee:00c55020:8"]]
+ 0043b588 ["INT_ADD", "register:40f0:8", ["const:43b588:8", "const:4:8"]]
+ 0043b588 ["CALL", null, ["callee:00c55020:8"]]
- 0043b578 bytes 06662094
+ 0043b588 bytes a6662094
- 0043b598 ["COPY", "register:0:8", ["register:4040:8"]]
- 0043b598 ["INT_ADD", "register:40f0:8", ["const:43b598:8", "const:4:8"]]
- 0043b598 ["CALLIND", null, ["register:0:8"]]
+ 0043b5a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0043b5a8 ["INT_ADD", "register:40f0:8", ["const:43b5a8:8", "const:4:8"]]
+ 0043b5a8 ["CALLIND", null, ["register:0:8"]]
- 0043b598 bytes 00013fd6
+ 0043b5a8 bytes 00013fd6
~~~


<a id="compare-ee56482f0f7f1d9379ccb81cc25695f8"></a>

### [`0043ba34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043ba34.md) → [`0043ba44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043ba44.md) Java_jp_co_ponos_battlecats_MyActivity_firebaseInAppMessagingCallback

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00589cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589cb4.md) [`00b36d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b36/00b36d9c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00589cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md) [`00b37020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b37/00b37020.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043ba58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043ba34.md#insn-0043ba58) · [`0043ba60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043ba34.md#insn-0043ba60) · [`0043ba70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043ba34.md#insn-0043ba70)
- 新版 [`0043ba68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043ba44.md#insn-0043ba68) · [`0043ba70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043ba44.md#insn-0043ba70) · [`0043ba80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043ba44.md#insn-0043ba80)

~~~diff
- 0043ba58 ["INT_ADD", "register:40f0:8", ["const:43ba58:8", "const:4:8"]]
- 0043ba58 ["CALL", null, ["callee:00589cc4:8"]]
+ 0043ba68 ["INT_ADD", "register:40f0:8", ["const:43ba68:8", "const:4:8"]]
+ 0043ba68 ["CALL", null, ["callee:00589cc4:8"]]
- 0043ba58 bytes 97380594
+ 0043ba68 bytes 97380594
- 0043ba60 ["INT_ADD", "register:40f0:8", ["const:43ba60:8", "const:4:8"]]
- 0043ba60 ["CALL", null, ["callee:00b37020:8"]]
+ 0043ba70 ["INT_ADD", "register:40f0:8", ["const:43ba70:8", "const:4:8"]]
+ 0043ba70 ["CALL", null, ["callee:00b37020:8"]]
- 0043ba60 bytes cfec1b94
+ 0043ba70 bytes 6ced1b94
- 0043ba70 ["INT_ADD", "register:40f0:8", ["const:43ba70:8", "const:4:8"]]
- 0043ba70 ["CALL", null, ["callee:00c591e0:8"]]
+ 0043ba80 ["INT_ADD", "register:40f0:8", ["const:43ba80:8", "const:4:8"]]
+ 0043ba80 ["CALL", null, ["callee:00c591e0:8"]]
- 0043ba70 bytes 38752094
+ 0043ba80 bytes d8752094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-486911b236965d0af40033f2dbd83f09"></a>

### [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) → [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) FUN_0043bb68

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 257件 [`0043c134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c134.md) [`00443a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/00443a8c.md) [`00443e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/00443e1c.md) [`0044b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044b/0044b130.md) [`0044f848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044f/0044f848.md) · 呼出先 5件 [`0043bc88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bc88.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 257件 [`0043c144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c144.md) [`00443a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/00443a9c.md) [`00443e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/00443e2c.md) [`0044b140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b140.md) [`0044f858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f858.md) · 呼出先 5件 [`0043bc98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bc98.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043bb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md#insn-0043bb90) · [`0043bbb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md#insn-0043bbb0) · [`0043bbf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md#insn-0043bbf0)
- 新版 [`0043bba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md#insn-0043bba0) · [`0043bbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md#insn-0043bbc0) · [`0043bc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md#insn-0043bc00)

~~~diff
- 0043bb90 ["INT_ADD", "register:40f0:8", ["const:43bb90:8", "const:4:8"]]
- 0043bb90 ["CALL", null, ["callee:0043bc98:8"]]
+ 0043bba0 ["INT_ADD", "register:40f0:8", ["const:43bba0:8", "const:4:8"]]
+ 0043bba0 ["CALL", null, ["callee:0043bc98:8"]]
- 0043bb90 bytes 3e000094
+ 0043bba0 bytes 3e000094
- 0043bbb0 ["INT_ADD", "register:40f0:8", ["const:43bbb0:8", "const:4:8"]]
- 0043bbb0 ["CALL", null, ["callee:00c591c0:8"]]
+ 0043bbc0 ["INT_ADD", "register:40f0:8", ["const:43bbc0:8", "const:4:8"]]
+ 0043bbc0 ["CALL", null, ["callee:00c591c0:8"]]
- 0043bbb0 bytes e0742094
+ 0043bbc0 bytes 80752094
- 0043bbf0 ["INT_ADD", "register:40f0:8", ["const:43bbf0:8", "const:4:8"]]
- 0043bbf0 ["CALL", null, ["callee:0043be90:8"]]
+ 0043bc00 ["INT_ADD", "register:40f0:8", ["const:43bc00:8", "const:4:8"]]
+ 0043bc00 ["CALL", null, ["callee:0043be90:8"]]
- 0043bbf0 bytes a4000094
+ 0043bc00 bytes a4000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48791c609df7eb6f2713ad606b3ef705"></a>

### [`0043be30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be30.md) → [`0043be40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be40.md) FUN_0043be40

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043be68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be30.md#insn-0043be68)
- 新版 [`0043be78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be40.md#insn-0043be78)

~~~diff
- 0043be68 ["INT_ADD", "register:40f0:8", ["const:43be68:8", "const:4:8"]]
- 0043be68 ["CALL", null, ["callee:00c591e0:8"]]
+ 0043be78 ["INT_ADD", "register:40f0:8", ["const:43be78:8", "const:4:8"]]
+ 0043be78 ["CALL", null, ["callee:00c591e0:8"]]
- 0043be68 bytes 3a742094
+ 0043be78 bytes da742094
~~~


<a id="compare-4622b1d659b50c8a52c68419ffab1b5b"></a>

### [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) → [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) FUN_0043be90

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 761件 [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`0043df04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043df04.md) [`0043eb88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043eb88.md) [`004414f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004414f0.md) [`00441618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441618.md) · 呼出先 3件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 760件 [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`0043eb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043eb98.md) [`00441500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441500.md) [`00441628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441628.md) · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043bed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md#insn-0043bed4) · [`0043bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md#insn-0043bf00)
- 新版 [`0043bee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md#insn-0043bee4) · [`0043bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md#insn-0043bf10)

~~~diff
- 0043bed4 ["INT_ADD", "register:40f0:8", ["const:43bed4:8", "const:4:8"]]
- 0043bed4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0043bee4 ["INT_ADD", "register:40f0:8", ["const:43bee4:8", "const:4:8"]]
+ 0043bee4 ["CALL", null, ["callee:00c591c0:8"]]
- 0043bed4 bytes 17742094
+ 0043bee4 bytes b7742094
- 0043bf00 ["INT_ADD", "register:40f0:8", ["const:43bf00:8", "const:4:8"]]
- 0043bf00 ["CALL", null, ["callee:0043bad4:8"]]
+ 0043bf10 ["INT_ADD", "register:40f0:8", ["const:43bf10:8", "const:4:8"]]
+ 0043bf10 ["CALL", null, ["callee:0043bad4:8"]]
- 0043bf00 bytes f1feff97
+ 0043bf10 bytes f1feff97
~~~


<a id="compare-eb848465ec470e291f31d0d86e274538"></a>

### [`0043c098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c098.md) → [`0043c0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c0a8.md) FUN_0043c0a8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043c098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c098.md) · 呼出先 2件 [`0043c098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c098.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043c0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c0a8.md) · 呼出先 2件 [`0043c0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c0a8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043c0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c098.md#insn-0043c0b4) · [`0043c0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c098.md#insn-0043c0c0) · [`0043c0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c098.md#insn-0043c0d0)
- 新版 [`0043c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c0a8.md#insn-0043c0c4) · [`0043c0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c0a8.md#insn-0043c0d0) · [`0043c0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c0a8.md#insn-0043c0e0)

~~~diff
- 0043c0b4 ["INT_ADD", "register:40f0:8", ["const:43c0b4:8", "const:4:8"]]
- 0043c0b4 ["CALL", null, ["local:b0:8"]]
+ 0043c0c4 ["INT_ADD", "register:40f0:8", ["const:43c0c4:8", "const:4:8"]]
+ 0043c0c4 ["CALL", null, ["local:b0:8"]]
- 0043c0b4 bytes f9ffff97
+ 0043c0c4 bytes f9ffff97
- 0043c0c0 ["INT_ADD", "register:40f0:8", ["const:43c0c0:8", "const:4:8"]]
- 0043c0c0 ["CALL", null, ["local:b0:8"]]
+ 0043c0d0 ["INT_ADD", "register:40f0:8", ["const:43c0d0:8", "const:4:8"]]
+ 0043c0d0 ["CALL", null, ["local:b0:8"]]
- 0043c0c0 bytes f6ffff97
+ 0043c0d0 bytes f6ffff97
- 0043c0d0 ["INT_ADD", "register:40f0:8", ["const:43c0d0:8", "const:4:8"]]
- 0043c0d0 ["CALL", null, ["callee:00c591e0:8"]]
+ 0043c0e0 ["INT_ADD", "register:40f0:8", ["const:43c0e0:8", "const:4:8"]]
+ 0043c0e0 ["CALL", null, ["callee:00c591e0:8"]]
- 0043c0d0 bytes a0732094
+ 0043c0e0 bytes 40742094
~~~


<a id="compare-87ddb3262078693b3629300b71777519"></a>

### [`0043d914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043d914.md) → [`0043d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043d924.md) FUN_0043d924

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0043c5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c5b8.md) [`00443420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/00443420.md) [`004436f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004436f8.md) · 呼出先 6件 [`0048d1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1e4.md) [`0059821c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/0059821c.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`00443430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/00443430.md) [`00443708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/00443708.md) · 呼出先 6件 [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`0059822c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059822c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043d978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043d914.md#insn-0043d978) · [`0043d988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043d914.md#insn-0043d988) · [`0043d9ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043d914.md#insn-0043d9ac)
- 新版 [`0043d988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043d924.md#insn-0043d988) · [`0043d998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043d924.md#insn-0043d998) · [`0043d9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043d924.md#insn-0043d9bc)

~~~diff
- 0043d978 ["INT_ADD", "register:40f0:8", ["const:43d978:8", "const:4:8"]]
- 0043d978 ["CALL", null, ["callee:0059822c:8"]]
+ 0043d988 ["INT_ADD", "register:40f0:8", ["const:43d988:8", "const:4:8"]]
+ 0043d988 ["CALL", null, ["callee:0059822c:8"]]
- 0043d978 bytes 296a0594
+ 0043d988 bytes 296a0594
- 0043d988 ["INT_ADD", "register:40f0:8", ["const:43d988:8", "const:4:8"]]
- 0043d988 ["CALL", null, ["callee:00c591e0:8"]]
+ 0043d998 ["INT_ADD", "register:40f0:8", ["const:43d998:8", "const:4:8"]]
+ 0043d998 ["CALL", null, ["callee:00c591e0:8"]]
- 0043d988 bytes 726d2094
+ 0043d998 bytes 126e2094
- 0043d9ac ["INT_ADD", "register:40f0:8", ["const:43d9ac:8", "const:4:8"]]
- 0043d9ac ["CALL", null, ["callee:0048d1f4:8"]]
+ 0043d9bc ["INT_ADD", "register:40f0:8", ["const:43d9bc:8", "const:4:8"]]
+ 0043d9bc ["CALL", null, ["callee:0048d1f4:8"]]
- 0043d9ac bytes 0e3e0194
+ 0043d9bc bytes 0e3e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-064c1ad53862b7a00c292e5eada60eda"></a>

### [`0043deb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043deb4.md) → [`0043dec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043dec4.md) FUN_0043dec4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`004504e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/004504e0.md) [`00465c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00465/00465c9c.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 3件 [`004504f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004504f0.md) [`00465cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00465/00465cac.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043ded0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043deb4.md#insn-0043ded0) · [`0043def0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043deb4.md#insn-0043def0)
- 新版 [`0043dee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043dec4.md#insn-0043dee0) · [`0043df00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043dec4.md#insn-0043df00)

~~~diff
- 0043ded0 ["INT_ADD", "register:40f0:8", ["const:43ded0:8", "const:4:8"]]
- 0043ded0 ["CALL", null, ["callee:00c55020:8"]]
+ 0043dee0 ["INT_ADD", "register:40f0:8", ["const:43dee0:8", "const:4:8"]]
+ 0043dee0 ["CALL", null, ["callee:00c55020:8"]]
- 0043ded0 bytes b05b2094
+ 0043dee0 bytes 505c2094
- 0043def0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0043def0 ["INT_ADD", "register:40f0:8", ["const:43def0:8", "const:4:8"]]
- 0043def0 ["CALLIND", null, ["register:0:8"]]
+ 0043df00 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0043df00 ["INT_ADD", "register:40f0:8", ["const:43df00:8", "const:4:8"]]
+ 0043df00 ["CALLIND", null, ["register:0:8"]]
- 0043def0 bytes 00013fd6
+ 0043df00 bytes 00013fd6
~~~


<a id="compare-55d0c12cc9e05bd032e9e30232372b76"></a>

### [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) → [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) FUN_0043e148

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 345件 [`00441618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441618.md) [`00442274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442274.md) [`00447120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447120.md) [`00447a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447a54.md) [`00448254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00448/00448254.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 344件 [`00441628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441628.md) [`00442284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442284.md) [`00447130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447130.md) [`00447a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447a64.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043e154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md#insn-0043e154) · [`0043e198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md#insn-0043e198) · [`0043e1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md#insn-0043e1b8)
- 新版 [`0043e164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md#insn-0043e164) · [`0043e1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md#insn-0043e1a8) · [`0043e1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md#insn-0043e1c8)

~~~diff
- 0043e154 ["INT_ADD", "register:40f0:8", ["const:43e154:8", "const:4:8"]]
- 0043e154 ["CALL", null, ["callee:00c59310:8"]]
+ 0043e164 ["INT_ADD", "register:40f0:8", ["const:43e164:8", "const:4:8"]]
+ 0043e164 ["CALL", null, ["callee:00c59310:8"]]
- 0043e154 bytes cb6b2094
+ 0043e164 bytes 6b6c2094
- 0043e198 ["INT_ADD", "register:40f0:8", ["const:43e198:8", "const:4:8"]]
- 0043e198 ["CALL", null, ["callee:00c591c0:8"]]
+ 0043e1a8 ["INT_ADD", "register:40f0:8", ["const:43e1a8:8", "const:4:8"]]
+ 0043e1a8 ["CALL", null, ["callee:00c591c0:8"]]
- 0043e198 bytes 666b2094
+ 0043e1a8 bytes 066c2094
- 0043e1b8 ["INT_ADD", "register:40f0:8", ["const:43e1b8:8", "const:4:8"]]
- 0043e1b8 ["CALL", null, ["callee:00c59270:8"]]
+ 0043e1c8 ["INT_ADD", "register:40f0:8", ["const:43e1c8:8", "const:4:8"]]
+ 0043e1c8 ["CALL", null, ["callee:00c59270:8"]]
- 0043e1b8 bytes 8a6b2094
+ 0043e1c8 bytes 2a6c2094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55a58dce50e35231223c4e56aacf2fea"></a>

### [`0043e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e2c0.md) → [`0043e2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e2d0.md) FUN_0043e2d0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043e2dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e2c0.md#insn-0043e2dc) · [`0043e2fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e2c0.md#insn-0043e2fc)
- 新版 [`0043e2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e2d0.md#insn-0043e2ec) · [`0043e30c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e2d0.md#insn-0043e30c)

~~~diff
- 0043e2dc ["INT_ADD", "register:40f0:8", ["const:43e2dc:8", "const:4:8"]]
- 0043e2dc ["CALL", null, ["callee:00c55020:8"]]
+ 0043e2ec ["INT_ADD", "register:40f0:8", ["const:43e2ec:8", "const:4:8"]]
+ 0043e2ec ["CALL", null, ["callee:00c55020:8"]]
- 0043e2dc bytes ad5a2094
+ 0043e2ec bytes 4d5b2094
- 0043e2fc ["COPY", "register:0:8", ["register:4040:8"]]
- 0043e2fc ["INT_ADD", "register:40f0:8", ["const:43e2fc:8", "const:4:8"]]
- 0043e2fc ["CALLIND", null, ["register:0:8"]]
+ 0043e30c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0043e30c ["INT_ADD", "register:40f0:8", ["const:43e30c:8", "const:4:8"]]
+ 0043e30c ["CALLIND", null, ["register:0:8"]]
- 0043e2fc bytes 00013fd6
+ 0043e30c bytes 00013fd6
~~~


<a id="compare-8ca7e9f8d44ce6a6dcbc17347bf6e238"></a>

### [`0043eb88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043eb88.md) → [`0043eb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043eb98.md) FUN_0043eb98

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 24件 [`0043c5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c5b8.md) [`005d9374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d9/005d9374.md) [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`006185f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/006185f0.md) [`006853a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00685/006853a0.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004414f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004414f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 24件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`005d9384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d9/005d9384.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`00618600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md) [`006853b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00685/006853b0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441500.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043ebdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043eb88.md#insn-0043ebdc) · [`0043ebf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043eb88.md#insn-0043ebf0) · [`0043ec1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043eb88.md#insn-0043ec1c)
- 新版 [`0043ebec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043eb98.md#insn-0043ebec) · [`0043ec00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043eb98.md#insn-0043ec00) · [`0043ec2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043eb98.md#insn-0043ec2c)

~~~diff
- 0043ebdc ["INT_ADD", "register:40f0:8", ["const:43ebdc:8", "const:4:8"]]
- 0043ebdc ["CALL", null, ["callee:0043be90:8"]]
+ 0043ebec ["INT_ADD", "register:40f0:8", ["const:43ebec:8", "const:4:8"]]
+ 0043ebec ["CALL", null, ["callee:0043be90:8"]]
- 0043ebdc bytes a9f4ff97
+ 0043ebec bytes a9f4ff97
- 0043ebf0 ["INT_ADD", "register:40f0:8", ["const:43ebf0:8", "const:4:8"]]
- 0043ebf0 ["CALL", null, ["callee:0043be90:8"]]
+ 0043ec00 ["INT_ADD", "register:40f0:8", ["const:43ec00:8", "const:4:8"]]
+ 0043ec00 ["CALL", null, ["callee:0043be90:8"]]
- 0043ebf0 bytes a4f4ff97
+ 0043ec00 bytes a4f4ff97
- 0043ec1c ["INT_ADD", "register:40f0:8", ["const:43ec1c:8", "const:4:8"]]
- 0043ec1c ["CALL", null, ["callee:00441500:8"]]
+ 0043ec2c ["INT_ADD", "register:40f0:8", ["const:43ec2c:8", "const:4:8"]]
+ 0043ec2c ["CALL", null, ["callee:00441500:8"]]
- 0043ec1c bytes 350a0094
+ 0043ec2c bytes 350a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-18a095a3bcbb51cd47458e0508bc3e44"></a>

### [`0043ed3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ed3c.md) → [`0043ed4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ed4c.md) FUN_0043ed4c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0043c5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c5b8.md) [`0043ecac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ecac.md) [`004437e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004437e0.md) · 呼出先 4件 [`0044313c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/0044313c.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0043ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ecbc.md) [`004437f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/004437f0.md) · 呼出先 4件 [`0044314c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/0044314c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043ed68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ed3c.md#insn-0043ed68) · [`0043ed7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ed3c.md#insn-0043ed7c) · [`0043ed90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ed3c.md#insn-0043ed90)
- 新版 [`0043ed78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ed4c.md#insn-0043ed78) · [`0043ed8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ed4c.md#insn-0043ed8c) · [`0043eda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ed4c.md#insn-0043eda0)

~~~diff
- 0043ed68 ["INT_ADD", "register:40f0:8", ["const:43ed68:8", "const:4:8"]]
- 0043ed68 ["CALL", null, ["callee:0044314c:8"]]
+ 0043ed78 ["INT_ADD", "register:40f0:8", ["const:43ed78:8", "const:4:8"]]
+ 0043ed78 ["CALL", null, ["callee:0044314c:8"]]
- 0043ed68 bytes f5100094
+ 0043ed78 bytes f5100094
- 0043ed7c ["INT_ADD", "register:40f0:8", ["const:43ed7c:8", "const:4:8"]]
- 0043ed7c ["CALL", null, ["callee:00c55020:8"]]
+ 0043ed8c ["INT_ADD", "register:40f0:8", ["const:43ed8c:8", "const:4:8"]]
+ 0043ed8c ["CALL", null, ["callee:00c55020:8"]]
- 0043ed7c bytes 05582094
+ 0043ed8c bytes a5582094
- 0043ed90 ["COPY", "register:0:8", ["register:4040:8"]]
- 0043ed90 ["INT_ADD", "register:40f0:8", ["const:43ed90:8", "const:4:8"]]
- 0043ed90 ["CALLIND", null, ["register:0:8"]]
+ 0043eda0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0043eda0 ["INT_ADD", "register:40f0:8", ["const:43eda0:8", "const:4:8"]]
+ 0043eda0 ["CALLIND", null, ["register:0:8"]]
- 0043ed90 bytes 00013fd6
+ 0043eda0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10c55481aad46c1166d86f61f8e2f85e"></a>

### [`0043eed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043eed0.md) → [`0043eee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043eee0.md) FUN_0043eee0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043eeec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043eed0.md#insn-0043eeec) · [`0043ef0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043eed0.md#insn-0043ef0c)
- 新版 [`0043eefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043eee0.md#insn-0043eefc) · [`0043ef1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043eee0.md#insn-0043ef1c)

~~~diff
- 0043eeec ["INT_ADD", "register:40f0:8", ["const:43eeec:8", "const:4:8"]]
- 0043eeec ["CALL", null, ["callee:00c55020:8"]]
+ 0043eefc ["INT_ADD", "register:40f0:8", ["const:43eefc:8", "const:4:8"]]
+ 0043eefc ["CALL", null, ["callee:00c55020:8"]]
- 0043eeec bytes a9572094
+ 0043eefc bytes 49582094
- 0043ef0c ["COPY", "register:0:8", ["register:4040:8"]]
- 0043ef0c ["INT_ADD", "register:40f0:8", ["const:43ef0c:8", "const:4:8"]]
- 0043ef0c ["CALLIND", null, ["register:0:8"]]
+ 0043ef1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0043ef1c ["INT_ADD", "register:40f0:8", ["const:43ef1c:8", "const:4:8"]]
+ 0043ef1c ["CALLIND", null, ["register:0:8"]]
- 0043ef0c bytes 00013fd6
+ 0043ef1c bytes 00013fd6
~~~


<a id="compare-086763e7a6d26253a16d3f5ebc4b7953"></a>

### [`0043ef20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ef20.md) → [`0043ef30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ef30.md) FUN_0043ef30

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043ef3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ef20.md#insn-0043ef3c) · [`0043ef5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ef20.md#insn-0043ef5c)
- 新版 [`0043ef4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ef30.md#insn-0043ef4c) · [`0043ef6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ef30.md#insn-0043ef6c)

~~~diff
- 0043ef3c ["INT_ADD", "register:40f0:8", ["const:43ef3c:8", "const:4:8"]]
- 0043ef3c ["CALL", null, ["callee:00c55020:8"]]
+ 0043ef4c ["INT_ADD", "register:40f0:8", ["const:43ef4c:8", "const:4:8"]]
+ 0043ef4c ["CALL", null, ["callee:00c55020:8"]]
- 0043ef3c bytes 95572094
+ 0043ef4c bytes 35582094
- 0043ef5c ["COPY", "register:0:8", ["register:4040:8"]]
- 0043ef5c ["INT_ADD", "register:40f0:8", ["const:43ef5c:8", "const:4:8"]]
- 0043ef5c ["CALLIND", null, ["register:0:8"]]
+ 0043ef6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0043ef6c ["INT_ADD", "register:40f0:8", ["const:43ef6c:8", "const:4:8"]]
+ 0043ef6c ["CALLIND", null, ["register:0:8"]]
- 0043ef5c bytes 00013fd6
+ 0043ef6c bytes 00013fd6
~~~


<a id="compare-d29904c11cce4e7f1f4f66ba5fb6b511"></a>

### [`0043ef70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ef70.md) → [`0043ef80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ef80.md) FUN_0043ef80

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043ef8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ef70.md#insn-0043ef8c) · [`0043efac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ef70.md#insn-0043efac)
- 新版 [`0043ef9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ef80.md#insn-0043ef9c) · [`0043efbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ef80.md#insn-0043efbc)

~~~diff
- 0043ef8c ["INT_ADD", "register:40f0:8", ["const:43ef8c:8", "const:4:8"]]
- 0043ef8c ["CALL", null, ["callee:00c55020:8"]]
+ 0043ef9c ["INT_ADD", "register:40f0:8", ["const:43ef9c:8", "const:4:8"]]
+ 0043ef9c ["CALL", null, ["callee:00c55020:8"]]
- 0043ef8c bytes 81572094
+ 0043ef9c bytes 21582094
- 0043efac ["COPY", "register:0:8", ["register:4040:8"]]
- 0043efac ["INT_ADD", "register:40f0:8", ["const:43efac:8", "const:4:8"]]
- 0043efac ["CALLIND", null, ["register:0:8"]]
+ 0043efbc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0043efbc ["INT_ADD", "register:40f0:8", ["const:43efbc:8", "const:4:8"]]
+ 0043efbc ["CALLIND", null, ["register:0:8"]]
- 0043efac bytes 00013fd6
+ 0043efbc bytes 00013fd6
~~~


<a id="compare-8daa31deae84ff483f5f32d5a90fdf61"></a>

### [`0043f734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043f/0043f734.md) → [`0043f744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043f744.md) FUN_0043f744

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00894dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00894/00894dc0.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00895128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00895/00895128.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043f750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043f/0043f734.md#insn-0043f750) · [`0043f770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043f/0043f734.md#insn-0043f770)
- 新版 [`0043f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043f744.md#insn-0043f760) · [`0043f780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043f744.md#insn-0043f780)

~~~diff
- 0043f750 ["INT_ADD", "register:40f0:8", ["const:43f750:8", "const:4:8"]]
- 0043f750 ["CALL", null, ["callee:00c55020:8"]]
+ 0043f760 ["INT_ADD", "register:40f0:8", ["const:43f760:8", "const:4:8"]]
+ 0043f760 ["CALL", null, ["callee:00c55020:8"]]
- 0043f750 bytes 90552094
+ 0043f760 bytes 30562094
- 0043f770 ["COPY", "register:0:8", ["register:4040:8"]]
- 0043f770 ["INT_ADD", "register:40f0:8", ["const:43f770:8", "const:4:8"]]
- 0043f770 ["CALLIND", null, ["register:0:8"]]
+ 0043f780 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0043f780 ["INT_ADD", "register:40f0:8", ["const:43f780:8", "const:4:8"]]
+ 0043f780 ["CALLIND", null, ["register:0:8"]]
- 0043f770 bytes 00013fd6
+ 0043f780 bytes 00013fd6
~~~


<a id="compare-2b7efe63dbbc8729e482ba5ced66da9d"></a>

### [`0043faec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043f/0043faec.md) → [`0043fafc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fafc.md) FUN_0043fafc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`0088036c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00880/0088036c.md) [`00881440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00881/00881440.md) [`00883338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00883/00883338.md) [`008969d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00896/008969d4.md) [`00a9682c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a96/00a9682c.md) · 呼出先 5件 [`0059821c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/0059821c.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 6件 [`008806d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/008806d4.md) [`008817a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/008817a8.md) [`008836a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00883/008836a0.md) [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) [`00a96ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a96/00a96ab0.md) · 呼出先 5件 [`0059822c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059822c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0043fb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043f/0043faec.md#insn-0043fb1c) · [`0043fb2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043f/0043faec.md#insn-0043fb2c) · [`0043fb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043f/0043faec.md#insn-0043fb60)
- 新版 [`0043fb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fafc.md#insn-0043fb2c) · [`0043fb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fafc.md#insn-0043fb3c) · [`0043fb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fafc.md#insn-0043fb70)

~~~diff
- 0043fb1c ["INT_ADD", "register:40f0:8", ["const:43fb1c:8", "const:4:8"]]
- 0043fb1c ["CALL", null, ["callee:0059822c:8"]]
+ 0043fb2c ["INT_ADD", "register:40f0:8", ["const:43fb2c:8", "const:4:8"]]
+ 0043fb2c ["CALL", null, ["callee:0059822c:8"]]
- 0043fb1c bytes c0610594
+ 0043fb2c bytes c0610594
- 0043fb2c ["INT_ADD", "register:40f0:8", ["const:43fb2c:8", "const:4:8"]]
- 0043fb2c ["CALL", null, ["callee:00c591e0:8"]]
+ 0043fb3c ["INT_ADD", "register:40f0:8", ["const:43fb3c:8", "const:4:8"]]
+ 0043fb3c ["CALL", null, ["callee:00c591e0:8"]]
- 0043fb2c bytes 09652094
+ 0043fb3c bytes a9652094
- 0043fb60 ["COPY", "register:0:8", ["register:4040:8"]]
- 0043fb60 ["INT_ADD", "register:40f0:8", ["const:43fb60:8", "const:4:8"]]
- 0043fb60 ["CALLIND", null, ["register:0:8"]]
+ 0043fb70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0043fb70 ["INT_ADD", "register:40f0:8", ["const:43fb70:8", "const:4:8"]]
+ 0043fb70 ["CALLIND", null, ["register:0:8"]]
- 0043fb60 bytes 00013fd6
+ 0043fb70 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89bdecd656474b3f762363bc99cdf5d7"></a>

### [`00440dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440dfc.md) → [`00440e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440e0c.md) FUN_00440e0c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00440e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440dfc.md#insn-00440e20) · [`00440e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440dfc.md#insn-00440e30) · [`00440e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440dfc.md#insn-00440e40)
- 新版 [`00440e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440e0c.md#insn-00440e30) · [`00440e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440e0c.md#insn-00440e40) · [`00440e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440e0c.md#insn-00440e50)

~~~diff
- 00440e20 ["INT_ADD", "register:40f0:8", ["const:440e20:8", "const:4:8"]]
- 00440e20 ["CALL", null, ["callee:00c591e0:8"]]
+ 00440e30 ["INT_ADD", "register:40f0:8", ["const:440e30:8", "const:4:8"]]
+ 00440e30 ["CALL", null, ["callee:00c591e0:8"]]
- 00440e20 bytes 4c602094
+ 00440e30 bytes ec602094
- 00440e30 ["INT_ADD", "register:40f0:8", ["const:440e30:8", "const:4:8"]]
- 00440e30 ["CALL", null, ["callee:00c591e0:8"]]
+ 00440e40 ["INT_ADD", "register:40f0:8", ["const:440e40:8", "const:4:8"]]
+ 00440e40 ["CALL", null, ["callee:00c591e0:8"]]
- 00440e30 bytes 48602094
+ 00440e40 bytes e8602094
- 00440e40 ["INT_ADD", "register:40f0:8", ["const:440e40:8", "const:4:8"]]
- 00440e40 ["CALL", null, ["callee:00c591e0:8"]]
+ 00440e50 ["INT_ADD", "register:40f0:8", ["const:440e50:8", "const:4:8"]]
+ 00440e50 ["CALL", null, ["callee:00c591e0:8"]]
- 00440e40 bytes 44602094
+ 00440e50 bytes e4602094
~~~


<a id="compare-72f938d3ba02c0acc38b9659f2eb7dec"></a>

### [`00440e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440e60.md) → [`00440e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440e70.md) FUN_00440e70

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 19件 [`00482e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00482/00482e6c.md) [`004c3e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3e9c.md) [`004fdcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fdcdc.md) [`0064b598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064b/0064b598.md) [`0064f0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064f/0064f0a8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 19件 [`00482e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482e7c.md) [`004c3eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md) [`004fdcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md) [`0064b5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064b/0064b5a8.md) [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00440eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440e60.md#insn-00440eac)
- 新版 [`00440ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440e70.md#insn-00440ebc)

~~~diff
- 00440eac ["INT_ADD", "register:40f0:8", ["const:440eac:8", "const:4:8"]]
- 00440eac ["CALL", null, ["callee:00c591e0:8"]]
+ 00440ebc ["INT_ADD", "register:40f0:8", ["const:440ebc:8", "const:4:8"]]
+ 00440ebc ["CALL", null, ["callee:00c591e0:8"]]
- 00440eac bytes 29602094
+ 00440ebc bytes c9602094
~~~


<a id="compare-c91b1d3c0d3efb97714d985bbf4f433d"></a>

### [`00440f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md) → [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) FUN_00440fac

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 22件 [`005179b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00517/005179b0.md) [`0051a160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051a/0051a160.md) [`0051c3c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051c/0051c3c8.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md) · 呼出先 2件 [`00c590b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590b0.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md)
- 新版 呼出元 22件 [`005179c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005179c0.md) [`0051a170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a170.md) [`0051c3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051c3d8.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59340.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00440fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md#insn-00440fa4) · [`00440fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md#insn-00440fa8)
- 新版 [`00440fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md#insn-00440fb4) · [`00440fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md#insn-00440fb8)

~~~diff
- 00440fa4 ["INT_ADD", "register:40f0:8", ["const:440fa4:8", "const:4:8"]]
- 00440fa4 ["CALL", null, ["callee:00c59340:8"]]
+ 00440fb4 ["INT_ADD", "register:40f0:8", ["const:440fb4:8", "const:4:8"]]
+ 00440fb4 ["CALL", null, ["callee:00c59340:8"]]
- 00440fa4 bytes 43602094
+ 00440fb4 bytes e3602094
- 00440fa8 ["INT_ADD", "register:40f0:8", ["const:440fa8:8", "const:4:8"]]
- 00440fa8 ["CALL", null, ["callee:00c59350:8"]]
+ 00440fb8 ["INT_ADD", "register:40f0:8", ["const:440fb8:8", "const:4:8"]]
+ 00440fb8 ["CALL", null, ["callee:00c59350:8"]]
- 00440fa8 bytes 46602094
+ 00440fb8 bytes e6602094
~~~


<a id="compare-4913bd9d71676f77d5d13573c5b6a339"></a>

### [`00440fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440fac.md) → [`00440fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fbc.md) FUN_00440fbc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0043dadc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043dadc.md) · 呼出先 7件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004412bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412bc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0043daec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043daec.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00441054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440fac.md#insn-00441054) · [`00441110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440fac.md#insn-00441110) · [`00441168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440fac.md#insn-00441168)
- 新版 [`00441064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fbc.md#insn-00441064) · [`00441120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fbc.md#insn-00441120) · [`00441178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fbc.md#insn-00441178)

~~~diff
- 00441054 ["INT_ADD", "register:40f0:8", ["const:441054:8", "const:4:8"]]
- 00441054 ["CALL", null, ["callee:00c591c0:8"]]
+ 00441064 ["INT_ADD", "register:40f0:8", ["const:441064:8", "const:4:8"]]
+ 00441064 ["CALL", null, ["callee:00c591c0:8"]]
- 00441054 bytes b75f2094
+ 00441064 bytes 57602094
- 00441110 ["INT_ADD", "register:40f0:8", ["const:441110:8", "const:4:8"]]
- 00441110 ["CALL", null, ["callee:00c591c0:8"]]
+ 00441120 ["INT_ADD", "register:40f0:8", ["const:441120:8", "const:4:8"]]
+ 00441120 ["CALL", null, ["callee:00c591c0:8"]]
- 00441110 bytes 885f2094
+ 00441120 bytes 28602094
- 00441168 ["INT_ADD", "register:40f0:8", ["const:441168:8", "const:4:8"]]
- 00441168 ["CALL", null, ["callee:00c59330:8"]]
+ 00441178 ["INT_ADD", "register:40f0:8", ["const:441178:8", "const:4:8"]]
+ 00441178 ["CALL", null, ["callee:00c59330:8"]]
- 00441168 bytes ce5f2094
+ 00441178 bytes 6e602094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a409e88745b73400a6ad67ddd13ee57d"></a>

### [`00441254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441254.md) → [`00441264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441264.md) FUN_00441264

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004412a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441254.md#insn-004412a4)
- 新版 [`004412b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441264.md#insn-004412b4)

~~~diff
- 004412a4 ["INT_ADD", "register:40f0:8", ["const:4412a4:8", "const:4:8"]]
- 004412a4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004412b4 ["INT_ADD", "register:40f0:8", ["const:4412b4:8", "const:4:8"]]
+ 004412b4 ["CALL", null, ["callee:00c591e0:8"]]
- 004412a4 bytes 2b5f2094
+ 004412b4 bytes cb5f2094
~~~


<a id="compare-a1f8d26cc2fb3b7c6e36bd8a46367cdd"></a>

### [`004412d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412d0.md) → [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) FUN_004412e0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 116件 [`0043df04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043df04.md) [`00441618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441618.md) [`00442274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442274.md) [`00447120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447120.md) [`00447a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447a54.md) · 呼出先 3件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 116件 [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`00441628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441628.md) [`00442284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442284.md) [`00447130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447130.md) [`00447a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447a64.md) · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044136c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412d0.md#insn-0044136c) · [`004413a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412d0.md#insn-004413a0) · [`004413c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412d0.md#insn-004413c0)
- 新版 [`0044137c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md#insn-0044137c) · [`004413b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md#insn-004413b0) · [`004413d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md#insn-004413d0)

~~~diff
- 0044136c ["INT_ADD", "register:40f0:8", ["const:44136c:8", "const:4:8"]]
- 0044136c ["CALL", null, ["callee:00c591c0:8"]]
+ 0044137c ["INT_ADD", "register:40f0:8", ["const:44137c:8", "const:4:8"]]
+ 0044137c ["CALL", null, ["callee:00c591c0:8"]]
- 0044136c bytes f15e2094
+ 0044137c bytes 915f2094
- 004413a0 ["INT_ADD", "register:40f0:8", ["const:4413a0:8", "const:4:8"]]
- 004413a0 ["CALL", null, ["callee:00c59270:8"]]
+ 004413b0 ["INT_ADD", "register:40f0:8", ["const:4413b0:8", "const:4:8"]]
+ 004413b0 ["CALL", null, ["callee:00c59270:8"]]
- 004413a0 bytes 105f2094
+ 004413b0 bytes b05f2094
- 004413c0 ["INT_ADD", "register:40f0:8", ["const:4413c0:8", "const:4:8"]]
- 004413c0 ["CALL", null, ["callee:00c59270:8"]]
+ 004413d0 ["INT_ADD", "register:40f0:8", ["const:4413d0:8", "const:4:8"]]
+ 004413d0 ["CALL", null, ["callee:00c59270:8"]]
- 004413c0 bytes 085f2094
+ 004413d0 bytes a85f2094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7c35213d283a6b60f1d47e004129886"></a>

### [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) → [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) FUN_004413fc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 119件 [`0043c5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c5b8.md) [`0043fc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043f/0043fc7c.md) [`004506bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/004506bc.md) [`0045a350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a350.md) [`0045aad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aad0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 119件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0043fc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fc8c.md) [`004506cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004506cc.md) [`0045a360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a360.md) [`0045aae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aae0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00441458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md#insn-00441458) · [`004414b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md#insn-004414b4)
- 新版 [`00441468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md#insn-00441468) · [`004414c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md#insn-004414c4)

~~~diff
- 00441458 ["INT_ADD", "register:40f0:8", ["const:441458:8", "const:4:8"]]
- 00441458 ["CALL", null, ["callee:00c59380:8"]]
+ 00441468 ["INT_ADD", "register:40f0:8", ["const:441468:8", "const:4:8"]]
+ 00441468 ["CALL", null, ["callee:00c59380:8"]]
- 00441458 bytes 265f2094
+ 00441468 bytes c65f2094
- 004414b4 ["INT_ADD", "register:40f0:8", ["const:4414b4:8", "const:4:8"]]
- 004414b4 ["CALL", null, ["callee:00c59380:8"]]
+ 004414c4 ["INT_ADD", "register:40f0:8", ["const:4414c4:8", "const:4:8"]]
+ 004414c4 ["CALL", null, ["callee:00c59380:8"]]
- 004414b4 bytes 0f5f2094
+ 004414c4 bytes af5f2094
~~~


<a id="compare-05666f5d52f59165cbccecfff966a9c8"></a>

### [`004414f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004414f0.md) → [`00441500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441500.md) FUN_00441500

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0043eb88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043eb88.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00441618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441618.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0043eb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043eb98.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441628.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00441544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004414f0.md#insn-00441544) · [`00441558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004414f0.md#insn-00441558) · [`00441588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004414f0.md#insn-00441588)
- 新版 [`00441554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441500.md#insn-00441554) · [`00441568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441500.md#insn-00441568) · [`00441598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441500.md#insn-00441598)

~~~diff
- 00441544 ["INT_ADD", "register:40f0:8", ["const:441544:8", "const:4:8"]]
- 00441544 ["CALL", null, ["callee:0043be90:8"]]
+ 00441554 ["INT_ADD", "register:40f0:8", ["const:441554:8", "const:4:8"]]
+ 00441554 ["CALL", null, ["callee:0043be90:8"]]
- 00441544 bytes 4feaff97
+ 00441554 bytes 4feaff97
- 00441558 ["INT_ADD", "register:40f0:8", ["const:441558:8", "const:4:8"]]
- 00441558 ["CALL", null, ["callee:0043be90:8"]]
+ 00441568 ["INT_ADD", "register:40f0:8", ["const:441568:8", "const:4:8"]]
+ 00441568 ["CALL", null, ["callee:0043be90:8"]]
- 00441558 bytes 4aeaff97
+ 00441568 bytes 4aeaff97
- 00441588 ["INT_ADD", "register:40f0:8", ["const:441588:8", "const:4:8"]]
- 00441588 ["CALL", null, ["callee:00441628:8"]]
+ 00441598 ["INT_ADD", "register:40f0:8", ["const:441598:8", "const:4:8"]]
+ 00441598 ["CALL", null, ["callee:00441628:8"]]
- 00441588 bytes 24000094
+ 00441598 bytes 24000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa5d8e4beee06707da94a24289792c3c"></a>

### [`0044204c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/0044204c.md) → [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md) FUN_0044205c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 95件 [`00441618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441618.md) [`00442274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442274.md) [`00447120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447120.md) [`00447a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447a54.md) [`00448254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00448/00448254.md) · 呼出先 3件 [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 95件 [`00441628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441628.md) [`00442284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442284.md) [`00447130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447130.md) [`00447a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447a64.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) · 呼出先 3件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00442084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/0044204c.md#insn-00442084) · [`004420f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/0044204c.md#insn-004420f0) · [`00442104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/0044204c.md#insn-00442104)
- 新版 [`00442094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md#insn-00442094) · [`00442100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md#insn-00442100) · [`00442114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md#insn-00442114)

~~~diff
- 00442084 ["INT_ADD", "register:40f0:8", ["const:442084:8", "const:4:8"]]
- 00442084 ["CALL", null, ["callee:00c59310:8"]]
+ 00442094 ["INT_ADD", "register:40f0:8", ["const:442094:8", "const:4:8"]]
+ 00442094 ["CALL", null, ["callee:00c59310:8"]]
- 00442084 bytes ff5b2094
+ 00442094 bytes 9f5c2094
- 004420f0 ["INT_ADD", "register:40f0:8", ["const:4420f0:8", "const:4:8"]]
- 004420f0 ["CALL", null, ["callee:00c59300:8"]]
+ 00442100 ["INT_ADD", "register:40f0:8", ["const:442100:8", "const:4:8"]]
+ 00442100 ["CALL", null, ["callee:00c59300:8"]]
- 004420f0 bytes e05b2094
+ 00442100 bytes 805c2094
- 00442104 ["INT_ADD", "register:40f0:8", ["const:442104:8", "const:4:8"]]
- 00442104 ["CALL", null, ["callee:00c59380:8"]]
+ 00442114 ["INT_ADD", "register:40f0:8", ["const:442114:8", "const:4:8"]]
+ 00442114 ["CALL", null, ["callee:00c59380:8"]]
- 00442104 bytes fb5b2094
+ 00442114 bytes 9b5c2094
~~~


<a id="compare-6304d8fd540fb0c8fcdac8c1551c4833"></a>

### [`00442120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442120.md) → [`00442130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442130.md) FUN_00442130

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 96件 [`00441618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441618.md) [`00442274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442274.md) [`00447120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447120.md) [`00447a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447a54.md) [`00448254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00448/00448254.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 96件 [`00441628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441628.md) [`00442284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442284.md) [`00447130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447130.md) [`00447a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447a64.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004421a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442120.md#insn-004421a8) · [`004421c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442120.md#insn-004421c8) · [`004421e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442120.md#insn-004421e8)
- 新版 [`004421b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442130.md#insn-004421b8) · [`004421d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442130.md#insn-004421d8) · [`004421f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442130.md#insn-004421f8)

~~~diff
- 004421a8 ["INT_ADD", "register:40f0:8", ["const:4421a8:8", "const:4:8"]]
- 004421a8 ["CALL", null, ["callee:00c591c0:8"]]
+ 004421b8 ["INT_ADD", "register:40f0:8", ["const:4421b8:8", "const:4:8"]]
+ 004421b8 ["CALL", null, ["callee:00c591c0:8"]]
- 004421a8 bytes 625b2094
+ 004421b8 bytes 025c2094
- 004421c8 ["INT_ADD", "register:40f0:8", ["const:4421c8:8", "const:4:8"]]
- 004421c8 ["CALL", null, ["callee:00c59270:8"]]
+ 004421d8 ["INT_ADD", "register:40f0:8", ["const:4421d8:8", "const:4:8"]]
+ 004421d8 ["CALL", null, ["callee:00c59270:8"]]
- 004421c8 bytes 865b2094
+ 004421d8 bytes 265c2094
- 004421e8 ["INT_ADD", "register:40f0:8", ["const:4421e8:8", "const:4:8"]]
- 004421e8 ["CALL", null, ["callee:00442c8c:8"]]
+ 004421f8 ["INT_ADD", "register:40f0:8", ["const:4421f8:8", "const:4:8"]]
+ 004421f8 ["CALL", null, ["callee:00442c8c:8"]]
- 004421e8 bytes a5020094
+ 004421f8 bytes a5020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36b84fb83435148433d771e673d5437e"></a>

### [`004421f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/004421f4.md) → [`00442204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442204.md) FUN_00442204

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 108件 [`00441618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441618.md) [`00442274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442274.md) [`00447120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447120.md) [`00447a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447a54.md) [`00448254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00448/00448254.md) · 呼出先 3件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 108件 [`00441628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441628.md) [`00442284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442284.md) [`00447130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447130.md) [`00447a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447a64.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) · 呼出先 3件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044220c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/004421f4.md#insn-0044220c) · [`00442248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/004421f4.md#insn-00442248) · [`0044226c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/004421f4.md#insn-0044226c)
- 新版 [`0044221c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442204.md#insn-0044221c) · [`00442258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442204.md#insn-00442258) · [`0044227c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442204.md#insn-0044227c)

~~~diff
- 0044220c ["INT_ADD", "register:40f0:8", ["const:44220c:8", "const:4:8"]]
- 0044220c ["CALL", null, ["callee:00c59310:8"]]
+ 0044221c ["INT_ADD", "register:40f0:8", ["const:44221c:8", "const:4:8"]]
+ 0044221c ["CALL", null, ["callee:00c59310:8"]]
- 0044220c bytes 9d5b2094
+ 0044221c bytes 3d5c2094
- 00442248 ["INT_ADD", "register:40f0:8", ["const:442248:8", "const:4:8"]]
- 00442248 ["CALL", null, ["callee:00c59380:8"]]
+ 00442258 ["INT_ADD", "register:40f0:8", ["const:442258:8", "const:4:8"]]
+ 00442258 ["CALL", null, ["callee:00c59380:8"]]
- 00442248 bytes aa5b2094
+ 00442258 bytes 4a5c2094
- 0044226c ["INT_ADD", "register:40f0:8", ["const:44226c:8", "const:4:8"]]
- 0044226c ["CALL", null, ["callee:00442c8c:8"]]
+ 0044227c ["INT_ADD", "register:40f0:8", ["const:44227c:8", "const:4:8"]]
+ 0044227c ["CALL", null, ["callee:00442c8c:8"]]
- 0044226c bytes 84020094
+ 0044227c bytes 84020094
~~~


<a id="compare-3d6ae793640086858b100e3e168138fc"></a>

### [`00442b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442b54.md) → [`00442b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442b64.md) FUN_00442b64

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 95件 [`00441618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441618.md) [`00442274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442274.md) [`00447120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447120.md) [`00447a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447a54.md) [`00448254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00448/00448254.md) · 呼出先 2件 [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 95件 [`00441628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441628.md) [`00442284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442284.md) [`00447130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447130.md) [`00447a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447a64.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) · 呼出先 2件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00442b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442b54.md#insn-00442b8c) · [`00442bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442b54.md#insn-00442bb0)
- 新版 [`00442b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442b64.md#insn-00442b9c) · [`00442bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442b64.md#insn-00442bc0)

~~~diff
- 00442b8c ["INT_ADD", "register:40f0:8", ["const:442b8c:8", "const:4:8"]]
- 00442b8c ["CALL", null, ["callee:00c59310:8"]]
+ 00442b9c ["INT_ADD", "register:40f0:8", ["const:442b9c:8", "const:4:8"]]
+ 00442b9c ["CALL", null, ["callee:00c59310:8"]]
- 00442b8c bytes 3d592094
+ 00442b9c bytes dd592094
- 00442bb0 ["INT_ADD", "register:40f0:8", ["const:442bb0:8", "const:4:8"]]
- 00442bb0 ["CALL", null, ["callee:00c59300:8"]]
+ 00442bc0 ["INT_ADD", "register:40f0:8", ["const:442bc0:8", "const:4:8"]]
+ 00442bc0 ["CALL", null, ["callee:00c59300:8"]]
- 00442bb0 bytes 30592094
+ 00442bc0 bytes d0592094
~~~


<a id="compare-bf0015841e188e616708928f6d48ad82"></a>

### [`00442be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442be4.md) → [`00442bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442bf4.md) FUN_00442bf4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 95件 [`00441618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441618.md) [`00442274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442274.md) [`00447120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447120.md) [`00447a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447a54.md) [`00448254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00448/00448254.md) · 呼出先 3件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 95件 [`00441628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441628.md) [`00442284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442284.md) [`00447130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447130.md) [`00447a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447a64.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00442c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442be4.md#insn-00442c3c) · [`00442c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442be4.md#insn-00442c5c) · [`00442c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442be4.md#insn-00442c78)
- 新版 [`00442c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442bf4.md#insn-00442c4c) · [`00442c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442bf4.md#insn-00442c6c) · [`00442c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442bf4.md#insn-00442c88)

~~~diff
- 00442c3c ["INT_ADD", "register:40f0:8", ["const:442c3c:8", "const:4:8"]]
- 00442c3c ["CALL", null, ["callee:00c591c0:8"]]
+ 00442c4c ["INT_ADD", "register:40f0:8", ["const:442c4c:8", "const:4:8"]]
+ 00442c4c ["CALL", null, ["callee:00c591c0:8"]]
- 00442c3c bytes bd582094
+ 00442c4c bytes 5d592094
- 00442c5c ["INT_ADD", "register:40f0:8", ["const:442c5c:8", "const:4:8"]]
- 00442c5c ["CALL", null, ["callee:00c593c0:8"]]
+ 00442c6c ["INT_ADD", "register:40f0:8", ["const:442c6c:8", "const:4:8"]]
+ 00442c6c ["CALL", null, ["callee:00c593c0:8"]]
- 00442c5c bytes 35592094
+ 00442c6c bytes d5592094
- 00442c78 ["INT_ADD", "register:40f0:8", ["const:442c78:8", "const:4:8"]]
- 00442c78 ["CALL", null, ["callee:0043bad4:8"]]
+ 00442c88 ["INT_ADD", "register:40f0:8", ["const:442c88:8", "const:4:8"]]
+ 00442c88 ["CALL", null, ["callee:0043bad4:8"]]
- 00442c78 bytes 93e3ff97
+ 00442c88 bytes 93e3ff97
~~~


<a id="compare-fcf520cb15348baf9f763d647f31a974"></a>

### [`00442d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442d10.md) → [`00442d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442d20.md) FUN_00442d20

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 12件 [`00442274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442274.md) [`00448254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00448/00448254.md) [`0044a618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044a/0044a618.md) [`004744f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/004744f8.md) [`004867b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00486/004867b8.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00442e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442e98.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 12件 [`00442284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442284.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0044a628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044a/0044a628.md) [`00474508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474508.md) [`004867c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00486/004867c8.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00442ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ea8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00442d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442d10.md#insn-00442d7c) · [`00442d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442d10.md#insn-00442d90) · [`00442db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442d10.md#insn-00442db8)
- 新版 [`00442d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442d20.md#insn-00442d8c) · [`00442da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442d20.md#insn-00442da0) · [`00442dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442d20.md#insn-00442dc8)

~~~diff
- 00442d7c ["INT_ADD", "register:40f0:8", ["const:442d7c:8", "const:4:8"]]
- 00442d7c ["CALL", null, ["callee:0043be90:8"]]
+ 00442d8c ["INT_ADD", "register:40f0:8", ["const:442d8c:8", "const:4:8"]]
+ 00442d8c ["CALL", null, ["callee:0043be90:8"]]
- 00442d7c bytes 41e4ff97
+ 00442d8c bytes 41e4ff97
- 00442d90 ["INT_ADD", "register:40f0:8", ["const:442d90:8", "const:4:8"]]
- 00442d90 ["CALL", null, ["callee:00442ea8:8"]]
+ 00442da0 ["INT_ADD", "register:40f0:8", ["const:442da0:8", "const:4:8"]]
+ 00442da0 ["CALL", null, ["callee:00442ea8:8"]]
- 00442d90 bytes 42000094
+ 00442da0 bytes 42000094
- 00442db8 ["INT_ADD", "register:40f0:8", ["const:442db8:8", "const:4:8"]]
- 00442db8 ["CALL", null, ["callee:0043be90:8"]]
+ 00442dc8 ["INT_ADD", "register:40f0:8", ["const:442dc8:8", "const:4:8"]]
+ 00442dc8 ["CALL", null, ["callee:0043be90:8"]]
- 00442db8 bytes 32e4ff97
+ 00442dc8 bytes 32e4ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2561975643efe7ca9dfc05b7c1e4bcb1"></a>

### [`00442e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442e98.md) → [`00442ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ea8.md) FUN_00442ea8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 29件 [`00442d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442d10.md) [`00476eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/00476eb0.md) [`0047a4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a4e0.md) [`006ffa48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ff/006ffa48.md) [`0074fae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0074f/0074fae4.md) · 呼出先 3件 [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c59110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59110.md)
- 新版 呼出元 28件 [`00442d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442d20.md) [`00476ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476ec0.md) [`0047a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a4f0.md) [`006ffa54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ffa54.md) [`0074faf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074f/0074faf0.md) · 呼出先 3件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c593a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00442f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442e98.md#insn-00442f28) · [`00442f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442e98.md#insn-00442f3c) · [`00442fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442e98.md#insn-00442fd0)
- 新版 [`00442f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ea8.md#insn-00442f38) · [`00442f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ea8.md#insn-00442f4c) · [`00442fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ea8.md#insn-00442fe0)

~~~diff
- 00442f28 ["INT_ADD", "register:40f0:8", ["const:442f28:8", "const:4:8"]]
- 00442f28 ["CALL", null, ["callee:00c59300:8"]]
+ 00442f38 ["INT_ADD", "register:40f0:8", ["const:442f38:8", "const:4:8"]]
+ 00442f38 ["CALL", null, ["callee:00c59300:8"]]
- 00442f28 bytes 52582094
+ 00442f38 bytes f2582094
- 00442f3c ["INT_ADD", "register:40f0:8", ["const:442f3c:8", "const:4:8"]]
- 00442f3c ["CALL", null, ["callee:00c59380:8"]]
+ 00442f4c ["INT_ADD", "register:40f0:8", ["const:442f4c:8", "const:4:8"]]
+ 00442f4c ["CALL", null, ["callee:00c59380:8"]]
- 00442f3c bytes 6d582094
+ 00442f4c bytes 0d592094
- 00442fd0 ["INT_ADD", "register:40f0:8", ["const:442fd0:8", "const:4:8"]]
- 00442fd0 ["CALL", null, ["callee:00c593a0:8"]]
+ 00442fe0 ["INT_ADD", "register:40f0:8", ["const:442fe0:8", "const:4:8"]]
+ 00442fe0 ["CALL", null, ["callee:00c593a0:8"]]
- 00442fd0 bytes 50582094
+ 00442fe0 bytes f0582094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4af5f1814b0d9bde30b2856bab92926"></a>

### [`0044313c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/0044313c.md) → [`0044314c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/0044314c.md) FUN_0044314c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0043ed3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043ed3c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0043ed4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ed4c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00443178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/0044313c.md#insn-00443178) · [`0044319c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/0044313c.md#insn-0044319c) · [`004431ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/0044313c.md#insn-004431ac)
- 新版 [`00443188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/0044314c.md#insn-00443188) · [`004431ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/0044314c.md#insn-004431ac) · [`004431bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/0044314c.md#insn-004431bc)

~~~diff
- 00443178 ["INT_ADD", "register:40f0:8", ["const:443178:8", "const:4:8"]]
- 00443178 ["CALL", null, ["callee:00c591e0:8"]]
+ 00443188 ["INT_ADD", "register:40f0:8", ["const:443188:8", "const:4:8"]]
+ 00443188 ["CALL", null, ["callee:00c591e0:8"]]
- 00443178 bytes 76572094
+ 00443188 bytes 16582094
- 0044319c ["INT_ADD", "register:40f0:8", ["const:44319c:8", "const:4:8"]]
- 0044319c ["CALL", null, ["callee:00c591e0:8"]]
+ 004431ac ["INT_ADD", "register:40f0:8", ["const:4431ac:8", "const:4:8"]]
+ 004431ac ["CALL", null, ["callee:00c591e0:8"]]
- 0044319c bytes 6d572094
+ 004431ac bytes 0d582094
- 004431ac ["INT_ADD", "register:40f0:8", ["const:4431ac:8", "const:4:8"]]
- 004431ac ["CALL", null, ["callee:00c591e0:8"]]
+ 004431bc ["INT_ADD", "register:40f0:8", ["const:4431bc:8", "const:4:8"]]
+ 004431bc ["CALL", null, ["callee:00c591e0:8"]]
- 004431ac bytes 69572094
+ 004431bc bytes 09582094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c3c2bd1c5912fe390385cf3be87ee5f"></a>

### [`004432d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004432d8.md) → [`004432e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/004432e8.md) FUN_004432e8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044330c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004432d8.md#insn-0044330c) · [`00443324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004432d8.md#insn-00443324) · [`00443338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004432d8.md#insn-00443338)
- 新版 [`0044331c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/004432e8.md#insn-0044331c) · [`00443334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/004432e8.md#insn-00443334) · [`00443348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/004432e8.md#insn-00443348)

~~~diff
- 0044330c ["INT_ADD", "register:40f0:8", ["const:44330c:8", "const:4:8"]]
- 0044330c ["CALL", null, ["callee:00c54ff0:8"]]
+ 0044331c ["INT_ADD", "register:40f0:8", ["const:44331c:8", "const:4:8"]]
+ 0044331c ["CALL", null, ["callee:00c54ff0:8"]]
- 0044330c bytes 95462094
+ 0044331c bytes 35472094
- 00443324 ["COPY", "register:0:8", ["register:4040:8"]]
- 00443324 ["INT_ADD", "register:40f0:8", ["const:443324:8", "const:4:8"]]
- 00443324 ["CALLIND", null, ["register:0:8"]]
+ 00443334 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00443334 ["INT_ADD", "register:40f0:8", ["const:443334:8", "const:4:8"]]
+ 00443334 ["CALLIND", null, ["register:0:8"]]
- 00443324 bytes 00013fd6
+ 00443334 bytes 00013fd6
- 00443338 ["INT_ADD", "register:40f0:8", ["const:443338:8", "const:4:8"]]
- 00443338 ["CALL", null, ["callee:00c55020:8"]]
+ 00443348 ["INT_ADD", "register:40f0:8", ["const:443348:8", "const:4:8"]]
+ 00443348 ["CALL", null, ["callee:00c55020:8"]]
- 00443338 bytes 96462094
+ 00443348 bytes 36472094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d69552820d0eb3585b49703757028182"></a>

### [`00443420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/00443420.md) → [`00443430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/00443430.md) FUN_00443430

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043c5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c5b8.md) [`0043d914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043d914.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0043d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043d924.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044344c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/00443420.md#insn-0044344c) · [`00443460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/00443420.md#insn-00443460) · [`00443468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/00443420.md#insn-00443468)
- 新版 [`0044345c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/00443430.md#insn-0044345c) · [`00443470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/00443430.md#insn-00443470) · [`00443478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/00443430.md#insn-00443478)

~~~diff
- 0044344c ["INT_ADD", "register:40f0:8", ["const:44344c:8", "const:4:8"]]
- 0044344c ["CALL", null, ["callee:00c55020:8"]]
+ 0044345c ["INT_ADD", "register:40f0:8", ["const:44345c:8", "const:4:8"]]
+ 0044345c ["CALL", null, ["callee:00c55020:8"]]
- 0044344c bytes 51462094
+ 0044345c bytes f1462094
- 00443460 ["COPY", "register:0:8", ["register:4040:8"]]
- 00443460 ["INT_ADD", "register:40f0:8", ["const:443460:8", "const:4:8"]]
- 00443460 ["CALLIND", null, ["register:0:8"]]
+ 00443470 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00443470 ["INT_ADD", "register:40f0:8", ["const:443470:8", "const:4:8"]]
+ 00443470 ["CALLIND", null, ["register:0:8"]]
- 00443460 bytes 00013fd6
+ 00443470 bytes 00013fd6
- 00443468 ["INT_ADD", "register:40f0:8", ["const:443468:8", "const:4:8"]]
- 00443468 ["CALL", null, ["callee:00c591b0:8"]]
+ 00443478 ["INT_ADD", "register:40f0:8", ["const:443478:8", "const:4:8"]]
+ 00443478 ["CALL", null, ["callee:00c591b0:8"]]
- 00443468 bytes ae562094
+ 00443478 bytes 4e572094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eec1ed762567e19a2222e5f48294af99"></a>

### [`004435ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004435ac.md) → [`004435bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/004435bc.md) FUN_004435bc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004435e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004435ac.md#insn-004435e0) · [`004435f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004435ac.md#insn-004435f8) · [`0044360c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004435ac.md#insn-0044360c)
- 新版 [`004435f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/004435bc.md#insn-004435f0) · [`00443608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/004435bc.md#insn-00443608) · [`0044361c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/004435bc.md#insn-0044361c)

~~~diff
- 004435e0 ["INT_ADD", "register:40f0:8", ["const:4435e0:8", "const:4:8"]]
- 004435e0 ["CALL", null, ["callee:00c54ff0:8"]]
+ 004435f0 ["INT_ADD", "register:40f0:8", ["const:4435f0:8", "const:4:8"]]
+ 004435f0 ["CALL", null, ["callee:00c54ff0:8"]]
- 004435e0 bytes e0452094
+ 004435f0 bytes 80462094
- 004435f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004435f8 ["INT_ADD", "register:40f0:8", ["const:4435f8:8", "const:4:8"]]
- 004435f8 ["CALLIND", null, ["register:0:8"]]
+ 00443608 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00443608 ["INT_ADD", "register:40f0:8", ["const:443608:8", "const:4:8"]]
+ 00443608 ["CALLIND", null, ["register:0:8"]]
- 004435f8 bytes 00013fd6
+ 00443608 bytes 00013fd6
- 0044360c ["INT_ADD", "register:40f0:8", ["const:44360c:8", "const:4:8"]]
- 0044360c ["CALL", null, ["callee:00c55020:8"]]
+ 0044361c ["INT_ADD", "register:40f0:8", ["const:44361c:8", "const:4:8"]]
+ 0044361c ["CALL", null, ["callee:00c55020:8"]]
- 0044360c bytes e1452094
+ 0044361c bytes 81462094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f65aafc3fa8a7a2342ee0ca62101b33"></a>

### [`004436f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004436f8.md) → [`00443708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/00443708.md) FUN_00443708

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043c5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c5b8.md) [`0043d914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043d914.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0043d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043d924.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00443724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004436f8.md#insn-00443724) · [`00443738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004436f8.md#insn-00443738) · [`00443740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00443/004436f8.md#insn-00443740)
- 新版 [`00443734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/00443708.md#insn-00443734) · [`00443748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/00443708.md#insn-00443748) · [`00443750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00443/00443708.md#insn-00443750)

~~~diff
- 00443724 ["INT_ADD", "register:40f0:8", ["const:443724:8", "const:4:8"]]
- 00443724 ["CALL", null, ["callee:00c55020:8"]]
+ 00443734 ["INT_ADD", "register:40f0:8", ["const:443734:8", "const:4:8"]]
+ 00443734 ["CALL", null, ["callee:00c55020:8"]]
- 00443724 bytes 9b452094
+ 00443734 bytes 3b462094
- 00443738 ["COPY", "register:0:8", ["register:4040:8"]]
- 00443738 ["INT_ADD", "register:40f0:8", ["const:443738:8", "const:4:8"]]
- 00443738 ["CALLIND", null, ["register:0:8"]]
+ 00443748 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00443748 ["INT_ADD", "register:40f0:8", ["const:443748:8", "const:4:8"]]
+ 00443748 ["CALLIND", null, ["register:0:8"]]
- 00443738 bytes 00013fd6
+ 00443748 bytes 00013fd6
- 00443740 ["INT_ADD", "register:40f0:8", ["const:443740:8", "const:4:8"]]
- 00443740 ["CALL", null, ["callee:00c591b0:8"]]
+ 00443750 ["INT_ADD", "register:40f0:8", ["const:443750:8", "const:4:8"]]
+ 00443750 ["CALL", null, ["callee:00c591b0:8"]]
- 00443740 bytes f8552094
+ 00443750 bytes 98562094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7f3d3ae19a3827fa1d2fc0d5d27f9e9"></a>

### [`00444974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00444/00444974.md) → [`00444984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/00444984.md) FUN_00444984

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 7件 [`004441ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00444/004441ac.md) [`00444440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00444/00444440.md) [`004444b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00444/004444b4.md) [`004447c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00444/004447c4.md) [`0044644c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/0044644c.md) · 呼出先 3件 [`0044afc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044a/0044afc8.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 7件 [`004441bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/004441bc.md) [`00444450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/00444450.md) [`004444c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/004444c4.md) [`004447d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/004447d4.md) [`0044645c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/0044645c.md) · 呼出先 3件 [`0044afd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044a/0044afd8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00444990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00444/00444974.md#insn-00444990) · [`004449a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00444/00444974.md#insn-004449a4) · [`004449c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00444/00444974.md#insn-004449c4)
- 新版 [`004449a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/00444984.md#insn-004449a0) · [`004449b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/00444984.md#insn-004449b4) · [`004449d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/00444984.md#insn-004449d4)

~~~diff
- 00444990 ["INT_ADD", "register:40f0:8", ["const:444990:8", "const:4:8"]]
- 00444990 ["CALL", null, ["callee:0044afd8:8"]]
+ 004449a0 ["INT_ADD", "register:40f0:8", ["const:4449a0:8", "const:4:8"]]
+ 004449a0 ["CALL", null, ["callee:0044afd8:8"]]
- 00444990 bytes 8e190094
+ 004449a0 bytes 8e190094
- 004449a4 ["INT_ADD", "register:40f0:8", ["const:4449a4:8", "const:4:8"]]
- 004449a4 ["CALL", null, ["callee:00c55020:8"]]
+ 004449b4 ["INT_ADD", "register:40f0:8", ["const:4449b4:8", "const:4:8"]]
+ 004449b4 ["CALL", null, ["callee:00c55020:8"]]
- 004449a4 bytes fb402094
+ 004449b4 bytes 9b412094
- 004449c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004449c4 ["INT_ADD", "register:40f0:8", ["const:4449c4:8", "const:4:8"]]
- 004449c4 ["CALLIND", null, ["register:0:8"]]
+ 004449d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004449d4 ["INT_ADD", "register:40f0:8", ["const:4449d4:8", "const:4:8"]]
+ 004449d4 ["CALLIND", null, ["register:0:8"]]
- 004449c4 bytes 00013fd6
+ 004449d4 bytes 00013fd6
~~~


<a id="compare-8ab7bb4a28ff8d0fd9f27d70e617f5c9"></a>

### [`00446890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446890.md) → [`004468a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/004468a0.md) FUN_004468a0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004468ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446890.md#insn-004468ac) · [`004468cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446890.md#insn-004468cc)
- 新版 [`004468bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/004468a0.md#insn-004468bc) · [`004468dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/004468a0.md#insn-004468dc)

~~~diff
- 004468ac ["INT_ADD", "register:40f0:8", ["const:4468ac:8", "const:4:8"]]
- 004468ac ["CALL", null, ["callee:00c55020:8"]]
+ 004468bc ["INT_ADD", "register:40f0:8", ["const:4468bc:8", "const:4:8"]]
+ 004468bc ["CALL", null, ["callee:00c55020:8"]]
- 004468ac bytes 39392094
+ 004468bc bytes d9392094
- 004468cc ["COPY", "register:0:8", ["register:4040:8"]]
- 004468cc ["INT_ADD", "register:40f0:8", ["const:4468cc:8", "const:4:8"]]
- 004468cc ["CALLIND", null, ["register:0:8"]]
+ 004468dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004468dc ["INT_ADD", "register:40f0:8", ["const:4468dc:8", "const:4:8"]]
+ 004468dc ["CALLIND", null, ["register:0:8"]]
- 004468cc bytes 00013fd6
+ 004468dc bytes 00013fd6
~~~


<a id="compare-825e6da5c97d6c70b693ce20fef1c2fa"></a>

### [`004468e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/004468e0.md) → [`004468f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/004468f0.md) FUN_004468f0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004504e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/004504e0.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`004504f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004504f0.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004468fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/004468e0.md#insn-004468fc) · [`0044691c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/004468e0.md#insn-0044691c)
- 新版 [`0044690c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/004468f0.md#insn-0044690c) · [`0044692c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/004468f0.md#insn-0044692c)

~~~diff
- 004468fc ["INT_ADD", "register:40f0:8", ["const:4468fc:8", "const:4:8"]]
- 004468fc ["CALL", null, ["callee:00c55020:8"]]
+ 0044690c ["INT_ADD", "register:40f0:8", ["const:44690c:8", "const:4:8"]]
+ 0044690c ["CALL", null, ["callee:00c55020:8"]]
- 004468fc bytes 25392094
+ 0044690c bytes c5392094
- 0044691c ["COPY", "register:0:8", ["register:4040:8"]]
- 0044691c ["INT_ADD", "register:40f0:8", ["const:44691c:8", "const:4:8"]]
- 0044691c ["CALLIND", null, ["register:0:8"]]
+ 0044692c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0044692c ["INT_ADD", "register:40f0:8", ["const:44692c:8", "const:4:8"]]
+ 0044692c ["CALLIND", null, ["register:0:8"]]
- 0044691c bytes 00013fd6
+ 0044692c bytes 00013fd6
~~~


<a id="compare-36837cd72a16626ad8db28fcac844c9e"></a>

### [`00446930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446930.md) → [`00446940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446940.md) FUN_00446940

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044694c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446930.md#insn-0044694c)
- 新版 [`0044695c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446940.md#insn-0044695c)

~~~diff
- 0044694c ["INT_ADD", "register:40f0:8", ["const:44694c:8", "const:4:8"]]
- 0044694c ["CALL", null, ["callee:00c591e0:8"]]
+ 0044695c ["INT_ADD", "register:40f0:8", ["const:44695c:8", "const:4:8"]]
+ 0044695c ["CALL", null, ["callee:00c591e0:8"]]
- 0044694c bytes 81492094
+ 0044695c bytes 214a2094
~~~


<a id="compare-06e01e7bd851c46beb940739b22b5dd7"></a>

### [`00446da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446da8.md) → [`00446db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446db8.md) FUN_00446db8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00878a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00878/00878a14.md) · 呼出先 2件 [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 1件 [`00878d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878d7c.md) · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00446db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446da8.md#insn-00446db8)
- 新版 [`00446dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446db8.md#insn-00446dc8)

~~~diff
- 00446db8 ["INT_ADD", "register:40f0:8", ["const:446db8:8", "const:4:8"]]
- 00446db8 ["CALL", null, ["callee:00c59410:8"]]
+ 00446dc8 ["INT_ADD", "register:40f0:8", ["const:446dc8:8", "const:4:8"]]
+ 00446dc8 ["CALL", null, ["callee:00c59410:8"]]
- 00446db8 bytes f2482094
+ 00446dc8 bytes 92492094
~~~


<a id="compare-b43a3b95360d2ff92e159b0031a38fab"></a>

### [`00446f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446f8c.md) → [`00446f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446f9c.md) FUN_00446f9c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00446e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446e88.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c591d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 1件 [`00446e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446e98.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00446fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446f8c.md#insn-00446fb4) · [`00446fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446f8c.md#insn-00446fc4) · [`00446fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446f8c.md#insn-00446fcc)
- 新版 [`00446fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446f9c.md#insn-00446fc4) · [`00446fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446f9c.md#insn-00446fd4) · [`00446fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446f9c.md#insn-00446fdc)

~~~diff
- 00446fb4 ["INT_ADD", "register:40f0:8", ["const:446fb4:8", "const:4:8"]]
- 00446fb4 ["CALL", null, ["callee:00c59460:8"]]
+ 00446fc4 ["INT_ADD", "register:40f0:8", ["const:446fc4:8", "const:4:8"]]
+ 00446fc4 ["CALL", null, ["callee:00c59460:8"]]
- 00446fb4 bytes 87482094
+ 00446fc4 bytes 27492094
- 00446fc4 ["INT_ADD", "register:40f0:8", ["const:446fc4:8", "const:4:8"]]
- 00446fc4 ["CALL", null, ["callee:00c59470:8"]]
+ 00446fd4 ["INT_ADD", "register:40f0:8", ["const:446fd4:8", "const:4:8"]]
+ 00446fd4 ["CALL", null, ["callee:00c59470:8"]]
- 00446fc4 bytes 87482094
+ 00446fd4 bytes 27492094
- 00446fcc ["COPY", "register:0:8", ["register:4040:8"]]
- 00446fcc ["INT_ADD", "register:40f0:8", ["const:446fcc:8", "const:4:8"]]
- 00446fcc ["CALLIND", null, ["register:0:8"]]
+ 00446fdc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00446fdc ["INT_ADD", "register:40f0:8", ["const:446fdc:8", "const:4:8"]]
+ 00446fdc ["CALLIND", null, ["register:0:8"]]
- 00446fcc bytes 00013fd6
+ 00446fdc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ac6fbe64421deda0fd4a505b02b2791"></a>

### [`00447044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447044.md) → [`00447054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447054.md) FUN_00447054

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044706c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447044.md#insn-0044706c) · [`00447074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447044.md#insn-00447074)
- 新版 [`0044707c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447054.md#insn-0044707c) · [`00447084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447054.md#insn-00447084)

~~~diff
- 0044706c ["INT_ADD", "register:40f0:8", ["const:44706c:8", "const:4:8"]]
- 0044706c ["CALL", null, ["callee:00c59480:8"]]
+ 0044707c ["INT_ADD", "register:40f0:8", ["const:44707c:8", "const:4:8"]]
+ 0044707c ["CALL", null, ["callee:00c59480:8"]]
- 0044706c bytes 61482094
+ 0044707c bytes 01492094
- 00447074 ["INT_ADD", "register:40f0:8", ["const:447074:8", "const:4:8"]]
- 00447074 ["CALL", null, ["callee:00c591e0:8"]]
+ 00447084 ["INT_ADD", "register:40f0:8", ["const:447084:8", "const:4:8"]]
+ 00447084 ["CALL", null, ["callee:00c591e0:8"]]
- 00447074 bytes b7472094
+ 00447084 bytes 57482094
~~~


<a id="compare-10a142466f97437974287c3fc247b6b3"></a>

### [`00447094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447094.md) → [`004470a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/004470a4.md) FUN_004470a4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004470b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/00447094.md#insn-004470b0)
- 新版 [`004470c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/004470a4.md#insn-004470c0)

~~~diff
- 004470b0 ["INT_ADD", "register:40f0:8", ["const:4470b0:8", "const:4:8"]]
- 004470b0 ["CALL", null, ["callee:00c59480:8"]]
+ 004470c0 ["INT_ADD", "register:40f0:8", ["const:4470c0:8", "const:4:8"]]
+ 004470c0 ["CALL", null, ["callee:00c59480:8"]]
- 004470b0 bytes 50482094
+ 004470c0 bytes f0482094
~~~


<a id="compare-3f09313d5cc813b3a9bae5684b902fca"></a>

### [`004470d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/004470d0.md) → [`004470e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/004470e0.md) FUN_004470e0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`004449e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00444/004449e0.md) [`004470d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/004470d0.md) [`005936e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/005936e0.md) [`00b08a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b08/00b08a58.md) · 呼出先 2件 [`004470d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/004470d0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`004449f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/004449f0.md) [`004470e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/004470e0.md) [`005936f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936f0.md) [`00b08cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b08cdc.md) · 呼出先 2件 [`004470e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/004470e0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004470ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/004470d0.md#insn-004470ec) · [`004470f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/004470d0.md#insn-004470f8) · [`00447108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00447/004470d0.md#insn-00447108)
- 新版 [`004470fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/004470e0.md#insn-004470fc) · [`00447108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/004470e0.md#insn-00447108) · [`00447118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/004470e0.md#insn-00447118)

~~~diff
- 004470ec ["INT_ADD", "register:40f0:8", ["const:4470ec:8", "const:4:8"]]
- 004470ec ["CALL", null, ["local:b0:8"]]
+ 004470fc ["INT_ADD", "register:40f0:8", ["const:4470fc:8", "const:4:8"]]
+ 004470fc ["CALL", null, ["local:b0:8"]]
- 004470ec bytes f9ffff97
+ 004470fc bytes f9ffff97
- 004470f8 ["INT_ADD", "register:40f0:8", ["const:4470f8:8", "const:4:8"]]
- 004470f8 ["CALL", null, ["local:b0:8"]]
+ 00447108 ["INT_ADD", "register:40f0:8", ["const:447108:8", "const:4:8"]]
+ 00447108 ["CALL", null, ["local:b0:8"]]
- 004470f8 bytes f6ffff97
+ 00447108 bytes f6ffff97
- 00447108 ["INT_ADD", "register:40f0:8", ["const:447108:8", "const:4:8"]]
- 00447108 ["CALL", null, ["callee:00c591e0:8"]]
+ 00447118 ["INT_ADD", "register:40f0:8", ["const:447118:8", "const:4:8"]]
+ 00447118 ["CALL", null, ["callee:00c591e0:8"]]
- 00447108 bytes 92472094
+ 00447118 bytes 32482094
~~~


<a id="compare-9ffb5c796fd205e9b1f379337c7a7a34"></a>

### [`00449b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00449/00449b8c.md) → [`00449b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449b9c.md) FUN_00449b9c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00445180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00445/00445180.md) [`0048dc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048dc7c.md) [`0048f7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f7c0.md) · 呼出先 3件 [`00449d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00449/00449d18.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 3件 [`00445190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00445/00445190.md) [`0048dc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048dc8c.md) [`0048f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md) · 呼出先 3件 [`00449d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449d28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00449bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00449/00449b8c.md#insn-00449bc8) · [`00449be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00449/00449b8c.md#insn-00449be0) · [`00449c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00449/00449b8c.md#insn-00449c04)
- 新版 [`00449bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449b9c.md#insn-00449bd8) · [`00449bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449b9c.md#insn-00449bf0) · [`00449c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449b9c.md#insn-00449c14)

~~~diff
- 00449bc8 ["INT_ADD", "register:40f0:8", ["const:449bc8:8", "const:4:8"]]
- 00449bc8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00449bd8 ["INT_ADD", "register:40f0:8", ["const:449bd8:8", "const:4:8"]]
+ 00449bd8 ["CALL", null, ["callee:00c591c0:8"]]
- 00449bc8 bytes da3c2094
+ 00449bd8 bytes 7a3d2094
- 00449be0 ["INT_ADD", "register:40f0:8", ["const:449be0:8", "const:4:8"]]
- 00449be0 ["CALL", null, ["callee:00c59330:8"]]
+ 00449bf0 ["INT_ADD", "register:40f0:8", ["const:449bf0:8", "const:4:8"]]
+ 00449bf0 ["CALL", null, ["callee:00c59330:8"]]
- 00449be0 bytes 303d2094
+ 00449bf0 bytes d03d2094
- 00449c04 ["INT_ADD", "register:40f0:8", ["const:449c04:8", "const:4:8"]]
- 00449c04 ["CALL", null, ["callee:00c591c0:8"]]
+ 00449c14 ["INT_ADD", "register:40f0:8", ["const:449c14:8", "const:4:8"]]
+ 00449c14 ["CALL", null, ["callee:00c591c0:8"]]
- 00449c04 bytes cb3c2094
+ 00449c14 bytes 6b3d2094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa88026565953b45a60573b5a8f545aa"></a>

### [`0044afc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044a/0044afc8.md) → [`0044afd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044a/0044afd8.md) FUN_0044afd8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00444974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00444/00444974.md) [`00446974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446974.md) · 呼出先 7件 [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 2件 [`00444984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/00444984.md) [`00446984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446984.md) · 呼出先 7件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044afe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044a/0044afc8.md#insn-0044afe0) · [`0044afe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044a/0044afc8.md#insn-0044afe8) · [`0044aff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044a/0044afc8.md#insn-0044aff0)
- 新版 [`0044aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044a/0044afd8.md#insn-0044aff0) · [`0044aff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044a/0044afd8.md#insn-0044aff8) · [`0044b000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044a/0044afd8.md#insn-0044b000)

~~~diff
- 0044afe0 ["INT_ADD", "register:40f0:8", ["const:44afe0:8", "const:4:8"]]
- 0044afe0 ["CALL", null, ["callee:00c59410:8"]]
+ 0044aff0 ["INT_ADD", "register:40f0:8", ["const:44aff0:8", "const:4:8"]]
+ 0044aff0 ["CALL", null, ["callee:00c59410:8"]]
- 0044afe0 bytes 68382094
+ 0044aff0 bytes 08392094
- 0044afe8 ["INT_ADD", "register:40f0:8", ["const:44afe8:8", "const:4:8"]]
- 0044afe8 ["CALL", null, ["callee:00c59420:8"]]
+ 0044aff8 ["INT_ADD", "register:40f0:8", ["const:44aff8:8", "const:4:8"]]
+ 0044aff8 ["CALL", null, ["callee:00c59420:8"]]
- 0044afe8 bytes 6a382094
+ 0044aff8 bytes 0a392094
- 0044aff0 ["INT_ADD", "register:40f0:8", ["const:44aff0:8", "const:4:8"]]
- 0044aff0 ["CALL", null, ["callee:00c594a0:8"]]
+ 0044b000 ["INT_ADD", "register:40f0:8", ["const:44b000:8", "const:4:8"]]
+ 0044b000 ["CALL", null, ["callee:00c594a0:8"]]
- 0044aff0 bytes 88382094
+ 0044b000 bytes 28392094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd68cb25b08c34f50fb8c41895e38ac0"></a>

### [`0044b02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044b/0044b02c.md) → [`0044b03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b03c.md) FUN_0044b03c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00444f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00444/00444f38.md) [`00594810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594810.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`00444f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/00444f48.md) [`00594820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594820.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044b0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044b/0044b02c.md#insn-0044b0b0) · [`0044b0dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044b/0044b02c.md#insn-0044b0dc)
- 新版 [`0044b0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b03c.md#insn-0044b0c0) · [`0044b0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b03c.md#insn-0044b0ec)

~~~diff
- 0044b0b0 ["INT_ADD", "register:40f0:8", ["const:44b0b0:8", "const:4:8"]]
- 0044b0b0 ["CALL", null, ["callee:00c59380:8"]]
+ 0044b0c0 ["INT_ADD", "register:40f0:8", ["const:44b0c0:8", "const:4:8"]]
+ 0044b0c0 ["CALL", null, ["callee:00c59380:8"]]
- 0044b0b0 bytes 10382094
+ 0044b0c0 bytes b0382094
- 0044b0dc ["INT_ADD", "register:40f0:8", ["const:44b0dc:8", "const:4:8"]]
- 0044b0dc ["CALL", null, ["callee:00c59380:8"]]
+ 0044b0ec ["INT_ADD", "register:40f0:8", ["const:44b0ec:8", "const:4:8"]]
+ 0044b0ec ["CALL", null, ["callee:00c59380:8"]]
- 0044b0dc bytes 05382094
+ 0044b0ec bytes a5382094
~~~


<a id="compare-337a49477e688d74151925989a31544b"></a>

### [`0044b4e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044b/0044b4e8.md) → [`0044b4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b4f8.md) FUN_0044b4f8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0062bb04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062b/0062bb04.md) [`0062f0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062f0ec.md) [`0064f0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064f/0064f0a8.md) [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 5件 [`0062bb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062bb14.md) [`0062f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062f0fc.md) [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044b538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044b/0044b4e8.md#insn-0044b538) · [`0044b560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044b/0044b4e8.md#insn-0044b560) · [`0044b5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044b/0044b4e8.md#insn-0044b5b0)
- 新版 [`0044b548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b4f8.md#insn-0044b548) · [`0044b570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b4f8.md#insn-0044b570) · [`0044b5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b4f8.md#insn-0044b5c0)

~~~diff
- 0044b538 ["INT_ADD", "register:40f0:8", ["const:44b538:8", "const:4:8"]]
- 0044b538 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044b548 ["INT_ADD", "register:40f0:8", ["const:44b548:8", "const:4:8"]]
+ 0044b548 ["CALL", null, ["callee:00c592a0:8"]]
- 0044b538 bytes b6362094
+ 0044b548 bytes 56372094
- 0044b560 ["INT_ADD", "register:40f0:8", ["const:44b560:8", "const:4:8"]]
- 0044b560 ["CALL", null, ["callee:00c591e0:8"]]
+ 0044b570 ["INT_ADD", "register:40f0:8", ["const:44b570:8", "const:4:8"]]
+ 0044b570 ["CALL", null, ["callee:00c591e0:8"]]
- 0044b560 bytes 7c362094
+ 0044b570 bytes 1c372094
- 0044b5b0 ["INT_ADD", "register:40f0:8", ["const:44b5b0:8", "const:4:8"]]
- 0044b5b0 ["CALL", null, ["callee:00c59210:8"]]
+ 0044b5c0 ["INT_ADD", "register:40f0:8", ["const:44b5c0:8", "const:4:8"]]
+ 0044b5c0 ["CALL", null, ["callee:00c59210:8"]]
- 0044b5b0 bytes 74362094
+ 0044b5c0 bytes 14372094
~~~


<a id="compare-d4f1d625aeae63ddf6f7c6efd0739a12"></a>

### [`0044c5bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044c/0044c5bc.md) → [`0044c5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c5cc.md) FUN_0044c5cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0083012c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00830/0083012c.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 2件 [`00830284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00830/00830284.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044c60c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044c/0044c5bc.md#insn-0044c60c) · [`0044c634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044c/0044c5bc.md#insn-0044c634) · [`0044c644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044c/0044c5bc.md#insn-0044c644)
- 新版 [`0044c61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c5cc.md#insn-0044c61c) · [`0044c644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c5cc.md#insn-0044c644) · [`0044c654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044c5cc.md#insn-0044c654)

~~~diff
- 0044c60c ["INT_ADD", "register:40f0:8", ["const:44c60c:8", "const:4:8"]]
- 0044c60c ["CALL", null, ["callee:00c592a0:8"]]
+ 0044c61c ["INT_ADD", "register:40f0:8", ["const:44c61c:8", "const:4:8"]]
+ 0044c61c ["CALL", null, ["callee:00c592a0:8"]]
- 0044c60c bytes 81322094
+ 0044c61c bytes 21332094
- 0044c634 ["INT_ADD", "register:40f0:8", ["const:44c634:8", "const:4:8"]]
- 0044c634 ["CALL", null, ["callee:00c591e0:8"]]
+ 0044c644 ["INT_ADD", "register:40f0:8", ["const:44c644:8", "const:4:8"]]
+ 0044c644 ["CALL", null, ["callee:00c591e0:8"]]
- 0044c634 bytes 47322094
+ 0044c644 bytes e7322094
- 0044c644 ["INT_ADD", "register:40f0:8", ["const:44c644:8", "const:4:8"]]
- 0044c644 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044c654 ["INT_ADD", "register:40f0:8", ["const:44c654:8", "const:4:8"]]
+ 0044c654 ["CALL", null, ["callee:00c592a0:8"]]
- 0044c644 bytes 73322094
+ 0044c654 bytes 13332094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34c528708256d772c6f45c91f9722855"></a>

### [`0044e540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044e540.md) → [`0044e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e550.md) FUN_0044e550

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044e590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044e540.md#insn-0044e590) · [`0044e5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044e540.md#insn-0044e5b8) · [`0044e5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044e540.md#insn-0044e5c8)
- 新版 [`0044e5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e550.md#insn-0044e5a0) · [`0044e5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e550.md#insn-0044e5c8) · [`0044e5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e550.md#insn-0044e5d8)

~~~diff
- 0044e590 ["INT_ADD", "register:40f0:8", ["const:44e590:8", "const:4:8"]]
- 0044e590 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044e5a0 ["INT_ADD", "register:40f0:8", ["const:44e5a0:8", "const:4:8"]]
+ 0044e5a0 ["CALL", null, ["callee:00c592a0:8"]]
- 0044e590 bytes a02a2094
+ 0044e5a0 bytes 402b2094
- 0044e5b8 ["INT_ADD", "register:40f0:8", ["const:44e5b8:8", "const:4:8"]]
- 0044e5b8 ["CALL", null, ["callee:00c591e0:8"]]
+ 0044e5c8 ["INT_ADD", "register:40f0:8", ["const:44e5c8:8", "const:4:8"]]
+ 0044e5c8 ["CALL", null, ["callee:00c591e0:8"]]
- 0044e5b8 bytes 662a2094
+ 0044e5c8 bytes 062b2094
- 0044e5c8 ["INT_ADD", "register:40f0:8", ["const:44e5c8:8", "const:4:8"]]
- 0044e5c8 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044e5d8 ["INT_ADD", "register:40f0:8", ["const:44e5d8:8", "const:4:8"]]
+ 0044e5d8 ["CALL", null, ["callee:00c592a0:8"]]
- 0044e5c8 bytes 922a2094
+ 0044e5d8 bytes 322b2094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ac0e3eaa7c05883061513227c949f04"></a>

### [`0044e658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044e658.md) → [`0044e668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e668.md) FUN_0044e668

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044e6a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044e658.md#insn-0044e6a8) · [`0044e6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044e658.md#insn-0044e6d0) · [`0044e6e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044e658.md#insn-0044e6e0)
- 新版 [`0044e6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e668.md#insn-0044e6b8) · [`0044e6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e668.md#insn-0044e6e0) · [`0044e6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044e668.md#insn-0044e6f0)

~~~diff
- 0044e6a8 ["INT_ADD", "register:40f0:8", ["const:44e6a8:8", "const:4:8"]]
- 0044e6a8 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044e6b8 ["INT_ADD", "register:40f0:8", ["const:44e6b8:8", "const:4:8"]]
+ 0044e6b8 ["CALL", null, ["callee:00c592a0:8"]]
- 0044e6a8 bytes 5a2a2094
+ 0044e6b8 bytes fa2a2094
- 0044e6d0 ["INT_ADD", "register:40f0:8", ["const:44e6d0:8", "const:4:8"]]
- 0044e6d0 ["CALL", null, ["callee:00c591e0:8"]]
+ 0044e6e0 ["INT_ADD", "register:40f0:8", ["const:44e6e0:8", "const:4:8"]]
+ 0044e6e0 ["CALL", null, ["callee:00c591e0:8"]]
- 0044e6d0 bytes 202a2094
+ 0044e6e0 bytes c02a2094
- 0044e6e0 ["INT_ADD", "register:40f0:8", ["const:44e6e0:8", "const:4:8"]]
- 0044e6e0 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044e6f0 ["INT_ADD", "register:40f0:8", ["const:44e6f0:8", "const:4:8"]]
+ 0044e6f0 ["CALL", null, ["callee:00c592a0:8"]]
- 0044e6e0 bytes 4c2a2094
+ 0044e6f0 bytes ec2a2094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13049ae60740ddd2bba10cd995b6e2db"></a>

### [`0044ece8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044ece8.md) → [`0044ecf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ecf8.md) FUN_0044ecf8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008e76ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008e7/008e76ac.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 1件 [`008e7a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e7a14.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044ed38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044ece8.md#insn-0044ed38) · [`0044ed60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044ece8.md#insn-0044ed60) · [`0044ed70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044ece8.md#insn-0044ed70)
- 新版 [`0044ed48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ecf8.md#insn-0044ed48) · [`0044ed70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ecf8.md#insn-0044ed70) · [`0044ed80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ecf8.md#insn-0044ed80)

~~~diff
- 0044ed38 ["INT_ADD", "register:40f0:8", ["const:44ed38:8", "const:4:8"]]
- 0044ed38 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044ed48 ["INT_ADD", "register:40f0:8", ["const:44ed48:8", "const:4:8"]]
+ 0044ed48 ["CALL", null, ["callee:00c592a0:8"]]
- 0044ed38 bytes b6282094
+ 0044ed48 bytes 56292094
- 0044ed60 ["INT_ADD", "register:40f0:8", ["const:44ed60:8", "const:4:8"]]
- 0044ed60 ["CALL", null, ["callee:00c591e0:8"]]
+ 0044ed70 ["INT_ADD", "register:40f0:8", ["const:44ed70:8", "const:4:8"]]
+ 0044ed70 ["CALL", null, ["callee:00c591e0:8"]]
- 0044ed60 bytes 7c282094
+ 0044ed70 bytes 1c292094
- 0044ed70 ["INT_ADD", "register:40f0:8", ["const:44ed70:8", "const:4:8"]]
- 0044ed70 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044ed80 ["INT_ADD", "register:40f0:8", ["const:44ed80:8", "const:4:8"]]
+ 0044ed80 ["CALL", null, ["callee:00c592a0:8"]]
- 0044ed70 bytes a8282094
+ 0044ed80 bytes 48292094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-132e05346f029d8a3aba43be661f7794"></a>

### [`0044ee50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044ee50.md) → [`0044ee60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ee60.md) FUN_0044ee60

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044eea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044ee50.md#insn-0044eea0) · [`0044eec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044ee50.md#insn-0044eec8) · [`0044eed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044e/0044ee50.md#insn-0044eed8)
- 新版 [`0044eeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ee60.md#insn-0044eeb0) · [`0044eed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ee60.md#insn-0044eed8) · [`0044eee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044e/0044ee60.md#insn-0044eee8)

~~~diff
- 0044eea0 ["INT_ADD", "register:40f0:8", ["const:44eea0:8", "const:4:8"]]
- 0044eea0 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044eeb0 ["INT_ADD", "register:40f0:8", ["const:44eeb0:8", "const:4:8"]]
+ 0044eeb0 ["CALL", null, ["callee:00c592a0:8"]]
- 0044eea0 bytes 5c282094
+ 0044eeb0 bytes fc282094
- 0044eec8 ["INT_ADD", "register:40f0:8", ["const:44eec8:8", "const:4:8"]]
- 0044eec8 ["CALL", null, ["callee:00c591e0:8"]]
+ 0044eed8 ["INT_ADD", "register:40f0:8", ["const:44eed8:8", "const:4:8"]]
+ 0044eed8 ["CALL", null, ["callee:00c591e0:8"]]
- 0044eec8 bytes 22282094
+ 0044eed8 bytes c2282094
- 0044eed8 ["INT_ADD", "register:40f0:8", ["const:44eed8:8", "const:4:8"]]
- 0044eed8 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044eee8 ["INT_ADD", "register:40f0:8", ["const:44eee8:8", "const:4:8"]]
+ 0044eee8 ["CALL", null, ["callee:00c592a0:8"]]
- 0044eed8 bytes 4e282094
+ 0044eee8 bytes ee282094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81a80fee31897f6b7b6c412db43f002b"></a>

### [`0044f19c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044f/0044f19c.md) → [`0044f1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f1ac.md) FUN_0044f1ac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007838e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00783/007838e4.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 1件 [`007838f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/007838f0.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044f1ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044f/0044f19c.md#insn-0044f1ec) · [`0044f214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044f/0044f19c.md#insn-0044f214) · [`0044f224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044f/0044f19c.md#insn-0044f224)
- 新版 [`0044f1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f1ac.md#insn-0044f1fc) · [`0044f224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f1ac.md#insn-0044f224) · [`0044f234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f1ac.md#insn-0044f234)

~~~diff
- 0044f1ec ["INT_ADD", "register:40f0:8", ["const:44f1ec:8", "const:4:8"]]
- 0044f1ec ["CALL", null, ["callee:00c592a0:8"]]
+ 0044f1fc ["INT_ADD", "register:40f0:8", ["const:44f1fc:8", "const:4:8"]]
+ 0044f1fc ["CALL", null, ["callee:00c592a0:8"]]
- 0044f1ec bytes 89272094
+ 0044f1fc bytes 29282094
- 0044f214 ["INT_ADD", "register:40f0:8", ["const:44f214:8", "const:4:8"]]
- 0044f214 ["CALL", null, ["callee:00c591e0:8"]]
+ 0044f224 ["INT_ADD", "register:40f0:8", ["const:44f224:8", "const:4:8"]]
+ 0044f224 ["CALL", null, ["callee:00c591e0:8"]]
- 0044f214 bytes 4f272094
+ 0044f224 bytes ef272094
- 0044f224 ["INT_ADD", "register:40f0:8", ["const:44f224:8", "const:4:8"]]
- 0044f224 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044f234 ["INT_ADD", "register:40f0:8", ["const:44f234:8", "const:4:8"]]
+ 0044f234 ["CALL", null, ["callee:00c592a0:8"]]
- 0044f224 bytes 7b272094
+ 0044f234 bytes 1b282094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3835a465a56d08379dd7e8b0892bc8e0"></a>

### [`0044f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044f/0044f4c0.md) → [`0044f4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f4d0.md) FUN_0044f4d0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0044f510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044f/0044f4c0.md#insn-0044f510) · [`0044f538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044f/0044f4c0.md#insn-0044f538) · [`0044f548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044f/0044f4c0.md#insn-0044f548)
- 新版 [`0044f520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f4d0.md#insn-0044f520) · [`0044f548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f4d0.md#insn-0044f548) · [`0044f558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044f4d0.md#insn-0044f558)

~~~diff
- 0044f510 ["INT_ADD", "register:40f0:8", ["const:44f510:8", "const:4:8"]]
- 0044f510 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044f520 ["INT_ADD", "register:40f0:8", ["const:44f520:8", "const:4:8"]]
+ 0044f520 ["CALL", null, ["callee:00c592a0:8"]]
- 0044f510 bytes c0262094
+ 0044f520 bytes 60272094
- 0044f538 ["INT_ADD", "register:40f0:8", ["const:44f538:8", "const:4:8"]]
- 0044f538 ["CALL", null, ["callee:00c591e0:8"]]
+ 0044f548 ["INT_ADD", "register:40f0:8", ["const:44f548:8", "const:4:8"]]
+ 0044f548 ["CALL", null, ["callee:00c591e0:8"]]
- 0044f538 bytes 86262094
+ 0044f548 bytes 26272094
- 0044f548 ["INT_ADD", "register:40f0:8", ["const:44f548:8", "const:4:8"]]
- 0044f548 ["CALL", null, ["callee:00c592a0:8"]]
+ 0044f558 ["INT_ADD", "register:40f0:8", ["const:44f558:8", "const:4:8"]]
+ 0044f558 ["CALL", null, ["callee:00c592a0:8"]]
- 0044f548 bytes b2262094
+ 0044f558 bytes 52272094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e000b430c1c7bf0d0db211587f2c3051"></a>

### [`0045001c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/0045001c.md) → [`0045002c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/0045002c.md) FUN_0045002c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 17件 [`00465c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00465/00465c9c.md) [`004b4e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b4/004b4e18.md) [`004b5fe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5fe8.md) [`004cc700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc700.md) [`004e5f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5f74.md) · 呼出先 1件 [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 17件 [`00465cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00465/00465cac.md) [`004b4e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4e28.md) [`004b5ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5ff8.md) [`004cc710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc710.md) [`004e5f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5f84.md) · 呼出先 1件 [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00450044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/0045001c.md#insn-00450044)
- 新版 [`00450054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/0045002c.md#insn-00450054)

~~~diff
- 00450044 ["INT_ADD", "register:40f0:8", ["const:450044:8", "const:4:8"]]
- 00450044 ["CALL", null, ["callee:00c592b0:8"]]
+ 00450054 ["INT_ADD", "register:40f0:8", ["const:450054:8", "const:4:8"]]
+ 00450054 ["CALL", null, ["callee:00c592b0:8"]]
- 00450044 bytes f7232094
+ 00450054 bytes 97242094
~~~


<a id="compare-8f9529ef8314b4537bb5b6969b66a396"></a>

### [`004502bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/004502bc.md) → [`004502cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004502cc.md) FUN_004502cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00450d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450d10.md) [`0059825c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/0059825c.md) · 呼出先 9件 [`004412d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412d0.md) [`0055ee7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055e/0055ee7c.md) [`005607b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005607b4.md) [`005607b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005607b8.md) [`00597968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597968.md)
- 新版 呼出元 2件 [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`0059826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059826c.md) · 呼出先 9件 [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0055ee8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ee8c.md) [`005607c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607c4.md) [`005607c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607c8.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004502f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/004502bc.md#insn-004502f0) · [`00450300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/004502bc.md#insn-00450300) · [`00450310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/004502bc.md#insn-00450310)
- 新版 [`00450300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004502cc.md#insn-00450300) · [`00450310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004502cc.md#insn-00450310) · [`00450320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004502cc.md#insn-00450320)

~~~diff
- 004502f0 ["INT_ADD", "register:40f0:8", ["const:4502f0:8", "const:4:8"]]
- 004502f0 ["CALL", null, ["callee:005607c4:8"]]
+ 00450300 ["INT_ADD", "register:40f0:8", ["const:450300:8", "const:4:8"]]
+ 00450300 ["CALL", null, ["callee:005607c4:8"]]
- 004502f0 bytes 31410494
+ 00450300 bytes 31410494
- 00450300 ["INT_ADD", "register:40f0:8", ["const:450300:8", "const:4:8"]]
- 00450300 ["CALL", null, ["callee:005607c8:8"]]
+ 00450310 ["INT_ADD", "register:40f0:8", ["const:450310:8", "const:4:8"]]
+ 00450310 ["CALL", null, ["callee:005607c8:8"]]
- 00450300 bytes 2e410494
+ 00450310 bytes 2e410494
- 00450310 ["INT_ADD", "register:40f0:8", ["const:450310:8", "const:4:8"]]
- 00450310 ["CALL", null, ["callee:004412e0:8"]]
+ 00450320 ["INT_ADD", "register:40f0:8", ["const:450320:8", "const:4:8"]]
+ 00450320 ["CALL", null, ["callee:004412e0:8"]]
- 00450310 bytes f0c3ff97
+ 00450320 bytes f0c3ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-189faf1cdb601ef6b4617d2332a90c78"></a>

### [`00450a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450a60.md) → [`00450a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450a70.md) FUN_00450a70

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0081b818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081b/0081b818.md) [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00450a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450a60.md#insn-00450a7c) · [`00450a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450a60.md#insn-00450a9c)
- 新版 [`00450a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450a70.md#insn-00450a8c) · [`00450aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450a70.md#insn-00450aac)

~~~diff
- 00450a7c ["INT_ADD", "register:40f0:8", ["const:450a7c:8", "const:4:8"]]
- 00450a7c ["CALL", null, ["callee:00c55020:8"]]
+ 00450a8c ["INT_ADD", "register:40f0:8", ["const:450a8c:8", "const:4:8"]]
+ 00450a8c ["CALL", null, ["callee:00c55020:8"]]
- 00450a7c bytes c5102094
+ 00450a8c bytes 65112094
- 00450a9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00450a9c ["INT_ADD", "register:40f0:8", ["const:450a9c:8", "const:4:8"]]
- 00450a9c ["CALLIND", null, ["register:0:8"]]
+ 00450aac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00450aac ["INT_ADD", "register:40f0:8", ["const:450aac:8", "const:4:8"]]
+ 00450aac ["CALLIND", null, ["register:0:8"]]
- 00450a9c bytes 00013fd6
+ 00450aac bytes 00013fd6
~~~


<a id="compare-872a5eca6d52ef30dc95caee2c95c3d5"></a>

### [`00450ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450ab0.md) → [`00450ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md) FUN_00450ac0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`0045aecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aecc.md) [`00465c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00465/00465c9c.md) [`005adbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adbd0.md) [`005aecd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aecd4.md) · 呼出先 3件 [`004506bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/004506bc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 4件 [`0045aedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md) [`00465cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00465/00465cac.md) [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) · 呼出先 3件 [`004506cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004506cc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00450b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450ab0.md#insn-00450b0c) · [`00450b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450ab0.md#insn-00450b1c) · [`00450b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450ab0.md#insn-00450b30)
- 新版 [`00450b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md#insn-00450b1c) · [`00450b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md#insn-00450b2c) · [`00450b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md#insn-00450b40)

~~~diff
- 00450b0c ["COPY", "register:0:8", ["register:4048:8"]]
- 00450b0c ["INT_ADD", "register:40f0:8", ["const:450b0c:8", "const:4:8"]]
- 00450b0c ["CALLIND", null, ["register:0:8"]]
+ 00450b1c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00450b1c ["INT_ADD", "register:40f0:8", ["const:450b1c:8", "const:4:8"]]
+ 00450b1c ["CALLIND", null, ["register:0:8"]]
- 00450b0c bytes 20013fd6
+ 00450b1c bytes 20013fd6
- 00450b1c ["INT_ADD", "register:40f0:8", ["const:450b1c:8", "const:4:8"]]
- 00450b1c ["CALL", null, ["callee:00c591e0:8"]]
+ 00450b2c ["INT_ADD", "register:40f0:8", ["const:450b2c:8", "const:4:8"]]
+ 00450b2c ["CALL", null, ["callee:00c591e0:8"]]
- 00450b1c bytes 0d212094
+ 00450b2c bytes ad212094
- 00450b30 ["INT_ADD", "register:40f0:8", ["const:450b30:8", "const:4:8"]]
- 00450b30 ["CALL", null, ["callee:004506cc:8"]]
+ 00450b40 ["INT_ADD", "register:40f0:8", ["const:450b40:8", "const:4:8"]]
+ 00450b40 ["CALL", null, ["callee:004506cc:8"]]
- 00450b30 bytes e3feff97
+ 00450b40 bytes e3feff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c499cc87a4595a9d0238a9140e2ed760"></a>

### [`0045212c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/0045212c.md) → [`0045213c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/0045213c.md) FUN_0045213c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`00450d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450d10.md) [`0045adec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045adec.md) [`0045adfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045adfc.md) [`0045ae9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045ae9c.md) [`0045aea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aea4.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 5件 [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`0045adfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045adfc.md) [`0045ae0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae0c.md) [`0045aeac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aeac.md) [`0045aeb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aeb4.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00452168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/0045212c.md#insn-00452168) · [`00452198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/0045212c.md#insn-00452198) · [`004521a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/0045212c.md#insn-004521a8)
- 新版 [`00452178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/0045213c.md#insn-00452178) · [`004521a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/0045213c.md#insn-004521a8) · [`004521b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/0045213c.md#insn-004521b8)

~~~diff
- 00452168 ["COPY", "register:0:8", ["register:4040:8"]]
- 00452168 ["INT_ADD", "register:40f0:8", ["const:452168:8", "const:4:8"]]
- 00452168 ["CALLIND", null, ["register:0:8"]]
+ 00452178 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00452178 ["INT_ADD", "register:40f0:8", ["const:452178:8", "const:4:8"]]
+ 00452178 ["CALLIND", null, ["register:0:8"]]
- 00452168 bytes 00013fd6
+ 00452178 bytes 00013fd6
- 00452198 ["COPY", "register:0:8", ["register:4040:8"]]
- 00452198 ["INT_ADD", "register:40f0:8", ["const:452198:8", "const:4:8"]]
- 00452198 ["CALLIND", null, ["register:0:8"]]
+ 004521a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004521a8 ["INT_ADD", "register:40f0:8", ["const:4521a8:8", "const:4:8"]]
+ 004521a8 ["CALLIND", null, ["register:0:8"]]
- 00452198 bytes 00013fd6
+ 004521a8 bytes 00013fd6
- 004521a8 ["INT_ADD", "register:40f0:8", ["const:4521a8:8", "const:4:8"]]
- 004521a8 ["CALL", null, ["callee:00c591e0:8"]]
+ 004521b8 ["INT_ADD", "register:40f0:8", ["const:4521b8:8", "const:4:8"]]
+ 004521b8 ["CALL", null, ["callee:00c591e0:8"]]
- 004521a8 bytes 6a1b2094
+ 004521b8 bytes 0a1c2094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b28f30d4c88892abb337ddc84fcf7bc"></a>

### [`00452f24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452f24.md) → [`00452f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452f34.md) FUN_00452f34

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00452848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452848.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00452858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452858.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00452f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452f24.md#insn-00452f64)
- 新版 [`00452f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452f34.md#insn-00452f74)

~~~diff
- 00452f64 ["COPY", "register:0:8", ["register:4040:8"]]
- 00452f64 ["INT_ADD", "register:40f0:8", ["const:452f64:8", "const:4:8"]]
- 00452f64 ["CALLIND", null, ["register:0:8"]]
+ 00452f74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00452f74 ["INT_ADD", "register:40f0:8", ["const:452f74:8", "const:4:8"]]
+ 00452f74 ["CALLIND", null, ["register:0:8"]]
- 00452f64 bytes 00013fd6
+ 00452f74 bytes 00013fd6
~~~


<a id="compare-8ca863bab9ed67dcc7c9cef8180d9ce5"></a>

### [`00453538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00453/00453538.md) → [`00453548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453548.md) FUN_00453548

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00452fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452fb4.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00452fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00453578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00453/00453538.md#insn-00453578)
- 新版 [`00453588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453548.md#insn-00453588)

~~~diff
- 00453578 ["COPY", "register:0:8", ["register:4040:8"]]
- 00453578 ["INT_ADD", "register:40f0:8", ["const:453578:8", "const:4:8"]]
- 00453578 ["CALLIND", null, ["register:0:8"]]
+ 00453588 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00453588 ["INT_ADD", "register:40f0:8", ["const:453588:8", "const:4:8"]]
+ 00453588 ["CALLIND", null, ["register:0:8"]]
- 00453578 bytes 00013fd6
+ 00453588 bytes 00013fd6
~~~


<a id="compare-78b028a21a3a74223caab785e9fadab1"></a>

### [`004535c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00453/004535c8.md) → [`004535d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/004535d8.md) FUN_004535d8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004535e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00453/004535c8.md#insn-004535e4) · [`00453604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00453/004535c8.md#insn-00453604)
- 新版 [`004535f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/004535d8.md#insn-004535f4) · [`00453614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/004535d8.md#insn-00453614)

~~~diff
- 004535e4 ["INT_ADD", "register:40f0:8", ["const:4535e4:8", "const:4:8"]]
- 004535e4 ["CALL", null, ["callee:00c55020:8"]]
+ 004535f4 ["INT_ADD", "register:40f0:8", ["const:4535f4:8", "const:4:8"]]
+ 004535f4 ["CALL", null, ["callee:00c55020:8"]]
- 004535e4 bytes eb052094
+ 004535f4 bytes 8b062094
- 00453604 ["COPY", "register:0:8", ["register:4040:8"]]
- 00453604 ["INT_ADD", "register:40f0:8", ["const:453604:8", "const:4:8"]]
- 00453604 ["CALLIND", null, ["register:0:8"]]
+ 00453614 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00453614 ["INT_ADD", "register:40f0:8", ["const:453614:8", "const:4:8"]]
+ 00453614 ["CALLIND", null, ["register:0:8"]]
- 00453604 bytes 00013fd6
+ 00453614 bytes 00013fd6
~~~


<a id="compare-fe0883e31d3c72e2ada7f60be29f6cfe"></a>

### [`00453fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00453/00453fc0.md) → [`00453fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453fd0.md) FUN_00453fd0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00453fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00453/00453fc0.md#insn-00453fdc) · [`00453ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00453/00453fc0.md#insn-00453ffc)
- 新版 [`00453fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453fd0.md#insn-00453fec) · [`0045400c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453fd0.md#insn-0045400c)

~~~diff
- 00453fdc ["INT_ADD", "register:40f0:8", ["const:453fdc:8", "const:4:8"]]
- 00453fdc ["CALL", null, ["callee:00c55020:8"]]
+ 00453fec ["INT_ADD", "register:40f0:8", ["const:453fec:8", "const:4:8"]]
+ 00453fec ["CALL", null, ["callee:00c55020:8"]]
- 00453fdc bytes 6d032094
+ 00453fec bytes 0d042094
- 00453ffc ["COPY", "register:0:8", ["register:4040:8"]]
- 00453ffc ["INT_ADD", "register:40f0:8", ["const:453ffc:8", "const:4:8"]]
- 00453ffc ["CALLIND", null, ["register:0:8"]]
+ 0045400c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045400c ["INT_ADD", "register:40f0:8", ["const:45400c:8", "const:4:8"]]
+ 0045400c ["CALLIND", null, ["register:0:8"]]
- 00453ffc bytes 00013fd6
+ 0045400c bytes 00013fd6
~~~


<a id="compare-f8de69627e3436a40743fac8c538e565"></a>

### [`0045471c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00454/0045471c.md) → [`0045472c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/0045472c.md) FUN_0045472c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00454738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00454/0045471c.md#insn-00454738) · [`00454758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00454/0045471c.md#insn-00454758)
- 新版 [`00454748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/0045472c.md#insn-00454748) · [`00454768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/0045472c.md#insn-00454768)

~~~diff
- 00454738 ["INT_ADD", "register:40f0:8", ["const:454738:8", "const:4:8"]]
- 00454738 ["CALL", null, ["callee:00c55020:8"]]
+ 00454748 ["INT_ADD", "register:40f0:8", ["const:454748:8", "const:4:8"]]
+ 00454748 ["CALL", null, ["callee:00c55020:8"]]
- 00454738 bytes 96012094
+ 00454748 bytes 36022094
- 00454758 ["COPY", "register:0:8", ["register:4040:8"]]
- 00454758 ["INT_ADD", "register:40f0:8", ["const:454758:8", "const:4:8"]]
- 00454758 ["CALLIND", null, ["register:0:8"]]
+ 00454768 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00454768 ["INT_ADD", "register:40f0:8", ["const:454768:8", "const:4:8"]]
+ 00454768 ["CALLIND", null, ["register:0:8"]]
- 00454758 bytes 00013fd6
+ 00454768 bytes 00013fd6
~~~


<a id="compare-a19ad2cbc92edcda0d9336e01678896f"></a>

### [`0045852c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00458/0045852c.md) → [`0045853c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/0045853c.md) FUN_0045853c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00458564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00458/0045852c.md#insn-00458564) · [`00458574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00458/0045852c.md#insn-00458574)
- 新版 [`00458574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/0045853c.md#insn-00458574) · [`00458584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/0045853c.md#insn-00458584)

~~~diff
- 00458564 ["INT_ADD", "register:40f0:8", ["const:458564:8", "const:4:8"]]
- 00458564 ["CALL", null, ["callee:00c591e0:8"]]
+ 00458574 ["INT_ADD", "register:40f0:8", ["const:458574:8", "const:4:8"]]
+ 00458574 ["CALL", null, ["callee:00c591e0:8"]]
- 00458564 bytes 7b022094
+ 00458574 bytes 1b032094
- 00458574 ["INT_ADD", "register:40f0:8", ["const:458574:8", "const:4:8"]]
- 00458574 ["CALL", null, ["callee:00c591e0:8"]]
+ 00458584 ["INT_ADD", "register:40f0:8", ["const:458584:8", "const:4:8"]]
+ 00458584 ["CALL", null, ["callee:00c591e0:8"]]
- 00458574 bytes 77022094
+ 00458584 bytes 17032094
~~~


<a id="compare-ba61157d28514e9afe04d33b7a33fdde"></a>

### [`00459088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459088.md) → [`00459098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459098.md) FUN_00459098

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00451afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00451/00451afc.md) · 呼出先 2件 [`004591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004591f0.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) · 呼出先 2件 [`00459200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459200.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00459104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459088.md#insn-00459104) · [`00459160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459088.md#insn-00459160) · [`0045919c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459088.md#insn-0045919c)
- 新版 [`00459114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459098.md#insn-00459114) · [`00459170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459098.md#insn-00459170) · [`004591ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459098.md#insn-004591ac)

~~~diff
- 00459104 ["INT_ADD", "register:40f0:8", ["const:459104:8", "const:4:8"]]
- 00459104 ["CALL", null, ["callee:00c59380:8"]]
+ 00459114 ["INT_ADD", "register:40f0:8", ["const:459114:8", "const:4:8"]]
+ 00459114 ["CALL", null, ["callee:00c59380:8"]]
- 00459104 bytes fbff1f94
+ 00459114 bytes 9b002094
- 00459160 ["INT_ADD", "register:40f0:8", ["const:459160:8", "const:4:8"]]
- 00459160 ["CALL", null, ["callee:00c59380:8"]]
+ 00459170 ["INT_ADD", "register:40f0:8", ["const:459170:8", "const:4:8"]]
+ 00459170 ["CALL", null, ["callee:00c59380:8"]]
- 00459160 bytes e4ff1f94
+ 00459170 bytes 84002094
- 0045919c ["COPY", "register:0:8", ["register:4040:8"]]
- 0045919c ["INT_ADD", "register:40f0:8", ["const:45919c:8", "const:4:8"]]
- 0045919c ["CALLIND", null, ["register:0:8"]]
+ 004591ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 004591ac ["INT_ADD", "register:40f0:8", ["const:4591ac:8", "const:4:8"]]
+ 004591ac ["CALLIND", null, ["register:0:8"]]
- 0045919c bytes 00013fd6
+ 004591ac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5fc5ec3c66cb120fa73139c97869a6b9"></a>

### [`004591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004591f0.md) → [`00459200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459200.md) FUN_00459200

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00459088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459088.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0045932c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045932c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00459098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459098.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0045933c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045933c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00459230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004591f0.md#insn-00459230) · [`00459250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004591f0.md#insn-00459250) · [`00459284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004591f0.md#insn-00459284)
- 新版 [`00459240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459200.md#insn-00459240) · [`00459260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459200.md#insn-00459260) · [`00459294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459200.md#insn-00459294)

~~~diff
- 00459230 ["INT_ADD", "register:40f0:8", ["const:459230:8", "const:4:8"]]
- 00459230 ["CALL", null, ["callee:0045933c:8"]]
+ 00459240 ["INT_ADD", "register:40f0:8", ["const:459240:8", "const:4:8"]]
+ 00459240 ["CALL", null, ["callee:0045933c:8"]]
- 00459230 bytes 3f000094
+ 00459240 bytes 3f000094
- 00459250 ["INT_ADD", "register:40f0:8", ["const:459250:8", "const:4:8"]]
- 00459250 ["CALL", null, ["callee:00c591c0:8"]]
+ 00459260 ["INT_ADD", "register:40f0:8", ["const:459260:8", "const:4:8"]]
+ 00459260 ["CALL", null, ["callee:00c591c0:8"]]
- 00459250 bytes 38ff1f94
+ 00459260 bytes d8ff1f94
- 00459284 ["INT_ADD", "register:40f0:8", ["const:459284:8", "const:4:8"]]
- 00459284 ["CALL", null, ["callee:0043be90:8"]]
+ 00459294 ["INT_ADD", "register:40f0:8", ["const:459294:8", "const:4:8"]]
+ 00459294 ["CALL", null, ["callee:0043be90:8"]]
- 00459284 bytes ff8aff97
+ 00459294 bytes ff8aff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6fbcd2ae20152cb8c6f601008734f8d2"></a>

### [`0045932c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045932c.md) → [`0045933c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045933c.md) FUN_0045933c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`004591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004591f0.md) [`00459cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459cf4.md) [`00459f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459f98.md) [`00597590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597590.md) [`005976cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005976cc.md) · 呼出先 2件 [`0045962c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045962c.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 5件 [`00459200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459200.md) [`00459d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459d04.md) [`00459fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459fa8.md) [`005975a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005975a0.md) [`005976dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005976dc.md) · 呼出先 2件 [`0045963c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045963c.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004593b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045932c.md#insn-004593b4) · [`00459408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045932c.md#insn-00459408) · [`004594a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045932c.md#insn-004594a4)
- 新版 [`004593c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045933c.md#insn-004593c4) · [`00459418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045933c.md#insn-00459418) · [`004594b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045933c.md#insn-004594b4)

~~~diff
- 004593b4 ["INT_ADD", "register:40f0:8", ["const:4593b4:8", "const:4:8"]]
- 004593b4 ["CALL", null, ["callee:00c59380:8"]]
+ 004593c4 ["INT_ADD", "register:40f0:8", ["const:4593c4:8", "const:4:8"]]
+ 004593c4 ["CALL", null, ["callee:00c59380:8"]]
- 004593b4 bytes 4fff1f94
+ 004593c4 bytes efff1f94
- 00459408 ["INT_ADD", "register:40f0:8", ["const:459408:8", "const:4:8"]]
- 00459408 ["CALL", null, ["callee:00c59380:8"]]
+ 00459418 ["INT_ADD", "register:40f0:8", ["const:459418:8", "const:4:8"]]
+ 00459418 ["CALL", null, ["callee:00c59380:8"]]
- 00459408 bytes 3aff1f94
+ 00459418 bytes daff1f94
- 004594a4 ["INT_ADD", "register:40f0:8", ["const:4594a4:8", "const:4:8"]]
- 004594a4 ["CALL", null, ["callee:00c59380:8"]]
+ 004594b4 ["INT_ADD", "register:40f0:8", ["const:4594b4:8", "const:4:8"]]
+ 004594b4 ["CALL", null, ["callee:00c59380:8"]]
- 004594a4 bytes 13ff1f94
+ 004594b4 bytes b3ff1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4f00c1056381698e672b642de34bdfd"></a>

### [`004595c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004595c8.md) → [`004595d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004595d8.md) FUN_004595d8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004595fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004595c8.md#insn-004595fc) · [`0045960c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004595c8.md#insn-0045960c)
- 新版 [`0045960c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004595d8.md#insn-0045960c) · [`0045961c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004595d8.md#insn-0045961c)

~~~diff
- 004595fc ["COPY", "register:0:8", ["register:4040:8"]]
- 004595fc ["INT_ADD", "register:40f0:8", ["const:4595fc:8", "const:4:8"]]
- 004595fc ["CALLIND", null, ["register:0:8"]]
+ 0045960c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045960c ["INT_ADD", "register:40f0:8", ["const:45960c:8", "const:4:8"]]
+ 0045960c ["CALLIND", null, ["register:0:8"]]
- 004595fc bytes 00013fd6
+ 0045960c bytes 00013fd6
- 0045960c ["INT_ADD", "register:40f0:8", ["const:45960c:8", "const:4:8"]]
- 0045960c ["CALL", null, ["callee:00c591e0:8"]]
+ 0045961c ["INT_ADD", "register:40f0:8", ["const:45961c:8", "const:4:8"]]
+ 0045961c ["CALL", null, ["callee:00c591e0:8"]]
- 0045960c bytes 51fe1f94
+ 0045961c bytes f1fe1f94
~~~


<a id="compare-0e25c6b7d8a246ddea6fccd3e2e556e7"></a>

### [`0045962c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045962c.md) → [`0045963c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045963c.md) FUN_0045963c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0045932c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045932c.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`0045933c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045933c.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004596b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045962c.md#insn-004596b0) · [`004596dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045962c.md#insn-004596dc)
- 新版 [`004596c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045963c.md#insn-004596c0) · [`004596ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045963c.md#insn-004596ec)

~~~diff
- 004596b0 ["INT_ADD", "register:40f0:8", ["const:4596b0:8", "const:4:8"]]
- 004596b0 ["CALL", null, ["callee:00c59380:8"]]
+ 004596c0 ["INT_ADD", "register:40f0:8", ["const:4596c0:8", "const:4:8"]]
+ 004596c0 ["CALL", null, ["callee:00c59380:8"]]
- 004596b0 bytes 90fe1f94
+ 004596c0 bytes 30ff1f94
- 004596dc ["INT_ADD", "register:40f0:8", ["const:4596dc:8", "const:4:8"]]
- 004596dc ["CALL", null, ["callee:00c59380:8"]]
+ 004596ec ["INT_ADD", "register:40f0:8", ["const:4596ec:8", "const:4:8"]]
+ 004596ec ["CALL", null, ["callee:00c59380:8"]]
- 004596dc bytes 85fe1f94
+ 004596ec bytes 25ff1f94
~~~


<a id="compare-e3dbb7207335aea25a9ba9470c3491ca"></a>

### [`004599c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004599c8.md) → [`004599d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004599d8.md) FUN_004599d8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 10件 [`00459830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459830.md) [`00c0fe10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0f/00c0fe10.md) [`00c1005c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c10/00c1005c.md) [`00c102a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c10/00c102a8.md) [`00c104d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c10/00c104d8.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 10件 [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c10094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10094.md) [`00c102e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c102e0.md) [`00c1052c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1052c.md) [`00c1075c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1075c.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00459a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004599c8.md#insn-00459a38) · [`00459a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004599c8.md#insn-00459a84) · [`00459aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/004599c8.md#insn-00459aa4)
- 新版 [`00459a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004599d8.md#insn-00459a48) · [`00459a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004599d8.md#insn-00459a94) · [`00459ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004599d8.md#insn-00459ab4)

~~~diff
- 00459a38 ["COPY", "register:0:8", ["register:4040:8"]]
- 00459a38 ["INT_ADD", "register:40f0:8", ["const:459a38:8", "const:4:8"]]
- 00459a38 ["CALLIND", null, ["register:0:8"]]
+ 00459a48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00459a48 ["INT_ADD", "register:40f0:8", ["const:459a48:8", "const:4:8"]]
+ 00459a48 ["CALLIND", null, ["register:0:8"]]
- 00459a38 bytes 00013fd6
+ 00459a48 bytes 00013fd6
- 00459a84 ["INT_ADD", "register:40f0:8", ["const:459a84:8", "const:4:8"]]
- 00459a84 ["CALL", null, ["callee:00c591c0:8"]]
+ 00459a94 ["INT_ADD", "register:40f0:8", ["const:459a94:8", "const:4:8"]]
+ 00459a94 ["CALL", null, ["callee:00c591c0:8"]]
- 00459a84 bytes 2bfd1f94
+ 00459a94 bytes cbfd1f94
- 00459aa4 ["INT_ADD", "register:40f0:8", ["const:459aa4:8", "const:4:8"]]
- 00459aa4 ["CALL", null, ["callee:00c593c0:8"]]
+ 00459ab4 ["INT_ADD", "register:40f0:8", ["const:459ab4:8", "const:4:8"]]
+ 00459ab4 ["CALL", null, ["callee:00c593c0:8"]]
- 00459aa4 bytes a3fd1f94
+ 00459ab4 bytes 43fe1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86e78b4473c217cd68a44aaf7092dd84"></a>

### [`00459b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459b8c.md) → [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) FUN_00459b9c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 15件 [`00452238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452238.md) [`00453618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00453/00453618.md) [`00454010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00454/00454010.md) [`00497398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497398.md) [`00497474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497474.md) · 呼出先 2件 [`00459cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459cf4.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 15件 [`00452248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452248.md) [`00453628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453628.md) [`00454020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/00454020.md) [`004973a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004973a8.md) [`00497484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497484.md) · 呼出先 2件 [`00459d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459d04.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00459c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459b8c.md#insn-00459c08) · [`00459c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459b8c.md#insn-00459c64) · [`00459ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459b8c.md#insn-00459ca0)
- 新版 [`00459c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md#insn-00459c18) · [`00459c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md#insn-00459c74) · [`00459cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md#insn-00459cb0)

~~~diff
- 00459c08 ["INT_ADD", "register:40f0:8", ["const:459c08:8", "const:4:8"]]
- 00459c08 ["CALL", null, ["callee:00c59380:8"]]
+ 00459c18 ["INT_ADD", "register:40f0:8", ["const:459c18:8", "const:4:8"]]
+ 00459c18 ["CALL", null, ["callee:00c59380:8"]]
- 00459c08 bytes 3afd1f94
+ 00459c18 bytes dafd1f94
- 00459c64 ["INT_ADD", "register:40f0:8", ["const:459c64:8", "const:4:8"]]
- 00459c64 ["CALL", null, ["callee:00c59380:8"]]
+ 00459c74 ["INT_ADD", "register:40f0:8", ["const:459c74:8", "const:4:8"]]
+ 00459c74 ["CALL", null, ["callee:00c59380:8"]]
- 00459c64 bytes 23fd1f94
+ 00459c74 bytes c3fd1f94
- 00459ca0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00459ca0 ["INT_ADD", "register:40f0:8", ["const:459ca0:8", "const:4:8"]]
- 00459ca0 ["CALLIND", null, ["register:0:8"]]
+ 00459cb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00459cb0 ["INT_ADD", "register:40f0:8", ["const:459cb0:8", "const:4:8"]]
+ 00459cb0 ["CALLIND", null, ["register:0:8"]]
- 00459ca0 bytes 00013fd6
+ 00459cb0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e93d48471ba694b86b85d928b57b002e"></a>

### [`00459cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459cf4.md) → [`00459d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459d04.md) FUN_00459d04

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00459b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459b8c.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0045932c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045932c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0045933c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045933c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00459d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459cf4.md#insn-00459d34) · [`00459d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459cf4.md#insn-00459d54) · [`00459d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459cf4.md#insn-00459d88)
- 新版 [`00459d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459d04.md#insn-00459d44) · [`00459d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459d04.md#insn-00459d64) · [`00459d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459d04.md#insn-00459d98)

~~~diff
- 00459d34 ["INT_ADD", "register:40f0:8", ["const:459d34:8", "const:4:8"]]
- 00459d34 ["CALL", null, ["callee:0045933c:8"]]
+ 00459d44 ["INT_ADD", "register:40f0:8", ["const:459d44:8", "const:4:8"]]
+ 00459d44 ["CALL", null, ["callee:0045933c:8"]]
- 00459d34 bytes 7efdff97
+ 00459d44 bytes 7efdff97
- 00459d54 ["INT_ADD", "register:40f0:8", ["const:459d54:8", "const:4:8"]]
- 00459d54 ["CALL", null, ["callee:00c591c0:8"]]
+ 00459d64 ["INT_ADD", "register:40f0:8", ["const:459d64:8", "const:4:8"]]
+ 00459d64 ["CALL", null, ["callee:00c591c0:8"]]
- 00459d54 bytes 77fc1f94
+ 00459d64 bytes 17fd1f94
- 00459d88 ["INT_ADD", "register:40f0:8", ["const:459d88:8", "const:4:8"]]
- 00459d88 ["CALL", null, ["callee:0043be90:8"]]
+ 00459d98 ["INT_ADD", "register:40f0:8", ["const:459d98:8", "const:4:8"]]
+ 00459d98 ["CALL", null, ["callee:0043be90:8"]]
- 00459d88 bytes 3e88ff97
+ 00459d98 bytes 3e88ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3b9290be29b133d70b04da59e94154a"></a>

### [`00459e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459e30.md) → [`00459e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459e40.md) FUN_00459e40

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 10件 [`00452fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452fb4.md) [`00457bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00457/00457bd8.md) [`00458590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00458/00458590.md) [`0059607c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/0059607c.md) [`0059be44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059be44.md) · 呼出先 2件 [`00459f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459f98.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 10件 [`00452fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md) [`00457be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00457/00457be8.md) [`004585a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00458/004585a0.md) [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) [`0059be54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059be54.md) · 呼出先 2件 [`00459fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459fa8.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00459eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459e30.md#insn-00459eac) · [`00459f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459e30.md#insn-00459f08) · [`00459f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459e30.md#insn-00459f44)
- 新版 [`00459ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459e40.md#insn-00459ebc) · [`00459f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459e40.md#insn-00459f18) · [`00459f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459e40.md#insn-00459f54)

~~~diff
- 00459eac ["INT_ADD", "register:40f0:8", ["const:459eac:8", "const:4:8"]]
- 00459eac ["CALL", null, ["callee:00c59380:8"]]
+ 00459ebc ["INT_ADD", "register:40f0:8", ["const:459ebc:8", "const:4:8"]]
+ 00459ebc ["CALL", null, ["callee:00c59380:8"]]
- 00459eac bytes 91fc1f94
+ 00459ebc bytes 31fd1f94
- 00459f08 ["INT_ADD", "register:40f0:8", ["const:459f08:8", "const:4:8"]]
- 00459f08 ["CALL", null, ["callee:00c59380:8"]]
+ 00459f18 ["INT_ADD", "register:40f0:8", ["const:459f18:8", "const:4:8"]]
+ 00459f18 ["CALL", null, ["callee:00c59380:8"]]
- 00459f08 bytes 7afc1f94
+ 00459f18 bytes 1afd1f94
- 00459f44 ["COPY", "register:0:8", ["register:4040:8"]]
- 00459f44 ["INT_ADD", "register:40f0:8", ["const:459f44:8", "const:4:8"]]
- 00459f44 ["CALLIND", null, ["register:0:8"]]
+ 00459f54 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00459f54 ["INT_ADD", "register:40f0:8", ["const:459f54:8", "const:4:8"]]
+ 00459f54 ["CALLIND", null, ["register:0:8"]]
- 00459f44 bytes 00013fd6
+ 00459f54 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec452b9267cb94d6b0f554f25875f8ca"></a>

### [`00459f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459f98.md) → [`00459fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459fa8.md) FUN_00459fa8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00459e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459e30.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0045932c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045932c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00459e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459e40.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0045933c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045933c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00459fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459f98.md#insn-00459fd8) · [`00459ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459f98.md#insn-00459ff8) · [`0045a02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459f98.md#insn-0045a02c)
- 新版 [`00459fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459fa8.md#insn-00459fe8) · [`0045a008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459fa8.md#insn-0045a008) · [`0045a03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459fa8.md#insn-0045a03c)

~~~diff
- 00459fd8 ["INT_ADD", "register:40f0:8", ["const:459fd8:8", "const:4:8"]]
- 00459fd8 ["CALL", null, ["callee:0045933c:8"]]
+ 00459fe8 ["INT_ADD", "register:40f0:8", ["const:459fe8:8", "const:4:8"]]
+ 00459fe8 ["CALL", null, ["callee:0045933c:8"]]
- 00459fd8 bytes d5fcff97
+ 00459fe8 bytes d5fcff97
- 00459ff8 ["INT_ADD", "register:40f0:8", ["const:459ff8:8", "const:4:8"]]
- 00459ff8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0045a008 ["INT_ADD", "register:40f0:8", ["const:45a008:8", "const:4:8"]]
+ 0045a008 ["CALL", null, ["callee:00c591c0:8"]]
- 00459ff8 bytes cefb1f94
+ 0045a008 bytes 6efc1f94
- 0045a02c ["INT_ADD", "register:40f0:8", ["const:45a02c:8", "const:4:8"]]
- 0045a02c ["CALL", null, ["callee:0043be90:8"]]
+ 0045a03c ["INT_ADD", "register:40f0:8", ["const:45a03c:8", "const:4:8"]]
+ 0045a03c ["CALL", null, ["callee:0043be90:8"]]
- 0045a02c bytes 9587ff97
+ 0045a03c bytes 9587ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df1dd53ccf448d35ed324aea65e344f2"></a>

### [`0045a108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a108.md) → [`0045a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a118.md) FUN_0045a118

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59380.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045a118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a108.md#insn-0045a118)
- 新版 [`0045a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a118.md#insn-0045a128)

~~~diff
- 0045a118 ["INT_ADD", "register:40f0:8", ["const:45a118:8", "const:4:8"]]
- 0045a118 ["CALL", null, ["callee:00c59610:8"]]
+ 0045a128 ["INT_ADD", "register:40f0:8", ["const:45a128:8", "const:4:8"]]
+ 0045a128 ["CALL", null, ["callee:00c59610:8"]]
- 0045a118 bytes 9afc1f94
+ 0045a128 bytes 3afd1f94
~~~


<a id="compare-19e4d7edbfc129a451a31a3f84a9c7e0"></a>

### [`0045a300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a300.md) → [`0045a310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a310.md) FUN_0045a310

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0044fca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044f/0044fca8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0044fcb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fcb8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045a33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a300.md#insn-0045a33c)
- 新版 [`0045a34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a310.md#insn-0045a34c)

~~~diff
- 0045a33c ["COPY", "register:0:8", ["register:4040:8"]]
- 0045a33c ["INT_ADD", "register:40f0:8", ["const:45a33c:8", "const:4:8"]]
- 0045a33c ["CALLIND", null, ["register:0:8"]]
+ 0045a34c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045a34c ["INT_ADD", "register:40f0:8", ["const:45a34c:8", "const:4:8"]]
+ 0045a34c ["CALLIND", null, ["register:0:8"]]
- 0045a33c bytes 00013fd6
+ 0045a34c bytes 00013fd6
~~~


<a id="compare-4b5a69fb3cf34729cf88b69fb8083b24"></a>

### [`0045aea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aea4.md) → [`0045aeb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aeb4.md) FUN_0045aeb4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00450d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450d10.md) · 呼出先 2件 [`0045212c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/0045212c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) · 呼出先 2件 [`0045213c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/0045213c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045aeb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aea4.md#insn-0045aeb8)
- 新版 [`0045aec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aeb4.md#insn-0045aec8)

~~~diff
- 0045aeb8 ["INT_ADD", "register:40f0:8", ["const:45aeb8:8", "const:4:8"]]
- 0045aeb8 ["CALL", null, ["callee:0045213c:8"]]
+ 0045aec8 ["INT_ADD", "register:40f0:8", ["const:45aec8:8", "const:4:8"]]
+ 0045aec8 ["CALL", null, ["callee:0045213c:8"]]
- 0045aeb8 bytes 9ddcff97
+ 0045aec8 bytes 9ddcff97
~~~


<a id="compare-0e9432c0545b867766934337b8e86876"></a>

### [`0045b650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b650.md) → [`0045b660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b660.md) FUN_0045b660

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0045ae2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045ae2c.md) [`0045ae80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045ae80.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 2件 [`0045ae3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae3c.md) [`0045ae90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae90.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045b68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b650.md#insn-0045b68c) · [`0045b6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b650.md#insn-0045b6b8) · [`0045b6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b650.md#insn-0045b6e4)
- 新版 [`0045b69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b660.md#insn-0045b69c) · [`0045b6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b660.md#insn-0045b6c8) · [`0045b6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b660.md#insn-0045b6f4)

~~~diff
- 0045b68c ["INT_ADD", "register:40f0:8", ["const:45b68c:8", "const:4:8"]]
- 0045b68c ["CALL", null, ["callee:0043be90:8"]]
+ 0045b69c ["INT_ADD", "register:40f0:8", ["const:45b69c:8", "const:4:8"]]
+ 0045b69c ["CALL", null, ["callee:0043be90:8"]]
- 0045b68c bytes fd81ff97
+ 0045b69c bytes fd81ff97
- 0045b6b8 ["INT_ADD", "register:40f0:8", ["const:45b6b8:8", "const:4:8"]]
- 0045b6b8 ["CALL", null, ["callee:0043be90:8"]]
+ 0045b6c8 ["INT_ADD", "register:40f0:8", ["const:45b6c8:8", "const:4:8"]]
+ 0045b6c8 ["CALL", null, ["callee:0043be90:8"]]
- 0045b6b8 bytes f281ff97
+ 0045b6c8 bytes f281ff97
- 0045b6e4 ["INT_ADD", "register:40f0:8", ["const:45b6e4:8", "const:4:8"]]
- 0045b6e4 ["CALL", null, ["callee:0043be90:8"]]
+ 0045b6f4 ["INT_ADD", "register:40f0:8", ["const:45b6f4:8", "const:4:8"]]
+ 0045b6f4 ["CALL", null, ["callee:0043be90:8"]]
- 0045b6e4 bytes e781ff97
+ 0045b6f4 bytes e781ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cae795241dd3bade359fbea69c1015a4"></a>

### [`0045b890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b890.md) → [`0045b8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b8a0.md) FUN_0045b8a0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045b8cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b890.md#insn-0045b8cc) · [`0045b8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b890.md#insn-0045b8fc) · [`0045b910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b890.md#insn-0045b910)
- 新版 [`0045b8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b8a0.md#insn-0045b8dc) · [`0045b90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b8a0.md#insn-0045b90c) · [`0045b920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b8a0.md#insn-0045b920)

~~~diff
- 0045b8cc ["COPY", "register:0:8", ["register:4040:8"]]
- 0045b8cc ["INT_ADD", "register:40f0:8", ["const:45b8cc:8", "const:4:8"]]
- 0045b8cc ["CALLIND", null, ["register:0:8"]]
+ 0045b8dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045b8dc ["INT_ADD", "register:40f0:8", ["const:45b8dc:8", "const:4:8"]]
+ 0045b8dc ["CALLIND", null, ["register:0:8"]]
- 0045b8cc bytes 00013fd6
+ 0045b8dc bytes 00013fd6
- 0045b8fc ["COPY", "register:0:8", ["register:4040:8"]]
- 0045b8fc ["INT_ADD", "register:40f0:8", ["const:45b8fc:8", "const:4:8"]]
- 0045b8fc ["CALLIND", null, ["register:0:8"]]
+ 0045b90c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045b90c ["INT_ADD", "register:40f0:8", ["const:45b90c:8", "const:4:8"]]
+ 0045b90c ["CALLIND", null, ["register:0:8"]]
- 0045b8fc bytes 00013fd6
+ 0045b90c bytes 00013fd6
- 0045b910 ["INT_ADD", "register:40f0:8", ["const:45b910:8", "const:4:8"]]
- 0045b910 ["CALL", null, ["callee:00c55020:8"]]
+ 0045b920 ["INT_ADD", "register:40f0:8", ["const:45b920:8", "const:4:8"]]
+ 0045b920 ["CALL", null, ["callee:00c55020:8"]]
- 0045b910 bytes 20e51f94
+ 0045b920 bytes c0e51f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-206e31dfcc56006a2593e7328bbacd43"></a>

### [`0045b970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b970.md) → [`0045b980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b980.md) FUN_0045b980

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005adbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adbd0.md) [`005aecd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aecd4.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045b98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b970.md#insn-0045b98c) · [`0045b9ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b970.md#insn-0045b9ac)
- 新版 [`0045b99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b980.md#insn-0045b99c) · [`0045b9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b980.md#insn-0045b9bc)

~~~diff
- 0045b98c ["INT_ADD", "register:40f0:8", ["const:45b98c:8", "const:4:8"]]
- 0045b98c ["CALL", null, ["callee:00c55020:8"]]
+ 0045b99c ["INT_ADD", "register:40f0:8", ["const:45b99c:8", "const:4:8"]]
+ 0045b99c ["CALL", null, ["callee:00c55020:8"]]
- 0045b98c bytes 01e51f94
+ 0045b99c bytes a1e51f94
- 0045b9ac ["COPY", "register:0:8", ["register:4040:8"]]
- 0045b9ac ["INT_ADD", "register:40f0:8", ["const:45b9ac:8", "const:4:8"]]
- 0045b9ac ["CALLIND", null, ["register:0:8"]]
+ 0045b9bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045b9bc ["INT_ADD", "register:40f0:8", ["const:45b9bc:8", "const:4:8"]]
+ 0045b9bc ["CALLIND", null, ["register:0:8"]]
- 0045b9ac bytes 00013fd6
+ 0045b9bc bytes 00013fd6
~~~


<a id="compare-376b27609cec6e2c1b088ba93246fce2"></a>

### [`0045bc0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bc0c.md) → [`0045bc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc1c.md) FUN_0045bc1c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0045aecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aecc.md) · 呼出先 2件 [`0045c00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c00c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0045aedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md) · 呼出先 2件 [`0045c01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c01c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045bc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bc0c.md#insn-0045bc20)
- 新版 [`0045bc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc1c.md#insn-0045bc30)

~~~diff
- 0045bc20 ["INT_ADD", "register:40f0:8", ["const:45bc20:8", "const:4:8"]]
- 0045bc20 ["CALL", null, ["callee:0045c01c:8"]]
+ 0045bc30 ["INT_ADD", "register:40f0:8", ["const:45bc30:8", "const:4:8"]]
+ 0045bc30 ["CALL", null, ["callee:0045c01c:8"]]
- 0045bc20 bytes fb000094
+ 0045bc30 bytes fb000094
~~~


<a id="compare-d358d8749e629c566995925a1ef755f4"></a>

### [`0045be5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045be5c.md) → [`0045be6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045be6c.md) FUN_0045be6c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0045bb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bb94.md) [`0045bbe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bbe8.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 2件 [`0045bba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bba4.md) [`0045bbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bbf8.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045be98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045be5c.md#insn-0045be98) · [`0045bec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045be5c.md#insn-0045bec4) · [`0045bee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045be5c.md#insn-0045bee0)
- 新版 [`0045bea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045be6c.md#insn-0045bea8) · [`0045bed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045be6c.md#insn-0045bed4) · [`0045bef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045be6c.md#insn-0045bef0)

~~~diff
- 0045be98 ["INT_ADD", "register:40f0:8", ["const:45be98:8", "const:4:8"]]
- 0045be98 ["CALL", null, ["callee:0043be90:8"]]
+ 0045bea8 ["INT_ADD", "register:40f0:8", ["const:45bea8:8", "const:4:8"]]
+ 0045bea8 ["CALL", null, ["callee:0043be90:8"]]
- 0045be98 bytes fa7fff97
+ 0045bea8 bytes fa7fff97
- 0045bec4 ["INT_ADD", "register:40f0:8", ["const:45bec4:8", "const:4:8"]]
- 0045bec4 ["CALL", null, ["callee:0043be90:8"]]
+ 0045bed4 ["INT_ADD", "register:40f0:8", ["const:45bed4:8", "const:4:8"]]
+ 0045bed4 ["CALL", null, ["callee:0043be90:8"]]
- 0045bec4 bytes ef7fff97
+ 0045bed4 bytes ef7fff97
- 0045bee0 ["INT_ADD", "register:40f0:8", ["const:45bee0:8", "const:4:8"]]
- 0045bee0 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0045bef0 ["INT_ADD", "register:40f0:8", ["const:45bef0:8", "const:4:8"]]
+ 0045bef0 ["CALL", null, ["callee:00c54ff0:8"]]
- 0045bee0 bytes a0e31f94
+ 0045bef0 bytes 40e41f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-422585e586909b4c92bb92ffcddec740"></a>

### [`0045c00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c00c.md) → [`0045c01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c01c.md) FUN_0045c01c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0045bc04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bc04.md) [`0045bc0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bc0c.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`0045bc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc14.md) [`0045bc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc1c.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045c048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c00c.md#insn-0045c048) · [`0045c078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c00c.md#insn-0045c078) · [`0045c08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c00c.md#insn-0045c08c)
- 新版 [`0045c058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c01c.md#insn-0045c058) · [`0045c088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c01c.md#insn-0045c088) · [`0045c09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c01c.md#insn-0045c09c)

~~~diff
- 0045c048 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045c048 ["INT_ADD", "register:40f0:8", ["const:45c048:8", "const:4:8"]]
- 0045c048 ["CALLIND", null, ["register:0:8"]]
+ 0045c058 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045c058 ["INT_ADD", "register:40f0:8", ["const:45c058:8", "const:4:8"]]
+ 0045c058 ["CALLIND", null, ["register:0:8"]]
- 0045c048 bytes 00013fd6
+ 0045c058 bytes 00013fd6
- 0045c078 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045c078 ["INT_ADD", "register:40f0:8", ["const:45c078:8", "const:4:8"]]
- 0045c078 ["CALLIND", null, ["register:0:8"]]
+ 0045c088 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045c088 ["INT_ADD", "register:40f0:8", ["const:45c088:8", "const:4:8"]]
+ 0045c088 ["CALLIND", null, ["register:0:8"]]
- 0045c078 bytes 00013fd6
+ 0045c088 bytes 00013fd6
- 0045c08c ["INT_ADD", "register:40f0:8", ["const:45c08c:8", "const:4:8"]]
- 0045c08c ["CALL", null, ["callee:00c55020:8"]]
+ 0045c09c ["INT_ADD", "register:40f0:8", ["const:45c09c:8", "const:4:8"]]
+ 0045c09c ["CALL", null, ["callee:00c55020:8"]]
- 0045c08c bytes 41e31f94
+ 0045c09c bytes e1e31f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-153323ddb820fbdc124c3f89274460e5"></a>

### [`0045c18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c18c.md) → [`0045c19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c19c.md) FUN_0045c19c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0045c13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c13c.md) [`0045c158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c158.md) [`0045c18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c18c.md) · 呼出先 2件 [`0045c18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c18c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`0045c14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c14c.md) [`0045c168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c168.md) [`0045c19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c19c.md) · 呼出先 2件 [`0045c19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c19c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045c1a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c18c.md#insn-0045c1a8) · [`0045c1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c18c.md#insn-0045c1b4) · [`0045c1cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c18c.md#insn-0045c1cc)
- 新版 [`0045c1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c19c.md#insn-0045c1b8) · [`0045c1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c19c.md#insn-0045c1c4) · [`0045c1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c19c.md#insn-0045c1dc)

~~~diff
- 0045c1a8 ["INT_ADD", "register:40f0:8", ["const:45c1a8:8", "const:4:8"]]
- 0045c1a8 ["CALL", null, ["local:b0:8"]]
+ 0045c1b8 ["INT_ADD", "register:40f0:8", ["const:45c1b8:8", "const:4:8"]]
+ 0045c1b8 ["CALL", null, ["local:b0:8"]]
- 0045c1a8 bytes f9ffff97
+ 0045c1b8 bytes f9ffff97
- 0045c1b4 ["INT_ADD", "register:40f0:8", ["const:45c1b4:8", "const:4:8"]]
- 0045c1b4 ["CALL", null, ["local:b0:8"]]
+ 0045c1c4 ["INT_ADD", "register:40f0:8", ["const:45c1c4:8", "const:4:8"]]
+ 0045c1c4 ["CALL", null, ["local:b0:8"]]
- 0045c1b4 bytes f6ffff97
+ 0045c1c4 bytes f6ffff97
- 0045c1cc ["COPY", "register:0:8", ["register:4040:8"]]
- 0045c1cc ["INT_ADD", "register:40f0:8", ["const:45c1cc:8", "const:4:8"]]
- 0045c1cc ["CALLIND", null, ["register:0:8"]]
+ 0045c1dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045c1dc ["INT_ADD", "register:40f0:8", ["const:45c1dc:8", "const:4:8"]]
+ 0045c1dc ["CALLIND", null, ["register:0:8"]]
- 0045c1cc bytes 00013fd6
+ 0045c1dc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-898857080f328abcf299afae0fca8050"></a>

### [`0045c3c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c3c8.md) → [`0045c3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c3d8.md) FUN_0045c3d8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00452238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452238.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00452248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452248.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045c404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c3c8.md#insn-0045c404)
- 新版 [`0045c414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c3d8.md#insn-0045c414)

~~~diff
- 0045c404 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045c404 ["INT_ADD", "register:40f0:8", ["const:45c404:8", "const:4:8"]]
- 0045c404 ["CALLIND", null, ["register:0:8"]]
+ 0045c414 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045c414 ["INT_ADD", "register:40f0:8", ["const:45c414:8", "const:4:8"]]
+ 0045c414 ["CALLIND", null, ["register:0:8"]]
- 0045c404 bytes 00013fd6
+ 0045c414 bytes 00013fd6
~~~


<a id="compare-701e37b1594f6f2a99d5084a14682533"></a>

### [`0045cc18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cc18.md) → [`0045cc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cc28.md) FUN_0045cc28

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00452238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452238.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00452248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452248.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045cc54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cc18.md#insn-0045cc54)
- 新版 [`0045cc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cc28.md#insn-0045cc64)

~~~diff
- 0045cc54 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045cc54 ["INT_ADD", "register:40f0:8", ["const:45cc54:8", "const:4:8"]]
- 0045cc54 ["CALLIND", null, ["register:0:8"]]
+ 0045cc64 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045cc64 ["INT_ADD", "register:40f0:8", ["const:45cc64:8", "const:4:8"]]
+ 0045cc64 ["CALLIND", null, ["register:0:8"]]
- 0045cc54 bytes 00013fd6
+ 0045cc64 bytes 00013fd6
~~~


<a id="compare-cf547b170cd8d2e21b6a22cb2578ee70"></a>

### [`0045cc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cc68.md) → [`0045cc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cc78.md) FUN_0045cc78

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00a1b6a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a1b/00a1b6a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045cca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cc68.md#insn-0045cca0) · [`0045ccb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cc68.md#insn-0045ccb4) · [`0045ccb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cc68.md#insn-0045ccb8)
- 新版 [`0045ccb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cc78.md#insn-0045ccb0) · [`0045ccc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cc78.md#insn-0045ccc4) · [`0045ccc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cc78.md#insn-0045ccc8)

~~~diff
- 0045cca0 ["INT_ADD", "register:40f0:8", ["const:45cca0:8", "const:4:8"]]
- 0045cca0 ["CALL", null, ["callee:00852654:8"]]
+ 0045ccb0 ["INT_ADD", "register:40f0:8", ["const:45ccb0:8", "const:4:8"]]
+ 0045ccb0 ["CALL", null, ["callee:00852654:8"]]
- 0045cca0 bytes 17d60f94
+ 0045ccb0 bytes 69d60f94
- 0045ccb4 ["INT_ADD", "register:40f0:8", ["const:45ccb4:8", "const:4:8"]]
- 0045ccb4 ["CALL", null, ["callee:00852654:8"]]
+ 0045ccc4 ["INT_ADD", "register:40f0:8", ["const:45ccc4:8", "const:4:8"]]
+ 0045ccc4 ["CALL", null, ["callee:00852654:8"]]
- 0045ccb4 bytes 12d60f94
+ 0045ccc4 bytes 64d60f94
- 0045ccb8 ["INT_ADD", "register:40f0:8", ["const:45ccb8:8", "const:4:8"]]
- 0045ccb8 ["CALL", null, ["callee:00a1ba0c:8"]]
+ 0045ccc8 ["INT_ADD", "register:40f0:8", ["const:45ccc8:8", "const:4:8"]]
+ 0045ccc8 ["CALL", null, ["callee:00a1ba0c:8"]]
- 0045ccb8 bytes 7bfa1694
+ 0045ccc8 bytes 51fb1694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc9e6322dd6e0971fccc6524308d19e1"></a>

### [`0045cdf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cdf8.md) → [`0045ce08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ce08.md) FUN_0045ce08

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00452848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452848.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0045d0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d0ec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00452858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452858.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0045d0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d0fc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045ce9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cdf8.md#insn-0045ce9c) · [`0045ced4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cdf8.md#insn-0045ced4) · [`0045cf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cdf8.md#insn-0045cf00)
- 新版 [`0045ceac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ce08.md#insn-0045ceac) · [`0045cee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ce08.md#insn-0045cee4) · [`0045cf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ce08.md#insn-0045cf10)

~~~diff
- 0045ce9c ["INT_ADD", "register:40f0:8", ["const:45ce9c:8", "const:4:8"]]
- 0045ce9c ["CALL", null, ["callee:00c591c0:8"]]
+ 0045ceac ["INT_ADD", "register:40f0:8", ["const:45ceac:8", "const:4:8"]]
+ 0045ceac ["CALL", null, ["callee:00c591c0:8"]]
- 0045ce9c bytes 25f01f94
+ 0045ceac bytes c5f01f94
- 0045ced4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045ced4 ["INT_ADD", "register:40f0:8", ["const:45ced4:8", "const:4:8"]]
- 0045ced4 ["CALLIND", null, ["register:0:8"]]
+ 0045cee4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045cee4 ["INT_ADD", "register:40f0:8", ["const:45cee4:8", "const:4:8"]]
+ 0045cee4 ["CALLIND", null, ["register:0:8"]]
- 0045ced4 bytes 00013fd6
+ 0045cee4 bytes 00013fd6
- 0045cf00 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045cf00 ["INT_ADD", "register:40f0:8", ["const:45cf00:8", "const:4:8"]]
- 0045cf00 ["CALLIND", null, ["register:0:8"]]
+ 0045cf10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045cf10 ["INT_ADD", "register:40f0:8", ["const:45cf10:8", "const:4:8"]]
+ 0045cf10 ["CALLIND", null, ["register:0:8"]]
- 0045cf00 bytes 00013fd6
+ 0045cf10 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f17fd64b5b0426059a8d022b6583ad1a"></a>

### [`0045d2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d2d4.md) → [`0045d2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d2e4.md) FUN_0045d2e4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00452848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452848.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00452858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452858.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045d310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d2d4.md#insn-0045d310)
- 新版 [`0045d320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d2e4.md#insn-0045d320)

~~~diff
- 0045d310 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045d310 ["INT_ADD", "register:40f0:8", ["const:45d310:8", "const:4:8"]]
- 0045d310 ["CALLIND", null, ["register:0:8"]]
+ 0045d320 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045d320 ["INT_ADD", "register:40f0:8", ["const:45d320:8", "const:4:8"]]
+ 0045d320 ["CALLIND", null, ["register:0:8"]]
- 0045d310 bytes 00013fd6
+ 0045d320 bytes 00013fd6
~~~


<a id="compare-b9325e1a1400e03b7cde241abad00e0c"></a>

### [`0045dcc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045dcc4.md) → [`0045dcd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dcd4.md) FUN_0045dcd4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00452848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452848.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00452858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452858.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045dd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045dcc4.md#insn-0045dd00)
- 新版 [`0045dd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dcd4.md#insn-0045dd10)

~~~diff
- 0045dd00 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045dd00 ["INT_ADD", "register:40f0:8", ["const:45dd00:8", "const:4:8"]]
- 0045dd00 ["CALLIND", null, ["register:0:8"]]
+ 0045dd10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045dd10 ["INT_ADD", "register:40f0:8", ["const:45dd10:8", "const:4:8"]]
+ 0045dd10 ["CALLIND", null, ["register:0:8"]]
- 0045dd00 bytes 00013fd6
+ 0045dd10 bytes 00013fd6
~~~


<a id="compare-c88607b25b4c169df868438411f0cbd2"></a>

### [`0045ded8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045ded8.md) → [`0045dee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dee8.md) FUN_0045dee8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00452fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452fb4.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0045e1cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e1cc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00452fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0045e1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1dc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045df7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045ded8.md#insn-0045df7c) · [`0045dfb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045ded8.md#insn-0045dfb4) · [`0045dfe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045ded8.md#insn-0045dfe0)
- 新版 [`0045df8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dee8.md#insn-0045df8c) · [`0045dfc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dee8.md#insn-0045dfc4) · [`0045dff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dee8.md#insn-0045dff0)

~~~diff
- 0045df7c ["INT_ADD", "register:40f0:8", ["const:45df7c:8", "const:4:8"]]
- 0045df7c ["CALL", null, ["callee:00c591c0:8"]]
+ 0045df8c ["INT_ADD", "register:40f0:8", ["const:45df8c:8", "const:4:8"]]
+ 0045df8c ["CALL", null, ["callee:00c591c0:8"]]
- 0045df7c bytes edeb1f94
+ 0045df8c bytes 8dec1f94
- 0045dfb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045dfb4 ["INT_ADD", "register:40f0:8", ["const:45dfb4:8", "const:4:8"]]
- 0045dfb4 ["CALLIND", null, ["register:0:8"]]
+ 0045dfc4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045dfc4 ["INT_ADD", "register:40f0:8", ["const:45dfc4:8", "const:4:8"]]
+ 0045dfc4 ["CALLIND", null, ["register:0:8"]]
- 0045dfb4 bytes 00013fd6
+ 0045dfc4 bytes 00013fd6
- 0045dfe0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045dfe0 ["INT_ADD", "register:40f0:8", ["const:45dfe0:8", "const:4:8"]]
- 0045dfe0 ["CALLIND", null, ["register:0:8"]]
+ 0045dff0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045dff0 ["INT_ADD", "register:40f0:8", ["const:45dff0:8", "const:4:8"]]
+ 0045dff0 ["CALLIND", null, ["register:0:8"]]
- 0045dfe0 bytes 00013fd6
+ 0045dff0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc6c090ae78fe398408d751bb7681734"></a>

### [`0045f39c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f39c.md) → [`0045f3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f3ac.md) FUN_0045f3ac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0045fe3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fe3c.md) · 呼出先 6件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md)
- 新版 呼出元 1件 [`0045fe4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fe4c.md) · 呼出先 6件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045f3c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f39c.md#insn-0045f3c8) · [`0045f3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f39c.md#insn-0045f3e0) · [`0045f428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f39c.md#insn-0045f428)
- 新版 [`0045f3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f3ac.md#insn-0045f3d8) · [`0045f3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f3ac.md#insn-0045f3f0) · [`0045f438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f3ac.md#insn-0045f438)

~~~diff
- 0045f3c8 ["INT_ADD", "register:40f0:8", ["const:45f3c8:8", "const:4:8"]]
- 0045f3c8 ["CALL", null, ["callee:00c59410:8"]]
+ 0045f3d8 ["INT_ADD", "register:40f0:8", ["const:45f3d8:8", "const:4:8"]]
+ 0045f3d8 ["CALL", null, ["callee:00c59410:8"]]
- 0045f3c8 bytes 6ee71f94
+ 0045f3d8 bytes 0ee81f94
- 0045f3e0 ["INT_ADD", "register:40f0:8", ["const:45f3e0:8", "const:4:8"]]
- 0045f3e0 ["CALL", null, ["callee:00c59620:8"]]
+ 0045f3f0 ["INT_ADD", "register:40f0:8", ["const:45f3f0:8", "const:4:8"]]
+ 0045f3f0 ["CALL", null, ["callee:00c59620:8"]]
- 0045f3e0 bytes ece71f94
+ 0045f3f0 bytes 8ce81f94
- 0045f428 ["INT_ADD", "register:40f0:8", ["const:45f428:8", "const:4:8"]]
- 0045f428 ["CALL", null, ["callee:00c596b0:8"]]
+ 0045f438 ["INT_ADD", "register:40f0:8", ["const:45f438:8", "const:4:8"]]
+ 0045f438 ["CALL", null, ["callee:00c596b0:8"]]
- 0045f428 bytes fee71f94
+ 0045f438 bytes 9ee81f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2c3135725ac4f1fe9bdc06981b68ead"></a>

### [`0045f678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f678.md) → [`0045f688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f688.md) FUN_0045f688

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00453618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00453/00453618.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00453628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453628.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045f6b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f678.md#insn-0045f6b4)
- 新版 [`0045f6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f688.md#insn-0045f6c4)

~~~diff
- 0045f6b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045f6b4 ["INT_ADD", "register:40f0:8", ["const:45f6b4:8", "const:4:8"]]
- 0045f6b4 ["CALLIND", null, ["register:0:8"]]
+ 0045f6c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045f6c4 ["INT_ADD", "register:40f0:8", ["const:45f6c4:8", "const:4:8"]]
+ 0045f6c4 ["CALLIND", null, ["register:0:8"]]
- 0045f6b4 bytes 00013fd6
+ 0045f6c4 bytes 00013fd6
~~~


<a id="compare-3d4dde865656fbb65c1dc5731fe7b8ac"></a>

### [`0045f6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f6c8.md) → [`0045f6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f6d8.md) FUN_0045f6d8

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0045e9c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e9c8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0045e9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e9d8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045f720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f6c8.md#insn-0045f720) · [`0045f74c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f6c8.md#insn-0045f74c) · [`0045f784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f6c8.md#insn-0045f784)
- 新版 [`0045f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f6d8.md#insn-0045f730) · [`0045f75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f6d8.md#insn-0045f75c) · [`0045f794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f6d8.md#insn-0045f794)

~~~diff
- 0045f720 ["INT_ADD", "register:40f0:8", ["const:45f720:8", "const:4:8"]]
- 0045f720 ["CALL", null, ["callee:004413fc:8"]]
+ 0045f730 ["INT_ADD", "register:40f0:8", ["const:45f730:8", "const:4:8"]]
+ 0045f730 ["CALL", null, ["callee:004413fc:8"]]
- 0045f720 bytes 3387ff97
+ 0045f730 bytes 3387ff97
- 0045f74c ["INT_ADD", "register:40f0:8", ["const:45f74c:8", "const:4:8"]]
- 0045f74c ["CALL", null, ["callee:00c591e0:8"]]
+ 0045f75c ["INT_ADD", "register:40f0:8", ["const:45f75c:8", "const:4:8"]]
+ 0045f75c ["CALL", null, ["callee:00c591e0:8"]]
- 0045f74c bytes 01e61f94
+ 0045f75c bytes a1e61f94
- 0045f784 ["INT_ADD", "register:40f0:8", ["const:45f784:8", "const:4:8"]]
- 0045f784 ["CALL", null, ["callee:004413fc:8"]]
+ 0045f794 ["INT_ADD", "register:40f0:8", ["const:45f794:8", "const:4:8"]]
+ 0045f794 ["CALL", null, ["callee:004413fc:8"]]
- 0045f784 bytes 1a87ff97
+ 0045f794 bytes 1a87ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3cf227a5634b83592ceafb2337acc65"></a>

### [`0045fb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fb60.md) → [`0045fb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fb70.md) FUN_0045fb70

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00453618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00453/00453618.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00453628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00453/00453628.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0045fb9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fb60.md#insn-0045fb9c)
- 新版 [`0045fbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fb70.md#insn-0045fbac)

~~~diff
- 0045fb9c ["COPY", "register:0:8", ["register:4040:8"]]
- 0045fb9c ["INT_ADD", "register:40f0:8", ["const:45fb9c:8", "const:4:8"]]
- 0045fb9c ["CALLIND", null, ["register:0:8"]]
+ 0045fbac ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045fbac ["INT_ADD", "register:40f0:8", ["const:45fbac:8", "const:4:8"]]
+ 0045fbac ["CALLIND", null, ["register:0:8"]]
- 0045fb9c bytes 00013fd6
+ 0045fbac bytes 00013fd6
~~~


