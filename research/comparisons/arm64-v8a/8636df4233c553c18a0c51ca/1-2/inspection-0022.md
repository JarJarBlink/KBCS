# v16.0.3 → v16.0.4 · 要調査の変更候補 (22)

[一覧の目次](README.md)

<a id="compare-2253f2d4b63d9f99e51fea0e473bc2d7"></a>

### [`006a03f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a03f8.md) → [`006a0408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0408.md) FUN_006a0408

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0069f31c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0069f/0069f31c.md) [`006a3258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3258.md) [`006a35e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a35e4.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`0069f32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f32c.md) [`006a3268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3268.md) [`006a35f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a35f4.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a0494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a03f8.md#insn-006a0494) · [`006a04e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a03f8.md#insn-006a04e4) · [`006a0520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a03f8.md#insn-006a0520)
- 新版 [`006a04a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0408.md#insn-006a04a4) · [`006a04f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0408.md#insn-006a04f4) · [`006a0530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0408.md#insn-006a0530)

~~~diff
- 006a0494 ["COPY", "register:0:8", ["register:4040:8"]]
- 006a0494 ["INT_ADD", "register:40f0:8", ["const:6a0494:8", "const:4:8"]]
- 006a0494 ["CALLIND", null, ["register:0:8"]]
+ 006a04a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a04a4 ["INT_ADD", "register:40f0:8", ["const:6a04a4:8", "const:4:8"]]
+ 006a04a4 ["CALLIND", null, ["register:0:8"]]
- 006a0494 bytes 00013fd6
+ 006a04a4 bytes 00013fd6
- 006a04e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 006a04e4 ["INT_ADD", "register:40f0:8", ["const:6a04e4:8", "const:4:8"]]
- 006a04e4 ["CALLIND", null, ["register:0:8"]]
+ 006a04f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a04f4 ["INT_ADD", "register:40f0:8", ["const:6a04f4:8", "const:4:8"]]
+ 006a04f4 ["CALLIND", null, ["register:0:8"]]
- 006a04e4 bytes 00013fd6
+ 006a04f4 bytes 00013fd6
- 006a0520 ["COPY", "register:0:8", ["register:4040:8"]]
- 006a0520 ["INT_ADD", "register:40f0:8", ["const:6a0520:8", "const:4:8"]]
- 006a0520 ["CALLIND", null, ["register:0:8"]]
+ 006a0530 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a0530 ["INT_ADD", "register:40f0:8", ["const:6a0530:8", "const:4:8"]]
+ 006a0530 ["CALLIND", null, ["register:0:8"]]
- 006a0520 bytes 00013fd6
+ 006a0530 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94ee3dac2538dc726f88cc09151e0240"></a>

### [`006a064c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a064c.md) → [`006a065c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a065c.md) FUN_006a065c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00699d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00699/00699d10.md) [`006a064c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a064c.md) [`00849a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849a30.md) · 呼出先 2件 [`006a064c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a064c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`00699d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00699/00699d20.md) [`006a065c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a065c.md) [`00849b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849b88.md) · 呼出先 2件 [`006a065c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a065c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a0668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a064c.md#insn-006a0668) · [`006a0674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a064c.md#insn-006a0674) · [`006a0684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a064c.md#insn-006a0684)
- 新版 [`006a0678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a065c.md#insn-006a0678) · [`006a0684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a065c.md#insn-006a0684) · [`006a0694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a065c.md#insn-006a0694)

~~~diff
- 006a0668 ["INT_ADD", "register:40f0:8", ["const:6a0668:8", "const:4:8"]]
- 006a0668 ["CALL", null, ["local:b0:8"]]
+ 006a0678 ["INT_ADD", "register:40f0:8", ["const:6a0678:8", "const:4:8"]]
+ 006a0678 ["CALL", null, ["local:b0:8"]]
- 006a0668 bytes f9ffff97
+ 006a0678 bytes f9ffff97
- 006a0674 ["INT_ADD", "register:40f0:8", ["const:6a0674:8", "const:4:8"]]
- 006a0674 ["CALL", null, ["local:b0:8"]]
+ 006a0684 ["INT_ADD", "register:40f0:8", ["const:6a0684:8", "const:4:8"]]
+ 006a0684 ["CALL", null, ["local:b0:8"]]
- 006a0674 bytes f6ffff97
+ 006a0684 bytes f6ffff97
- 006a0684 ["INT_ADD", "register:40f0:8", ["const:6a0684:8", "const:4:8"]]
- 006a0684 ["CALL", null, ["callee:00c591e0:8"]]
+ 006a0694 ["INT_ADD", "register:40f0:8", ["const:6a0694:8", "const:4:8"]]
+ 006a0694 ["CALL", null, ["callee:00c591e0:8"]]
- 006a0684 bytes 33e21694
+ 006a0694 bytes d3e21694
~~~


<a id="compare-af5447b523b14c77691848c7b0094749"></a>

### [`006a069c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a069c.md) → [`006a06ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a06ac.md) FUN_006a06ac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00699d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00699/00699d10.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006a08b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a08b0.md) [`006a0a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0a68.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00699d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00699/00699d20.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006a08c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a08c0.md) [`006a0a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0a78.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a0754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a069c.md#insn-006a0754) · [`006a07cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a069c.md#insn-006a07cc) · [`006a07fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a069c.md#insn-006a07fc)
- 新版 [`006a0764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a06ac.md#insn-006a0764) · [`006a07dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a06ac.md#insn-006a07dc) · [`006a080c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a06ac.md#insn-006a080c)

~~~diff
- 006a0754 ["INT_ADD", "register:40f0:8", ["const:6a0754:8", "const:4:8"]]
- 006a0754 ["CALL", null, ["callee:00c591c0:8"]]
+ 006a0764 ["INT_ADD", "register:40f0:8", ["const:6a0764:8", "const:4:8"]]
+ 006a0764 ["CALL", null, ["callee:00c591c0:8"]]
- 006a0754 bytes f7e11694
+ 006a0764 bytes 97e21694
- 006a07cc ["INT_ADD", "register:40f0:8", ["const:6a07cc:8", "const:4:8"]]
- 006a07cc ["CALL", null, ["callee:006a08c0:8"]]
+ 006a07dc ["INT_ADD", "register:40f0:8", ["const:6a07dc:8", "const:4:8"]]
+ 006a07dc ["CALL", null, ["callee:006a08c0:8"]]
- 006a07cc bytes 39000094
+ 006a07dc bytes 39000094
- 006a07fc ["INT_ADD", "register:40f0:8", ["const:6a07fc:8", "const:4:8"]]
- 006a07fc ["CALL", null, ["callee:00c591e0:8"]]
+ 006a080c ["INT_ADD", "register:40f0:8", ["const:6a080c:8", "const:4:8"]]
+ 006a080c ["CALL", null, ["callee:00c591e0:8"]]
- 006a07fc bytes d5e11694
+ 006a080c bytes 75e21694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d88bd6661b10c38ed8f342e74932c998"></a>

### [`006a08b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a08b0.md) → [`006a08c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a08c0.md) FUN_006a08c0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006a069c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a069c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`006a06ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a06ac.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a0968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a08b0.md#insn-006a0968) · [`006a0978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a08b0.md#insn-006a0978) · [`006a0988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a08b0.md#insn-006a0988)
- 新版 [`006a0978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a08c0.md#insn-006a0978) · [`006a0988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a08c0.md#insn-006a0988) · [`006a0998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a08c0.md#insn-006a0998)

~~~diff
- 006a0968 ["INT_ADD", "register:40f0:8", ["const:6a0968:8", "const:4:8"]]
- 006a0968 ["CALL", null, ["callee:00c591e0:8"]]
+ 006a0978 ["INT_ADD", "register:40f0:8", ["const:6a0978:8", "const:4:8"]]
+ 006a0978 ["CALL", null, ["callee:00c591e0:8"]]
- 006a0968 bytes 7ae11694
+ 006a0978 bytes 1ae21694
- 006a0978 ["INT_ADD", "register:40f0:8", ["const:6a0978:8", "const:4:8"]]
- 006a0978 ["CALL", null, ["callee:00c591e0:8"]]
+ 006a0988 ["INT_ADD", "register:40f0:8", ["const:6a0988:8", "const:4:8"]]
+ 006a0988 ["CALL", null, ["callee:00c591e0:8"]]
- 006a0978 bytes 76e11694
+ 006a0988 bytes 16e21694
- 006a0988 ["INT_ADD", "register:40f0:8", ["const:6a0988:8", "const:4:8"]]
- 006a0988 ["CALL", null, ["callee:00c591e0:8"]]
+ 006a0998 ["INT_ADD", "register:40f0:8", ["const:6a0998:8", "const:4:8"]]
+ 006a0998 ["CALL", null, ["callee:00c591e0:8"]]
- 006a0988 bytes 72e11694
+ 006a0998 bytes 12e21694
~~~


<a id="compare-bd0c8d75e424e33237bc8aa970c9aca1"></a>

### [`006a09dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a09dc.md) → [`006a09ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a09ec.md) FUN_006a09ec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a0a18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a09dc.md#insn-006a0a18) · [`006a0a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a09dc.md#insn-006a0a28) · [`006a0a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a09dc.md#insn-006a0a38)
- 新版 [`006a0a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a09ec.md#insn-006a0a28) · [`006a0a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a09ec.md#insn-006a0a38) · [`006a0a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a09ec.md#insn-006a0a48)

~~~diff
- 006a0a18 ["INT_ADD", "register:40f0:8", ["const:6a0a18:8", "const:4:8"]]
- 006a0a18 ["CALL", null, ["callee:00c591e0:8"]]
+ 006a0a28 ["INT_ADD", "register:40f0:8", ["const:6a0a28:8", "const:4:8"]]
+ 006a0a28 ["CALL", null, ["callee:00c591e0:8"]]
- 006a0a18 bytes 4ee11694
+ 006a0a28 bytes eee11694
- 006a0a28 ["INT_ADD", "register:40f0:8", ["const:6a0a28:8", "const:4:8"]]
- 006a0a28 ["CALL", null, ["callee:00c591e0:8"]]
+ 006a0a38 ["INT_ADD", "register:40f0:8", ["const:6a0a38:8", "const:4:8"]]
+ 006a0a38 ["CALL", null, ["callee:00c591e0:8"]]
- 006a0a28 bytes 4ae11694
+ 006a0a38 bytes eae11694
- 006a0a38 ["INT_ADD", "register:40f0:8", ["const:6a0a38:8", "const:4:8"]]
- 006a0a38 ["CALL", null, ["callee:00c591e0:8"]]
+ 006a0a48 ["INT_ADD", "register:40f0:8", ["const:6a0a48:8", "const:4:8"]]
+ 006a0a48 ["CALL", null, ["callee:00c591e0:8"]]
- 006a0a38 bytes 46e11694
+ 006a0a48 bytes e6e11694
~~~


<a id="compare-d6a690eda053f38177c1d97199a2c75e"></a>

### [`006a0a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0a90.md) → [`006a0aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md) FUN_006a0aa0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00699d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00699/00699d10.md) [`006a0a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0a90.md) [`006a0e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0e40.md) · 呼出先 5件 [`006a0a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0a90.md) [`006a0e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0e40.md) [`006a11b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a11b8.md) [`00803284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803284.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 3件 [`00699d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00699/00699d20.md) [`006a0aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md) [`006a0e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0e50.md) · 呼出先 5件 [`006a0aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md) [`006a0e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0e50.md) [`006a11c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md) [`008033c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008033c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a0ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0a90.md#insn-006a0ae4) · [`006a0af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0a90.md#insn-006a0af8) · [`006a0b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0a90.md#insn-006a0b00)
- 新版 [`006a0af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md#insn-006a0af4) · [`006a0b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md#insn-006a0b08) · [`006a0b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md#insn-006a0b10)

~~~diff
- 006a0ae4 ["INT_ADD", "register:40f0:8", ["const:6a0ae4:8", "const:4:8"]]
- 006a0ae4 ["CALL", null, ["callee:00852654:8"]]
+ 006a0af4 ["INT_ADD", "register:40f0:8", ["const:6a0af4:8", "const:4:8"]]
+ 006a0af4 ["CALL", null, ["callee:00852654:8"]]
- 006a0ae4 bytes 86c60694
+ 006a0af4 bytes d8c60694
- 006a0af8 ["INT_ADD", "register:40f0:8", ["const:6a0af8:8", "const:4:8"]]
- 006a0af8 ["CALL", null, ["callee:008033c4:8"]]
+ 006a0b08 ["INT_ADD", "register:40f0:8", ["const:6a0b08:8", "const:4:8"]]
+ 006a0b08 ["CALL", null, ["callee:008033c4:8"]]
- 006a0af8 bytes e3890594
+ 006a0b08 bytes 2f8a0594
- 006a0b00 ["INT_ADD", "register:40f0:8", ["const:6a0b00:8", "const:4:8"]]
- 006a0b00 ["CALL", null, ["callee:00852654:8"]]
+ 006a0b10 ["INT_ADD", "register:40f0:8", ["const:6a0b10:8", "const:4:8"]]
+ 006a0b10 ["CALL", null, ["callee:00852654:8"]]
- 006a0b00 bytes 7fc60694
+ 006a0b10 bytes d1c60694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02877b9b185d0f0551d04bb66533eb85"></a>

### [`006a0e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0e40.md) → [`006a0e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0e50.md) FUN_006a0e50

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006a0a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0a90.md) · 呼出先 3件 [`006a0a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0a90.md) [`00803284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803284.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 1件 [`006a0aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md) · 呼出先 3件 [`006a0aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md) [`008033c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008033c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a0e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0e40.md#insn-006a0e88) · [`006a0e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0e40.md#insn-006a0e9c) · [`006a0ea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0e40.md#insn-006a0ea4)
- 新版 [`006a0e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0e50.md#insn-006a0e98) · [`006a0eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0e50.md#insn-006a0eac) · [`006a0eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0e50.md#insn-006a0eb4)

~~~diff
- 006a0e88 ["INT_ADD", "register:40f0:8", ["const:6a0e88:8", "const:4:8"]]
- 006a0e88 ["CALL", null, ["callee:00852654:8"]]
+ 006a0e98 ["INT_ADD", "register:40f0:8", ["const:6a0e98:8", "const:4:8"]]
+ 006a0e98 ["CALL", null, ["callee:00852654:8"]]
- 006a0e88 bytes 9dc50694
+ 006a0e98 bytes efc50694
- 006a0e9c ["INT_ADD", "register:40f0:8", ["const:6a0e9c:8", "const:4:8"]]
- 006a0e9c ["CALL", null, ["callee:008033c4:8"]]
+ 006a0eac ["INT_ADD", "register:40f0:8", ["const:6a0eac:8", "const:4:8"]]
+ 006a0eac ["CALL", null, ["callee:008033c4:8"]]
- 006a0e9c bytes fa880594
+ 006a0eac bytes 46890594
- 006a0ea4 ["INT_ADD", "register:40f0:8", ["const:6a0ea4:8", "const:4:8"]]
- 006a0ea4 ["CALL", null, ["callee:00852654:8"]]
+ 006a0eb4 ["INT_ADD", "register:40f0:8", ["const:6a0eb4:8", "const:4:8"]]
+ 006a0eb4 ["CALL", null, ["callee:00852654:8"]]
- 006a0ea4 bytes 96c50694
+ 006a0eb4 bytes e8c50694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8173ff9858310ec204ad4a9c2c1016b4"></a>

### [`006a11b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a11b8.md) → [`006a11c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md) FUN_006a11c8

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006a0a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a0a90.md) [`006a11b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a11b8.md) · 呼出先 4件 [`006a11b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a11b8.md) [`00803284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803284.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 2件 [`006a0aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0aa0.md) [`006a11c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md) · 呼出先 4件 [`006a11c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md) [`008033c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008033c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a1224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a11b8.md#insn-006a1224) · [`006a1230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a11b8.md#insn-006a1230) · [`006a1238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a11b8.md#insn-006a1238)
- 新版 [`006a1234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md#insn-006a1234) · [`006a1240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md#insn-006a1240) · [`006a1248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a11c8.md#insn-006a1248)

~~~diff
- 006a1224 ["INT_ADD", "register:40f0:8", ["const:6a1224:8", "const:4:8"]]
- 006a1224 ["CALL", null, ["callee:00852654:8"]]
+ 006a1234 ["INT_ADD", "register:40f0:8", ["const:6a1234:8", "const:4:8"]]
+ 006a1234 ["CALL", null, ["callee:00852654:8"]]
- 006a1224 bytes b6c40694
+ 006a1234 bytes 08c50694
- 006a1230 ["INT_ADD", "register:40f0:8", ["const:6a1230:8", "const:4:8"]]
- 006a1230 ["CALL", null, ["callee:008033c4:8"]]
+ 006a1240 ["INT_ADD", "register:40f0:8", ["const:6a1240:8", "const:4:8"]]
+ 006a1240 ["CALL", null, ["callee:008033c4:8"]]
- 006a1230 bytes 15880594
+ 006a1240 bytes 61880594
- 006a1238 ["INT_ADD", "register:40f0:8", ["const:6a1238:8", "const:4:8"]]
- 006a1238 ["CALL", null, ["callee:00852654:8"]]
+ 006a1248 ["INT_ADD", "register:40f0:8", ["const:6a1248:8", "const:4:8"]]
+ 006a1248 ["CALL", null, ["callee:00852654:8"]]
- 006a1238 bytes b1c40694
+ 006a1248 bytes 03c50694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75d7ca4a828cef2fd33bf222a048cae5"></a>

### [`006a18b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a18b0.md) → [`006a18c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a18c0.md) FUN_006a18c0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0069a90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0069a/0069a90c.md) [`006a18b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a18b0.md) [`00849a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849a30.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 2件 [`006a18b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a18b0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`006a18c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a18c0.md) [`00849b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849b88.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 2件 [`006a18c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a18c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a18cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a18b0.md#insn-006a18cc) · [`006a18d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a18b0.md#insn-006a18d8) · [`006a18e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a18b0.md#insn-006a18e8)
- 新版 [`006a18dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a18c0.md#insn-006a18dc) · [`006a18e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a18c0.md#insn-006a18e8) · [`006a18f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a18c0.md#insn-006a18f8)

~~~diff
- 006a18cc ["INT_ADD", "register:40f0:8", ["const:6a18cc:8", "const:4:8"]]
- 006a18cc ["CALL", null, ["local:b0:8"]]
+ 006a18dc ["INT_ADD", "register:40f0:8", ["const:6a18dc:8", "const:4:8"]]
+ 006a18dc ["CALL", null, ["local:b0:8"]]
- 006a18cc bytes f9ffff97
+ 006a18dc bytes f9ffff97
- 006a18d8 ["INT_ADD", "register:40f0:8", ["const:6a18d8:8", "const:4:8"]]
- 006a18d8 ["CALL", null, ["local:b0:8"]]
+ 006a18e8 ["INT_ADD", "register:40f0:8", ["const:6a18e8:8", "const:4:8"]]
+ 006a18e8 ["CALL", null, ["local:b0:8"]]
- 006a18d8 bytes f6ffff97
+ 006a18e8 bytes f6ffff97
- 006a18e8 ["INT_ADD", "register:40f0:8", ["const:6a18e8:8", "const:4:8"]]
- 006a18e8 ["CALL", null, ["callee:00c591e0:8"]]
+ 006a18f8 ["INT_ADD", "register:40f0:8", ["const:6a18f8:8", "const:4:8"]]
+ 006a18f8 ["CALL", null, ["callee:00c591e0:8"]]
- 006a18e8 bytes 9add1694
+ 006a18f8 bytes 3ade1694
~~~


<a id="compare-3f22f800f5d31ba2c962cbb830fda498"></a>

### [`006a1900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1900.md) → [`006a1910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1910.md) FUN_006a1910

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0069a90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0069a/0069a90c.md) [`006a1900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1900.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 2件 [`006a1900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1900.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`006a1910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1910.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 2件 [`006a1910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1910.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a191c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1900.md#insn-006a191c) · [`006a1928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1900.md#insn-006a1928) · [`006a1938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1900.md#insn-006a1938)
- 新版 [`006a192c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1910.md#insn-006a192c) · [`006a1938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1910.md#insn-006a1938) · [`006a1948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1910.md#insn-006a1948)

~~~diff
- 006a191c ["INT_ADD", "register:40f0:8", ["const:6a191c:8", "const:4:8"]]
- 006a191c ["CALL", null, ["local:b0:8"]]
+ 006a192c ["INT_ADD", "register:40f0:8", ["const:6a192c:8", "const:4:8"]]
+ 006a192c ["CALL", null, ["local:b0:8"]]
- 006a191c bytes f9ffff97
+ 006a192c bytes f9ffff97
- 006a1928 ["INT_ADD", "register:40f0:8", ["const:6a1928:8", "const:4:8"]]
- 006a1928 ["CALL", null, ["local:b0:8"]]
+ 006a1938 ["INT_ADD", "register:40f0:8", ["const:6a1938:8", "const:4:8"]]
+ 006a1938 ["CALL", null, ["local:b0:8"]]
- 006a1928 bytes f6ffff97
+ 006a1938 bytes f6ffff97
- 006a1938 ["INT_ADD", "register:40f0:8", ["const:6a1938:8", "const:4:8"]]
- 006a1938 ["CALL", null, ["callee:00c591e0:8"]]
+ 006a1948 ["INT_ADD", "register:40f0:8", ["const:6a1948:8", "const:4:8"]]
+ 006a1948 ["CALL", null, ["callee:00c591e0:8"]]
- 006a1938 bytes 86dd1694
+ 006a1948 bytes 26de1694
~~~


<a id="compare-1070f13e2715ee61343937764772225f"></a>

### [`006a1978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1978.md) → [`006a1988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1988.md) FUN_006a1988

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006a2e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2e98.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`006a2ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2ea8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a19a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1978.md#insn-006a19a4)
- 新版 [`006a19b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1988.md#insn-006a19b4)

~~~diff
- 006a19a4 ["INT_ADD", "register:40f0:8", ["const:6a19a4:8", "const:4:8"]]
- 006a19a4 ["CALL", null, ["callee:00c591e0:8"]]
+ 006a19b4 ["INT_ADD", "register:40f0:8", ["const:6a19b4:8", "const:4:8"]]
+ 006a19b4 ["CALL", null, ["callee:00c591e0:8"]]
- 006a19a4 bytes 6bdd1694
+ 006a19b4 bytes 0bde1694
~~~


<a id="compare-2afcaeac94d3c432c68be8d8caa2db5c"></a>

### [`006a19c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a19c4.md) → [`006a19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md) FUN_006a19d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0069a90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0069a/0069a90c.md) [`006a19c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a19c4.md) [`006a1e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1e40.md) · 呼出先 6件 [`006a19c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a19c4.md) [`006a1e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1e40.md) [`006a22ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a22ac.md) [`00801334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00801/00801334.md) [`00803284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803284.md)
- 新版 呼出元 3件 [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`006a19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md) [`006a1e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1e50.md) · 呼出先 6件 [`006a19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md) [`006a1e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1e50.md) [`006a22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md) [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`008033c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008033c4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a1a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a19c4.md#insn-006a1a24) · [`006a1a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a19c4.md#insn-006a1a30) · [`006a1a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a19c4.md#insn-006a1a38)
- 新版 [`006a1a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md#insn-006a1a34) · [`006a1a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md#insn-006a1a40) · [`006a1a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md#insn-006a1a48)

~~~diff
- 006a1a24 ["INT_ADD", "register:40f0:8", ["const:6a1a24:8", "const:4:8"]]
- 006a1a24 ["CALL", null, ["callee:00801474:8"]]
+ 006a1a34 ["INT_ADD", "register:40f0:8", ["const:6a1a34:8", "const:4:8"]]
+ 006a1a34 ["CALL", null, ["callee:00801474:8"]]
- 006a1a24 bytes 447e0594
+ 006a1a34 bytes 907e0594
- 006a1a30 ["INT_ADD", "register:40f0:8", ["const:6a1a30:8", "const:4:8"]]
- 006a1a30 ["CALL", null, ["callee:00801474:8"]]
+ 006a1a40 ["INT_ADD", "register:40f0:8", ["const:6a1a40:8", "const:4:8"]]
+ 006a1a40 ["CALL", null, ["callee:00801474:8"]]
- 006a1a30 bytes 417e0594
+ 006a1a40 bytes 8d7e0594
- 006a1a38 ["INT_ADD", "register:40f0:8", ["const:6a1a38:8", "const:4:8"]]
- 006a1a38 ["CALL", null, ["callee:00852654:8"]]
+ 006a1a48 ["INT_ADD", "register:40f0:8", ["const:6a1a48:8", "const:4:8"]]
+ 006a1a48 ["CALL", null, ["callee:00852654:8"]]
- 006a1a38 bytes b1c20694
+ 006a1a48 bytes 03c30694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6bf1926a0f9a30ca1b88f133ee696913"></a>

### [`006a1e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1e40.md) → [`006a1e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1e50.md) FUN_006a1e50

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006a19c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a19c4.md) · 呼出先 4件 [`006a19c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a19c4.md) [`00801334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00801/00801334.md) [`00803284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803284.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 1件 [`006a19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md) · 呼出先 4件 [`006a19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md) [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`008033c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008033c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a1ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1e40.md#insn-006a1ea0) · [`006a1eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1e40.md#insn-006a1eac) · [`006a1eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1e40.md#insn-006a1eb4)
- 新版 [`006a1eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1e50.md#insn-006a1eb0) · [`006a1ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1e50.md#insn-006a1ebc) · [`006a1ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1e50.md#insn-006a1ec4)

~~~diff
- 006a1ea0 ["INT_ADD", "register:40f0:8", ["const:6a1ea0:8", "const:4:8"]]
- 006a1ea0 ["CALL", null, ["callee:00801474:8"]]
+ 006a1eb0 ["INT_ADD", "register:40f0:8", ["const:6a1eb0:8", "const:4:8"]]
+ 006a1eb0 ["CALL", null, ["callee:00801474:8"]]
- 006a1ea0 bytes 257d0594
+ 006a1eb0 bytes 717d0594
- 006a1eac ["INT_ADD", "register:40f0:8", ["const:6a1eac:8", "const:4:8"]]
- 006a1eac ["CALL", null, ["callee:00801474:8"]]
+ 006a1ebc ["INT_ADD", "register:40f0:8", ["const:6a1ebc:8", "const:4:8"]]
+ 006a1ebc ["CALL", null, ["callee:00801474:8"]]
- 006a1eac bytes 227d0594
+ 006a1ebc bytes 6e7d0594
- 006a1eb4 ["INT_ADD", "register:40f0:8", ["const:6a1eb4:8", "const:4:8"]]
- 006a1eb4 ["CALL", null, ["callee:00852654:8"]]
+ 006a1ec4 ["INT_ADD", "register:40f0:8", ["const:6a1ec4:8", "const:4:8"]]
+ 006a1ec4 ["CALL", null, ["callee:00852654:8"]]
- 006a1eb4 bytes 92c10694
+ 006a1ec4 bytes e4c10694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bae77d63bc8cb4547243474ee0ae6621"></a>

### [`006a22ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a22ac.md) → [`006a22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md) FUN_006a22bc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006a19c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a19c4.md) [`006a22ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a22ac.md) · 呼出先 6件 [`006a22ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a22ac.md) [`006a29a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a29a4.md) [`00801334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00801/00801334.md) [`00803284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803284.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 2件 [`006a19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a19d4.md) [`006a22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md) · 呼出先 6件 [`006a22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md) [`006a29b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a29b4.md) [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`008033c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008033c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a2318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a22ac.md#insn-006a2318) · [`006a2324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a22ac.md#insn-006a2324) · [`006a232c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a22ac.md#insn-006a232c)
- 新版 [`006a2328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md#insn-006a2328) · [`006a2334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md#insn-006a2334) · [`006a233c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md#insn-006a233c)

~~~diff
- 006a2318 ["INT_ADD", "register:40f0:8", ["const:6a2318:8", "const:4:8"]]
- 006a2318 ["CALL", null, ["callee:00801474:8"]]
+ 006a2328 ["INT_ADD", "register:40f0:8", ["const:6a2328:8", "const:4:8"]]
+ 006a2328 ["CALL", null, ["callee:00801474:8"]]
- 006a2318 bytes 077c0594
+ 006a2328 bytes 537c0594
- 006a2324 ["INT_ADD", "register:40f0:8", ["const:6a2324:8", "const:4:8"]]
- 006a2324 ["CALL", null, ["callee:00801474:8"]]
+ 006a2334 ["INT_ADD", "register:40f0:8", ["const:6a2334:8", "const:4:8"]]
+ 006a2334 ["CALL", null, ["callee:00801474:8"]]
- 006a2324 bytes 047c0594
+ 006a2334 bytes 507c0594
- 006a232c ["INT_ADD", "register:40f0:8", ["const:6a232c:8", "const:4:8"]]
- 006a232c ["CALL", null, ["callee:00852654:8"]]
+ 006a233c ["INT_ADD", "register:40f0:8", ["const:6a233c:8", "const:4:8"]]
+ 006a233c ["CALL", null, ["callee:00852654:8"]]
- 006a232c bytes 74c00694
+ 006a233c bytes c6c00694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-273552654945f160603ddadd4da9ab7a"></a>

### [`006a29a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a29a4.md) → [`006a29b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a29b4.md) FUN_006a29b4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006a22ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a22ac.md) · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`006a22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a22bc.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a2a94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a29a4.md#insn-006a2a94) · [`006a2aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a29a4.md#insn-006a2aec) · [`006a2bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a29a4.md#insn-006a2bd0)
- 新版 [`006a2aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a29b4.md#insn-006a2aa4) · [`006a2afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a29b4.md#insn-006a2afc) · [`006a2be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a29b4.md#insn-006a2be0)

~~~diff
- 006a2a94 ["INT_ADD", "register:40f0:8", ["const:6a2a94:8", "const:4:8"]]
- 006a2a94 ["CALL", null, ["callee:00c59270:8"]]
+ 006a2aa4 ["INT_ADD", "register:40f0:8", ["const:6a2aa4:8", "const:4:8"]]
+ 006a2aa4 ["CALL", null, ["callee:00c59270:8"]]
- 006a2a94 bytes 53d91694
+ 006a2aa4 bytes f3d91694
- 006a2aec ["INT_ADD", "register:40f0:8", ["const:6a2aec:8", "const:4:8"]]
- 006a2aec ["CALL", null, ["callee:00c59270:8"]]
+ 006a2afc ["INT_ADD", "register:40f0:8", ["const:6a2afc:8", "const:4:8"]]
+ 006a2afc ["CALL", null, ["callee:00c59270:8"]]
- 006a2aec bytes 3dd91694
+ 006a2afc bytes ddd91694
- 006a2bd0 ["INT_ADD", "register:40f0:8", ["const:6a2bd0:8", "const:4:8"]]
- 006a2bd0 ["CALL", null, ["callee:00c59210:8"]]
+ 006a2be0 ["INT_ADD", "register:40f0:8", ["const:6a2be0:8", "const:4:8"]]
+ 006a2be0 ["CALL", null, ["callee:00c59210:8"]]
- 006a2bd0 bytes ecd81694
+ 006a2be0 bytes 8cd91694
~~~


<a id="compare-21ec600f222a1117fddb85e5226ed7da"></a>

### [`006a2bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2bd4.md) → [`006a2be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2be4.md) FUN_006a2be4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0069ec94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0069e/0069ec94.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`006a2cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2cf0.md) [`006a2e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2e98.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0069eca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069eca4.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`006a2d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2d00.md) [`006a2ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2ea8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a2c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2bd4.md#insn-006a2c30) · [`006a2c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2bd4.md#insn-006a2c58) · [`006a2c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2bd4.md#insn-006a2c84)
- 新版 [`006a2c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2be4.md#insn-006a2c40) · [`006a2c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2be4.md#insn-006a2c68) · [`006a2c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2be4.md#insn-006a2c94)

~~~diff
- 006a2c30 ["INT_ADD", "register:40f0:8", ["const:6a2c30:8", "const:4:8"]]
- 006a2c30 ["CALL", null, ["callee:006a2d00:8"]]
+ 006a2c40 ["INT_ADD", "register:40f0:8", ["const:6a2c40:8", "const:4:8"]]
+ 006a2c40 ["CALL", null, ["callee:006a2d00:8"]]
- 006a2c30 bytes 30000094
+ 006a2c40 bytes 30000094
- 006a2c58 ["INT_ADD", "register:40f0:8", ["const:6a2c58:8", "const:4:8"]]
- 006a2c58 ["CALL", null, ["callee:006a2ea8:8"]]
+ 006a2c68 ["INT_ADD", "register:40f0:8", ["const:6a2c68:8", "const:4:8"]]
+ 006a2c68 ["CALL", null, ["callee:006a2ea8:8"]]
- 006a2c58 bytes 90000094
+ 006a2c68 bytes 90000094
- 006a2c84 ["INT_ADD", "register:40f0:8", ["const:6a2c84:8", "const:4:8"]]
- 006a2c84 ["CALL", null, ["callee:0043bf14:8"]]
+ 006a2c94 ["INT_ADD", "register:40f0:8", ["const:6a2c94:8", "const:4:8"]]
+ 006a2c94 ["CALL", null, ["callee:0043bf14:8"]]
- 006a2c84 bytes a064f697
+ 006a2c94 bytes a064f697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58ab95c14457651c55d912d70942bec1"></a>

### [`006a2e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2e98.md) → [`006a2ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2ea8.md) FUN_006a2ea8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006a2bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2bd4.md) · 呼出先 6件 [`005c20cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c20cc.md) [`006a1978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a1/006a1978.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`006a2be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2be4.md) · 呼出先 6件 [`005c20dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c20dc.md) [`006a1988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a1/006a1988.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a2ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2e98.md#insn-006a2ebc) · [`006a2f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2e98.md#insn-006a2f14) · [`006a2f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2e98.md#insn-006a2f2c)
- 新版 [`006a2ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2ea8.md#insn-006a2ecc) · [`006a2f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2ea8.md#insn-006a2f24) · [`006a2f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2ea8.md#insn-006a2f3c)

~~~diff
- 006a2ebc ["INT_ADD", "register:40f0:8", ["const:6a2ebc:8", "const:4:8"]]
- 006a2ebc ["CALL", null, ["callee:00c591c0:8"]]
+ 006a2ecc ["INT_ADD", "register:40f0:8", ["const:6a2ecc:8", "const:4:8"]]
+ 006a2ecc ["CALL", null, ["callee:00c591c0:8"]]
- 006a2ebc bytes 1dd81694
+ 006a2ecc bytes bdd81694
- 006a2f14 ["INT_ADD", "register:40f0:8", ["const:6a2f14:8", "const:4:8"]]
- 006a2f14 ["CALL", null, ["callee:00c591c0:8"]]
+ 006a2f24 ["INT_ADD", "register:40f0:8", ["const:6a2f24:8", "const:4:8"]]
+ 006a2f24 ["CALL", null, ["callee:00c591c0:8"]]
- 006a2f14 bytes 07d81694
+ 006a2f24 bytes a7d81694
- 006a2f2c ["INT_ADD", "register:40f0:8", ["const:6a2f2c:8", "const:4:8"]]
- 006a2f2c ["CALL", null, ["callee:00c59330:8"]]
+ 006a2f3c ["INT_ADD", "register:40f0:8", ["const:6a2f3c:8", "const:4:8"]]
+ 006a2f3c ["CALL", null, ["callee:00c59330:8"]]
- 006a2f2c bytes 5dd81694
+ 006a2f3c bytes fdd81694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1a1d52ffb59b021ab56b580b3045bdd"></a>

### [`006a2f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2f80.md) → [`006a2f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md) FUN_006a2f90

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 14件 [`0069f024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0069f/0069f024.md) [`006b7538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b7/006b7538.md) [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`00847c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/00847c54.md) [`00849084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849084.md) · 呼出先 8件 [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 14件 [`0069f034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f034.md) [`006b7548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7548.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`00847dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847dac.md) [`008491dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008491dc.md) · 呼出先 8件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a2f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2f80.md#insn-006a2f94) · [`006a2fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2f80.md#insn-006a2fa0) · [`006a2fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2f80.md#insn-006a2fa8)
- 新版 [`006a2fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md#insn-006a2fa4) · [`006a2fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md#insn-006a2fb0) · [`006a2fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md#insn-006a2fb8)

~~~diff
- 006a2f94 ["INT_ADD", "register:40f0:8", ["const:6a2f94:8", "const:4:8"]]
- 006a2f94 ["CALL", null, ["callee:00c59410:8"]]
+ 006a2fa4 ["INT_ADD", "register:40f0:8", ["const:6a2fa4:8", "const:4:8"]]
+ 006a2fa4 ["CALL", null, ["callee:00c59410:8"]]
- 006a2f94 bytes 7bd81694
+ 006a2fa4 bytes 1bd91694
- 006a2fa0 ["INT_ADD", "register:40f0:8", ["const:6a2fa0:8", "const:4:8"]]
- 006a2fa0 ["CALL", null, ["callee:00c596b0:8"]]
+ 006a2fb0 ["INT_ADD", "register:40f0:8", ["const:6a2fb0:8", "const:4:8"]]
+ 006a2fb0 ["CALL", null, ["callee:00c596b0:8"]]
- 006a2fa0 bytes 20d91694
+ 006a2fb0 bytes c0d91694
- 006a2fa8 ["INT_ADD", "register:40f0:8", ["const:6a2fa8:8", "const:4:8"]]
- 006a2fa8 ["CALL", null, ["callee:00c59420:8"]]
+ 006a2fb8 ["INT_ADD", "register:40f0:8", ["const:6a2fb8:8", "const:4:8"]]
+ 006a2fb8 ["CALL", null, ["callee:00c59420:8"]]
- 006a2fa8 bytes 7ad81694
+ 006a2fb8 bytes 1ad91694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-edb7e8fcb249b668e47fb204dcd72698"></a>

### [`006a303c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a303c.md) → [`006a304c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a304c.md) FUN_006a304c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a307c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a303c.md#insn-006a307c)
- 新版 [`006a308c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a304c.md#insn-006a308c)

~~~diff
- 006a307c ["COPY", "register:0:8", ["register:4040:8"]]
- 006a307c ["INT_ADD", "register:40f0:8", ["const:6a307c:8", "const:4:8"]]
- 006a307c ["CALLIND", null, ["register:0:8"]]
+ 006a308c ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a308c ["INT_ADD", "register:40f0:8", ["const:6a308c:8", "const:4:8"]]
+ 006a308c ["CALLIND", null, ["register:0:8"]]
- 006a307c bytes 00013fd6
+ 006a308c bytes 00013fd6
~~~


<a id="compare-a9023c09666c1781fd67a57c9b357282"></a>

### [`006a3258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3258.md) → [`006a3268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3268.md) FUN_006a3268

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006a3150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3150.md) · 呼出先 10件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`006a03f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a03f8.md) [`006a35e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a35e4.md) [`006a39e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a39e0.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`006a3160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3160.md) · 呼出先 10件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`006a0408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0408.md) [`006a35f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a35f4.md) [`006a39f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a39f0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a32e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3258.md#insn-006a32e4) · [`006a32f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3258.md#insn-006a32f4) · [`006a3320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3258.md#insn-006a3320)
- 新版 [`006a32f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3268.md#insn-006a32f4) · [`006a3304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3268.md#insn-006a3304) · [`006a3330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3268.md#insn-006a3330)

~~~diff
- 006a32e4 ["INT_ADD", "register:40f0:8", ["const:6a32e4:8", "const:4:8"]]
- 006a32e4 ["CALL", null, ["callee:00c59410:8"]]
+ 006a32f4 ["INT_ADD", "register:40f0:8", ["const:6a32f4:8", "const:4:8"]]
+ 006a32f4 ["CALL", null, ["callee:00c59410:8"]]
- 006a32e4 bytes a7d71694
+ 006a32f4 bytes 47d81694
- 006a32f4 ["INT_ADD", "register:40f0:8", ["const:6a32f4:8", "const:4:8"]]
- 006a32f4 ["CALL", null, ["callee:00c598b0:8"]]
+ 006a3304 ["INT_ADD", "register:40f0:8", ["const:6a3304:8", "const:4:8"]]
+ 006a3304 ["CALL", null, ["callee:00c598b0:8"]]
- 006a32f4 bytes cbd81694
+ 006a3304 bytes 6bd91694
- 006a3320 ["COPY", "register:0:8", ["register:4040:8"]]
- 006a3320 ["INT_ADD", "register:40f0:8", ["const:6a3320:8", "const:4:8"]]
- 006a3320 ["CALLIND", null, ["register:0:8"]]
+ 006a3330 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a3330 ["INT_ADD", "register:40f0:8", ["const:6a3330:8", "const:4:8"]]
+ 006a3330 ["CALLIND", null, ["register:0:8"]]
- 006a3320 bytes 00013fd6
+ 006a3330 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-925746eb696522427a756104f0031076"></a>

### [`006a35e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a35e4.md) → [`006a35f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a35f4.md) FUN_006a35f4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006a3258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3258.md) · 呼出先 2件 [`006a03f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a03f8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`006a3268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3268.md) · 呼出先 2件 [`006a0408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a0408.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a366c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a35e4.md#insn-006a366c) · [`006a3728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a35e4.md#insn-006a3728) · [`006a3754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a35e4.md#insn-006a3754)
- 新版 [`006a367c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a35f4.md#insn-006a367c) · [`006a3738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a35f4.md#insn-006a3738) · [`006a3764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a35f4.md#insn-006a3764)

~~~diff
- 006a366c ["COPY", "register:0:8", ["register:4040:8"]]
- 006a366c ["INT_ADD", "register:40f0:8", ["const:6a366c:8", "const:4:8"]]
- 006a366c ["CALLIND", null, ["register:0:8"]]
+ 006a367c ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a367c ["INT_ADD", "register:40f0:8", ["const:6a367c:8", "const:4:8"]]
+ 006a367c ["CALLIND", null, ["register:0:8"]]
- 006a366c bytes 00013fd6
+ 006a367c bytes 00013fd6
- 006a3728 ["COPY", "register:0:8", ["register:4040:8"]]
- 006a3728 ["INT_ADD", "register:40f0:8", ["const:6a3728:8", "const:4:8"]]
- 006a3728 ["CALLIND", null, ["register:0:8"]]
+ 006a3738 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a3738 ["INT_ADD", "register:40f0:8", ["const:6a3738:8", "const:4:8"]]
+ 006a3738 ["CALLIND", null, ["register:0:8"]]
- 006a3728 bytes 00013fd6
+ 006a3738 bytes 00013fd6
- 006a3754 ["COPY", "register:0:8", ["register:4040:8"]]
- 006a3754 ["INT_ADD", "register:40f0:8", ["const:6a3754:8", "const:4:8"]]
- 006a3754 ["CALLIND", null, ["register:0:8"]]
+ 006a3764 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a3764 ["INT_ADD", "register:40f0:8", ["const:6a3764:8", "const:4:8"]]
+ 006a3764 ["CALLIND", null, ["register:0:8"]]
- 006a3754 bytes 00013fd6
+ 006a3764 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a57e90743caecae26fc1629f3e118ee0"></a>

### [`006a39e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a39e0.md) → [`006a39f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a39f0.md) FUN_006a39f0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006a3258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3258.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006a03e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a0/006a03e4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`006a3268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3268.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006a03f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a0/006a03f4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a3a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a39e0.md#insn-006a3a84) · [`006a3abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a39e0.md#insn-006a3abc) · [`006a3aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a39e0.md#insn-006a3aec)
- 新版 [`006a3a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a39f0.md#insn-006a3a94) · [`006a3acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a39f0.md#insn-006a3acc) · [`006a3afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a39f0.md#insn-006a3afc)

~~~diff
- 006a3a84 ["INT_ADD", "register:40f0:8", ["const:6a3a84:8", "const:4:8"]]
- 006a3a84 ["CALL", null, ["callee:00c591c0:8"]]
+ 006a3a94 ["INT_ADD", "register:40f0:8", ["const:6a3a94:8", "const:4:8"]]
+ 006a3a94 ["CALL", null, ["callee:00c591c0:8"]]
- 006a3a84 bytes 2bd51694
+ 006a3a94 bytes cbd51694
- 006a3abc ["COPY", "register:0:8", ["register:4040:8"]]
- 006a3abc ["INT_ADD", "register:40f0:8", ["const:6a3abc:8", "const:4:8"]]
- 006a3abc ["CALLIND", null, ["register:0:8"]]
+ 006a3acc ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a3acc ["INT_ADD", "register:40f0:8", ["const:6a3acc:8", "const:4:8"]]
+ 006a3acc ["CALLIND", null, ["register:0:8"]]
- 006a3abc bytes 00013fd6
+ 006a3acc bytes 00013fd6
- 006a3aec ["COPY", "register:0:8", ["register:4040:8"]]
- 006a3aec ["INT_ADD", "register:40f0:8", ["const:6a3aec:8", "const:4:8"]]
- 006a3aec ["CALLIND", null, ["register:0:8"]]
+ 006a3afc ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a3afc ["INT_ADD", "register:40f0:8", ["const:6a3afc:8", "const:4:8"]]
+ 006a3afc ["CALLIND", null, ["register:0:8"]]
- 006a3aec bytes 00013fd6
+ 006a3afc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57076ac740dc3c401e1d03d616d860dc"></a>

### [`006a3c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3c80.md) → [`006a3c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3c90.md) FUN_006a3c90

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006a3154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3154.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c591d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 1件 [`006a3164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3164.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a3ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3c80.md#insn-006a3ca8) · [`006a3cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3c80.md#insn-006a3cb8) · [`006a3cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3c80.md#insn-006a3cc0)
- 新版 [`006a3cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3c90.md#insn-006a3cb8) · [`006a3cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3c90.md#insn-006a3cc8) · [`006a3cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3c90.md#insn-006a3cd0)

~~~diff
- 006a3ca8 ["INT_ADD", "register:40f0:8", ["const:6a3ca8:8", "const:4:8"]]
- 006a3ca8 ["CALL", null, ["callee:00c59460:8"]]
+ 006a3cb8 ["INT_ADD", "register:40f0:8", ["const:6a3cb8:8", "const:4:8"]]
+ 006a3cb8 ["CALL", null, ["callee:00c59460:8"]]
- 006a3ca8 bytes 4ad51694
+ 006a3cb8 bytes ead51694
- 006a3cb8 ["INT_ADD", "register:40f0:8", ["const:6a3cb8:8", "const:4:8"]]
- 006a3cb8 ["CALL", null, ["callee:00c59470:8"]]
+ 006a3cc8 ["INT_ADD", "register:40f0:8", ["const:6a3cc8:8", "const:4:8"]]
+ 006a3cc8 ["CALL", null, ["callee:00c59470:8"]]
- 006a3cb8 bytes 4ad51694
+ 006a3cc8 bytes ead51694
- 006a3cc0 ["COPY", "register:0:8", ["register:4040:8"]]
- 006a3cc0 ["INT_ADD", "register:40f0:8", ["const:6a3cc0:8", "const:4:8"]]
- 006a3cc0 ["CALLIND", null, ["register:0:8"]]
+ 006a3cd0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a3cd0 ["INT_ADD", "register:40f0:8", ["const:6a3cd0:8", "const:4:8"]]
+ 006a3cd0 ["CALLIND", null, ["register:0:8"]]
- 006a3cc0 bytes 00013fd6
+ 006a3cd0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4b6fcd102723db5f31c956ffda87344"></a>

### [`006a3d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3d38.md) → [`006a3d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3d48.md) FUN_006a3d48

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a3d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3d38.md#insn-006a3d60) · [`006a3d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a3/006a3d38.md#insn-006a3d68)
- 新版 [`006a3d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3d48.md#insn-006a3d70) · [`006a3d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3d48.md#insn-006a3d78)

~~~diff
- 006a3d60 ["INT_ADD", "register:40f0:8", ["const:6a3d60:8", "const:4:8"]]
- 006a3d60 ["CALL", null, ["callee:00c59480:8"]]
+ 006a3d70 ["INT_ADD", "register:40f0:8", ["const:6a3d70:8", "const:4:8"]]
+ 006a3d70 ["CALL", null, ["callee:00c59480:8"]]
- 006a3d60 bytes 24d51694
+ 006a3d70 bytes c4d51694
- 006a3d68 ["INT_ADD", "register:40f0:8", ["const:6a3d68:8", "const:4:8"]]
- 006a3d68 ["CALL", null, ["callee:00c591e0:8"]]
+ 006a3d78 ["INT_ADD", "register:40f0:8", ["const:6a3d78:8", "const:4:8"]]
+ 006a3d78 ["CALL", null, ["callee:00c591e0:8"]]
- 006a3d68 bytes 7ad41694
+ 006a3d78 bytes 1ad51694
~~~


<a id="compare-ff24672e5ad8e5f2f3d963409d58d928"></a>

### [`006a419c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a4/006a419c.md) → [`006a41ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41ac.md) FUN_006a41ac

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) · 呼出先 1件 [`006a64e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a64e0.md)
- 新版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`006a64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a41b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a4/006a419c.md#insn-006a41b4)
- 新版 [`006a41c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41ac.md#insn-006a41c4)

~~~diff
- 006a41b4 ["INT_ADD", "register:40f0:8", ["const:6a41b4:8", "const:4:8"]]
- 006a41b4 ["CALL", null, ["callee:006a64f0:8"]]
+ 006a41c4 ["INT_ADD", "register:40f0:8", ["const:6a41c4:8", "const:4:8"]]
+ 006a41c4 ["CALL", null, ["callee:006a64f0:8"]]
- 006a41b4 bytes cb080094
+ 006a41c4 bytes cb080094
~~~


<a id="compare-3ac7dc3034284ef8a6b1a80b3fc6fc07"></a>

### [`006a4d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a4/006a4d04.md) → [`006a4d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a4d14.md) FUN_006a4d14

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 6件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`004804d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/004804d8.md) [`00480538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480538.md) [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`006a64e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a64e0.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`006a64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a4d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a4/006a4d04.md#insn-006a4d40) · [`006a4d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a4/006a4d04.md#insn-006a4d54) · [`006a4d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a4/006a4d04.md#insn-006a4d8c)
- 新版 [`006a4d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a4d14.md#insn-006a4d50) · [`006a4d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a4d14.md#insn-006a4d64) · [`006a4d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a4d14.md#insn-006a4d9c)

~~~diff
- 006a4d40 ["INT_ADD", "register:40f0:8", ["const:6a4d40:8", "const:4:8"]]
- 006a4d40 ["CALL", null, ["callee:006a64f0:8"]]
+ 006a4d50 ["INT_ADD", "register:40f0:8", ["const:6a4d50:8", "const:4:8"]]
+ 006a4d50 ["CALL", null, ["callee:006a64f0:8"]]
- 006a4d40 bytes e8050094
+ 006a4d50 bytes e8050094
- 006a4d54 ["INT_ADD", "register:40f0:8", ["const:6a4d54:8", "const:4:8"]]
- 006a4d54 ["CALL", null, ["callee:004804e8:8"]]
+ 006a4d64 ["INT_ADD", "register:40f0:8", ["const:6a4d64:8", "const:4:8"]]
+ 006a4d64 ["CALL", null, ["callee:004804e8:8"]]
- 006a4d54 bytes e16df797
+ 006a4d64 bytes e16df797
- 006a4d8c ["INT_ADD", "register:40f0:8", ["const:6a4d8c:8", "const:4:8"]]
- 006a4d8c ["CALL", null, ["callee:004804e8:8"]]
+ 006a4d9c ["INT_ADD", "register:40f0:8", ["const:6a4d9c:8", "const:4:8"]]
+ 006a4d9c ["CALL", null, ["callee:004804e8:8"]]
- 006a4d8c bytes d36df797
+ 006a4d9c bytes d36df797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b34d04d680cfd474354dc6704b5f2a2"></a>

### [`006a5178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a5178.md) → [`006a5188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5188.md) FUN_006a5188

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 2件 [`00480ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480ef0.md) [`00480f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480f48.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 2件 [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a51a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a5178.md#insn-006a51a0) · [`006a51dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a5178.md#insn-006a51dc) · [`006a51e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a5178.md#insn-006a51e8)
- 新版 [`006a51b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5188.md#insn-006a51b0) · [`006a51ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5188.md#insn-006a51ec) · [`006a51f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5188.md#insn-006a51f8)

~~~diff
- 006a51a0 ["INT_ADD", "register:40f0:8", ["const:6a51a0:8", "const:4:8"]]
- 006a51a0 ["CALL", null, ["callee:00480f00:8"]]
+ 006a51b0 ["INT_ADD", "register:40f0:8", ["const:6a51b0:8", "const:4:8"]]
+ 006a51b0 ["CALL", null, ["callee:00480f00:8"]]
- 006a51a0 bytes 546ff797
+ 006a51b0 bytes 546ff797
- 006a51dc ["INT_ADD", "register:40f0:8", ["const:6a51dc:8", "const:4:8"]]
- 006a51dc ["CALL", null, ["callee:00480f00:8"]]
+ 006a51ec ["INT_ADD", "register:40f0:8", ["const:6a51ec:8", "const:4:8"]]
+ 006a51ec ["CALL", null, ["callee:00480f00:8"]]
- 006a51dc bytes 456ff797
+ 006a51ec bytes 456ff797
- 006a51e8 ["INT_ADD", "register:40f0:8", ["const:6a51e8:8", "const:4:8"]]
- 006a51e8 ["CALL", null, ["callee:00480f00:8"]]
+ 006a51f8 ["INT_ADD", "register:40f0:8", ["const:6a51f8:8", "const:4:8"]]
+ 006a51f8 ["CALL", null, ["callee:00480f00:8"]]
- 006a51e8 bytes 426ff797
+ 006a51f8 bytes 426ff797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86939287934e078f832f25c8f2f8b756"></a>

### [`006a52d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a52d0.md) → [`006a52e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a52e0.md) FUN_006a52e0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0090dc54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0090d/0090dc54.md) [`0090ecfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0090e/0090ecfc.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`0090dfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090d/0090dfbc.md) [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a5374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a52d0.md#insn-006a5374) · [`006a53b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a52d0.md#insn-006a53b4) · [`006a5424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a52d0.md#insn-006a5424)
- 新版 [`006a5384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a52e0.md#insn-006a5384) · [`006a53c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a52e0.md#insn-006a53c4) · [`006a5434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a52e0.md#insn-006a5434)

~~~diff
- 006a5374 ["INT_ADD", "register:40f0:8", ["const:6a5374:8", "const:4:8"]]
- 006a5374 ["CALL", null, ["callee:00c591c0:8"]]
+ 006a5384 ["INT_ADD", "register:40f0:8", ["const:6a5384:8", "const:4:8"]]
+ 006a5384 ["CALL", null, ["callee:00c591c0:8"]]
- 006a5374 bytes efce1694
+ 006a5384 bytes 8fcf1694
- 006a53b4 ["INT_ADD", "register:40f0:8", ["const:6a53b4:8", "const:4:8"]]
- 006a53b4 ["CALL", null, ["callee:0043bf14:8"]]
+ 006a53c4 ["INT_ADD", "register:40f0:8", ["const:6a53c4:8", "const:4:8"]]
+ 006a53c4 ["CALL", null, ["callee:0043bf14:8"]]
- 006a53b4 bytes d45af697
+ 006a53c4 bytes d45af697
- 006a5424 ["INT_ADD", "register:40f0:8", ["const:6a5424:8", "const:4:8"]]
- 006a5424 ["CALL", null, ["callee:00c591c0:8"]]
+ 006a5434 ["INT_ADD", "register:40f0:8", ["const:6a5434:8", "const:4:8"]]
+ 006a5434 ["CALL", null, ["callee:00c591c0:8"]]
- 006a5424 bytes c3ce1694
+ 006a5434 bytes 63cf1694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-288fbefdfd1a4359ae242fdec073e8f0"></a>

### [`006a56b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a56b8.md) → [`006a56c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a56c8.md) FUN_006a56c8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) [`0090dc54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0090d/0090dc54.md) [`0090ecfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0090e/0090ecfc.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) [`0090dfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090d/0090dfbc.md) [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a5750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a56b8.md#insn-006a5750) · [`006a5790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a56b8.md#insn-006a5790)
- 新版 [`006a5760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a56c8.md#insn-006a5760) · [`006a57a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a56c8.md#insn-006a57a0)

~~~diff
- 006a5750 ["INT_ADD", "register:40f0:8", ["const:6a5750:8", "const:4:8"]]
- 006a5750 ["CALL", null, ["callee:00c591c0:8"]]
+ 006a5760 ["INT_ADD", "register:40f0:8", ["const:6a5760:8", "const:4:8"]]
+ 006a5760 ["CALL", null, ["callee:00c591c0:8"]]
- 006a5750 bytes f8cd1694
+ 006a5760 bytes 98ce1694
- 006a5790 ["INT_ADD", "register:40f0:8", ["const:6a5790:8", "const:4:8"]]
- 006a5790 ["CALL", null, ["callee:0043bf14:8"]]
+ 006a57a0 ["INT_ADD", "register:40f0:8", ["const:6a57a0:8", "const:4:8"]]
+ 006a57a0 ["CALL", null, ["callee:0043bf14:8"]]
- 006a5790 bytes dd59f697
+ 006a57a0 bytes dd59f697
~~~


<a id="compare-dc0dbb5d08329c43b46ec1f9e1001812"></a>

### [`006a57c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a57c0.md) → [`006a57d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a57d0.md) FUN_006a57d0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) [`0090dc54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0090d/0090dc54.md) [`0090ecfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0090e/0090ecfc.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) [`0090dfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090d/0090dfbc.md) [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a5860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a57c0.md#insn-006a5860) · [`006a58b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a57c0.md#insn-006a58b0)
- 新版 [`006a5870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a57d0.md#insn-006a5870) · [`006a58c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a57d0.md#insn-006a58c0)

~~~diff
- 006a5860 ["INT_ADD", "register:40f0:8", ["const:6a5860:8", "const:4:8"]]
- 006a5860 ["CALL", null, ["callee:00c591c0:8"]]
+ 006a5870 ["INT_ADD", "register:40f0:8", ["const:6a5870:8", "const:4:8"]]
+ 006a5870 ["CALL", null, ["callee:00c591c0:8"]]
- 006a5860 bytes b4cd1694
+ 006a5870 bytes 54ce1694
- 006a58b0 ["INT_ADD", "register:40f0:8", ["const:6a58b0:8", "const:4:8"]]
- 006a58b0 ["CALL", null, ["callee:0043bf14:8"]]
+ 006a58c0 ["INT_ADD", "register:40f0:8", ["const:6a58c0:8", "const:4:8"]]
+ 006a58c0 ["CALL", null, ["callee:0043bf14:8"]]
- 006a58b0 bytes 9559f697
+ 006a58c0 bytes 9559f697
~~~


<a id="compare-65e6a6bd31817f8ce44f9aaeecdf0ec9"></a>

### [`006a58d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a58d8.md) → [`006a58e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a58e8.md) FUN_006a58e8

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d4af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4af4.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009d4e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4e5c.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a59b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a58d8.md#insn-006a59b8) · [`006a5a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a58d8.md#insn-006a5a00) · [`006a5a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a58d8.md#insn-006a5a78)
- 新版 [`006a59c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a58e8.md#insn-006a59c8) · [`006a5a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a58e8.md#insn-006a5a10) · [`006a5a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a58e8.md#insn-006a5a88)

~~~diff
- 006a59b8 ["INT_ADD", "register:40f0:8", ["const:6a59b8:8", "const:4:8"]]
- 006a59b8 ["CALL", null, ["callee:00c591c0:8"]]
+ 006a59c8 ["INT_ADD", "register:40f0:8", ["const:6a59c8:8", "const:4:8"]]
+ 006a59c8 ["CALL", null, ["callee:00c591c0:8"]]
- 006a59b8 bytes 5ecd1694
+ 006a59c8 bytes fecd1694
- 006a5a00 ["INT_ADD", "register:40f0:8", ["const:6a5a00:8", "const:4:8"]]
- 006a5a00 ["CALL", null, ["callee:0043bf14:8"]]
+ 006a5a10 ["INT_ADD", "register:40f0:8", ["const:6a5a10:8", "const:4:8"]]
+ 006a5a10 ["CALL", null, ["callee:0043bf14:8"]]
- 006a5a00 bytes 4159f697
+ 006a5a10 bytes 4159f697
- 006a5a78 ["INT_ADD", "register:40f0:8", ["const:6a5a78:8", "const:4:8"]]
- 006a5a78 ["CALL", null, ["callee:00c591c0:8"]]
+ 006a5a88 ["INT_ADD", "register:40f0:8", ["const:6a5a88:8", "const:4:8"]]
+ 006a5a88 ["CALL", null, ["callee:00c591c0:8"]]
- 006a5a78 bytes 2ecd1694
+ 006a5a88 bytes cecd1694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eebb6edc1c2813328293587e83c98524"></a>

### [`006a64e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a64e0.md) → [`006a64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md) FUN_006a64f0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`006a419c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a4/006a419c.md) [`006a4d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a4/006a4d04.md) [`006a64e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a64e0.md) [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`0084a8cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a8cc.md) · 呼出先 3件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`006a64e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a64e0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 5件 [`006a41ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41ac.md) [`006a4d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a4d14.md) [`006a64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084aa24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084aa24.md) · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`006a64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a6500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a64e0.md#insn-006a6500) · [`006a650c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a64e0.md#insn-006a650c) · [`006a6518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a64e0.md#insn-006a6518)
- 新版 [`006a6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md#insn-006a6510) · [`006a651c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md#insn-006a651c) · [`006a6528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md#insn-006a6528)

~~~diff
- 006a6500 ["INT_ADD", "register:40f0:8", ["const:6a6500:8", "const:4:8"]]
- 006a6500 ["CALL", null, ["local:b0:8"]]
+ 006a6510 ["INT_ADD", "register:40f0:8", ["const:6a6510:8", "const:4:8"]]
+ 006a6510 ["CALL", null, ["local:b0:8"]]
- 006a6500 bytes f8ffff97
+ 006a6510 bytes f8ffff97
- 006a650c ["INT_ADD", "register:40f0:8", ["const:6a650c:8", "const:4:8"]]
- 006a650c ["CALL", null, ["local:b0:8"]]
+ 006a651c ["INT_ADD", "register:40f0:8", ["const:6a651c:8", "const:4:8"]]
+ 006a651c ["CALL", null, ["local:b0:8"]]
- 006a650c bytes f5ffff97
+ 006a651c bytes f5ffff97
- 006a6518 ["INT_ADD", "register:40f0:8", ["const:6a6518:8", "const:4:8"]]
- 006a6518 ["CALL", null, ["callee:005c1b9c:8"]]
+ 006a6528 ["INT_ADD", "register:40f0:8", ["const:6a6528:8", "const:4:8"]]
+ 006a6528 ["CALL", null, ["callee:005c1b9c:8"]]
- 006a6518 bytes 9d6dfc97
+ 006a6528 bytes 9d6dfc97
~~~


<a id="compare-27aee9c6a57ccd611bf2a67d1d538521"></a>

### [`006a6530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6530.md) → [`006a6540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md) FUN_006a6540

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`006a41cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a4/006a41cc.md) [`006a6530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6530.md) [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`0084a8cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a8cc.md) · 呼出先 2件 [`006a6530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6530.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`006a41dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41dc.md) [`006a6540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084aa24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084aa24.md) · 呼出先 2件 [`006a6540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a654c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6530.md#insn-006a654c) · [`006a6558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6530.md#insn-006a6558) · [`006a6568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6530.md#insn-006a6568)
- 新版 [`006a655c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md#insn-006a655c) · [`006a6568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md#insn-006a6568) · [`006a6578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md#insn-006a6578)

~~~diff
- 006a654c ["INT_ADD", "register:40f0:8", ["const:6a654c:8", "const:4:8"]]
- 006a654c ["CALL", null, ["local:b0:8"]]
+ 006a655c ["INT_ADD", "register:40f0:8", ["const:6a655c:8", "const:4:8"]]
+ 006a655c ["CALL", null, ["local:b0:8"]]
- 006a654c bytes f9ffff97
+ 006a655c bytes f9ffff97
- 006a6558 ["INT_ADD", "register:40f0:8", ["const:6a6558:8", "const:4:8"]]
- 006a6558 ["CALL", null, ["local:b0:8"]]
+ 006a6568 ["INT_ADD", "register:40f0:8", ["const:6a6568:8", "const:4:8"]]
+ 006a6568 ["CALL", null, ["local:b0:8"]]
- 006a6558 bytes f6ffff97
+ 006a6568 bytes f6ffff97
- 006a6568 ["INT_ADD", "register:40f0:8", ["const:6a6568:8", "const:4:8"]]
- 006a6568 ["CALL", null, ["callee:00c591e0:8"]]
+ 006a6578 ["INT_ADD", "register:40f0:8", ["const:6a6578:8", "const:4:8"]]
+ 006a6578 ["CALL", null, ["callee:00c591e0:8"]]
- 006a6568 bytes 7aca1694
+ 006a6578 bytes 1acb1694
~~~


<a id="compare-b176dba29c92b4487d3bc43080b229e2"></a>

### [`006a6594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6594.md) → [`006a65a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md) FUN_006a65a4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`006a5b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a5/006a5b08.md) [`006a6594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6594.md) [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) · 呼出先 3件 [`006a6594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6594.md) [`006a65e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a65e4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`006a5b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a5b18.md) [`006a65a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 3件 [`006a65a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md) [`006a65f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a65b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6594.md#insn-006a65b4) · [`006a65c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6594.md#insn-006a65c0) · [`006a65cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6594.md#insn-006a65cc)
- 新版 [`006a65c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md#insn-006a65c4) · [`006a65d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md#insn-006a65d0) · [`006a65dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md#insn-006a65dc)

~~~diff
- 006a65b4 ["INT_ADD", "register:40f0:8", ["const:6a65b4:8", "const:4:8"]]
- 006a65b4 ["CALL", null, ["local:b0:8"]]
+ 006a65c4 ["INT_ADD", "register:40f0:8", ["const:6a65c4:8", "const:4:8"]]
+ 006a65c4 ["CALL", null, ["local:b0:8"]]
- 006a65b4 bytes f8ffff97
+ 006a65c4 bytes f8ffff97
- 006a65c0 ["INT_ADD", "register:40f0:8", ["const:6a65c0:8", "const:4:8"]]
- 006a65c0 ["CALL", null, ["local:b0:8"]]
+ 006a65d0 ["INT_ADD", "register:40f0:8", ["const:6a65d0:8", "const:4:8"]]
+ 006a65d0 ["CALL", null, ["local:b0:8"]]
- 006a65c0 bytes f5ffff97
+ 006a65d0 bytes f5ffff97
- 006a65cc ["INT_ADD", "register:40f0:8", ["const:6a65cc:8", "const:4:8"]]
- 006a65cc ["CALL", null, ["callee:006a65f4:8"]]
+ 006a65dc ["INT_ADD", "register:40f0:8", ["const:6a65dc:8", "const:4:8"]]
+ 006a65dc ["CALL", null, ["callee:006a65f4:8"]]
- 006a65cc bytes 06000094
+ 006a65dc bytes 06000094
~~~


<a id="compare-f83f920fd3bd1baf56aca09cc067a114"></a>

### [`006a65e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a65e4.md) → [`006a65f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md) FUN_006a65f4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006a6594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a6594.md) [`006a65e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a65e4.md) · 呼出先 3件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`006a65e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a65e4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`006a65a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md) [`006a65f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md) · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`006a65f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a6604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a65e4.md#insn-006a6604) · [`006a6610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a65e4.md#insn-006a6610) · [`006a661c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a6/006a65e4.md#insn-006a661c)
- 新版 [`006a6614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md#insn-006a6614) · [`006a6620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md#insn-006a6620) · [`006a662c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md#insn-006a662c)

~~~diff
- 006a6604 ["INT_ADD", "register:40f0:8", ["const:6a6604:8", "const:4:8"]]
- 006a6604 ["CALL", null, ["local:b0:8"]]
+ 006a6614 ["INT_ADD", "register:40f0:8", ["const:6a6614:8", "const:4:8"]]
+ 006a6614 ["CALL", null, ["local:b0:8"]]
- 006a6604 bytes f8ffff97
+ 006a6614 bytes f8ffff97
- 006a6610 ["INT_ADD", "register:40f0:8", ["const:6a6610:8", "const:4:8"]]
- 006a6610 ["CALL", null, ["local:b0:8"]]
+ 006a6620 ["INT_ADD", "register:40f0:8", ["const:6a6620:8", "const:4:8"]]
+ 006a6620 ["CALL", null, ["local:b0:8"]]
- 006a6610 bytes f5ffff97
+ 006a6620 bytes f5ffff97
- 006a661c ["INT_ADD", "register:40f0:8", ["const:6a661c:8", "const:4:8"]]
- 006a661c ["CALL", null, ["callee:005c1b9c:8"]]
+ 006a662c ["INT_ADD", "register:40f0:8", ["const:6a662c:8", "const:4:8"]]
+ 006a662c ["CALL", null, ["callee:005c1b9c:8"]]
- 006a661c bytes 5c6dfc97
+ 006a662c bytes 5c6dfc97
~~~


<a id="compare-bffad99f644390db52bcda0aaf52d61d"></a>

### [`006a76ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a7/006a76ec.md) → [`006a76fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a7/006a76fc.md) FUN_006a76fc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`006acd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ac/006acd20.md) [`006b0028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b0/006b0028.md) [`00986418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00986/00986418.md) · 呼出先 9件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md) [`008b7f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f44.md) [`008b894c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b894c.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md)
- 新版 呼出元 3件 [`006acd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acd30.md) [`006b0038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b0038.md) [`00986780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00986/00986780.md) · 呼出先 9件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md) [`008b82ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b82ac.md) [`008b8cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8cb4.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a7714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a7/006a76ec.md#insn-006a7714) · [`006a772c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a7/006a76ec.md#insn-006a772c) · [`006a7740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a7/006a76ec.md#insn-006a7740)
- 新版 [`006a7724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a7/006a76fc.md#insn-006a7724) · [`006a773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a7/006a76fc.md#insn-006a773c) · [`006a7750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a7/006a76fc.md#insn-006a7750)

~~~diff
- 006a7714 ["INT_ADD", "register:40f0:8", ["const:6a7714:8", "const:4:8"]]
- 006a7714 ["CALL", null, ["callee:00c54ff0:8"]]
+ 006a7724 ["INT_ADD", "register:40f0:8", ["const:6a7724:8", "const:4:8"]]
+ 006a7724 ["CALL", null, ["callee:00c54ff0:8"]]
- 006a7714 bytes 93b51694
+ 006a7724 bytes 33b61694
- 006a772c ["INT_ADD", "register:40f0:8", ["const:6a772c:8", "const:4:8"]]
- 006a772c ["CALL", null, ["callee:00c55020:8"]]
+ 006a773c ["INT_ADD", "register:40f0:8", ["const:6a773c:8", "const:4:8"]]
+ 006a773c ["CALL", null, ["callee:00c55020:8"]]
- 006a772c bytes 99b51694
+ 006a773c bytes 39b61694
- 006a7740 ["COPY", "register:0:8", ["register:4040:8"]]
- 006a7740 ["INT_ADD", "register:40f0:8", ["const:6a7740:8", "const:4:8"]]
- 006a7740 ["CALLIND", null, ["register:0:8"]]
+ 006a7750 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006a7750 ["INT_ADD", "register:40f0:8", ["const:6a7750:8", "const:4:8"]]
+ 006a7750 ["CALLIND", null, ["register:0:8"]]
- 006a7740 bytes 00013fd6
+ 006a7750 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fed7d596f4c5c434b0e9808d84d529b8"></a>

### [`006a9f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a9/006a9f3c.md) → [`006a9f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a9/006a9f4c.md) FUN_006a9f4c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006a9b6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a9/006a9b6c.md) [`006b00fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b0/006b00fc.md) · 呼出先 3件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md)
- 新版 呼出元 2件 [`006a9b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a9/006a9b7c.md) [`006b010c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b0/006b010c.md) · 呼出先 3件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a9f4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a9/006a9f3c.md#insn-006a9f4c) · [`006a9f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a9/006a9f3c.md#insn-006a9f5c) · [`006a9f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a9/006a9f3c.md#insn-006a9f68)
- 新版 [`006a9f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a9/006a9f4c.md#insn-006a9f5c) · [`006a9f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a9/006a9f4c.md#insn-006a9f6c) · [`006a9f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a9/006a9f4c.md#insn-006a9f78)

~~~diff
- 006a9f4c ["INT_ADD", "register:40f0:8", ["const:6a9f4c:8", "const:4:8"]]
- 006a9f4c ["CALL", null, ["callee:00852654:8"]]
+ 006a9f5c ["INT_ADD", "register:40f0:8", ["const:6a9f5c:8", "const:4:8"]]
+ 006a9f5c ["CALL", null, ["callee:00852654:8"]]
- 006a9f4c bytes 6ca10694
+ 006a9f5c bytes bea10694
- 006a9f5c ["INT_ADD", "register:40f0:8", ["const:6a9f5c:8", "const:4:8"]]
- 006a9f5c ["CALL", null, ["callee:008b8d34:8"]]
+ 006a9f6c ["INT_ADD", "register:40f0:8", ["const:6a9f6c:8", "const:4:8"]]
+ 006a9f6c ["CALL", null, ["callee:008b8d34:8"]]
- 006a9f5c bytes 9c3a0894
+ 006a9f6c bytes 723b0894
- 006a9f68 ["INT_ADD", "register:40f0:8", ["const:6a9f68:8", "const:4:8"]]
- 006a9f68 ["CALL", null, ["callee:008b8284:8"]]
+ 006a9f78 ["INT_ADD", "register:40f0:8", ["const:6a9f78:8", "const:4:8"]]
+ 006a9f78 ["CALL", null, ["callee:008b8284:8"]]
- 006a9f68 bytes ed370894
+ 006a9f78 bytes c3380894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f538ad68a7f260639ca6f10743312a05"></a>

### [`006ab550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ab/006ab550.md) → [`006ab560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab560.md) FUN_006ab560

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006acd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ac/006acd20.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`006acd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acd30.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006ab578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ab/006ab550.md#insn-006ab578) · [`006ab58c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ab/006ab550.md#insn-006ab58c) · [`006ab594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ab/006ab550.md#insn-006ab594)
- 新版 [`006ab588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab560.md#insn-006ab588) · [`006ab59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab560.md#insn-006ab59c) · [`006ab5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab560.md#insn-006ab5a4)

~~~diff
- 006ab578 ["INT_ADD", "register:40f0:8", ["const:6ab578:8", "const:4:8"]]
- 006ab578 ["CALL", null, ["callee:00c55020:8"]]
+ 006ab588 ["INT_ADD", "register:40f0:8", ["const:6ab588:8", "const:4:8"]]
+ 006ab588 ["CALL", null, ["callee:00c55020:8"]]
- 006ab578 bytes 06a61694
+ 006ab588 bytes a6a61694
- 006ab58c ["COPY", "register:0:8", ["register:4040:8"]]
- 006ab58c ["INT_ADD", "register:40f0:8", ["const:6ab58c:8", "const:4:8"]]
- 006ab58c ["CALLIND", null, ["register:0:8"]]
+ 006ab59c ["COPY", "register:0:8", ["register:4040:8"]]
+ 006ab59c ["INT_ADD", "register:40f0:8", ["const:6ab59c:8", "const:4:8"]]
+ 006ab59c ["CALLIND", null, ["register:0:8"]]
- 006ab58c bytes 00013fd6
+ 006ab59c bytes 00013fd6
- 006ab594 ["INT_ADD", "register:40f0:8", ["const:6ab594:8", "const:4:8"]]
- 006ab594 ["CALL", null, ["callee:00c591b0:8"]]
+ 006ab5a4 ["INT_ADD", "register:40f0:8", ["const:6ab5a4:8", "const:4:8"]]
+ 006ab5a4 ["CALL", null, ["callee:00c591b0:8"]]
- 006ab594 bytes 63b61694
+ 006ab5a4 bytes 03b71694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-442018e9d6d3cae2cf80c96ca3d5d7aa"></a>

### [`006af560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006af/006af560.md) → [`006af570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af570.md) FUN_006af570

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006ae338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ae/006ae338.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`006ae348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae348.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006af584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006af/006af560.md#insn-006af584) · [`006af5cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006af/006af560.md#insn-006af5cc) · [`006af5ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006af/006af560.md#insn-006af5ec)
- 新版 [`006af594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af570.md#insn-006af594) · [`006af5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af570.md#insn-006af5dc) · [`006af5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af570.md#insn-006af5fc)

~~~diff
- 006af584 ["INT_ADD", "register:40f0:8", ["const:6af584:8", "const:4:8"]]
- 006af584 ["CALL", null, ["callee:00c59310:8"]]
+ 006af594 ["INT_ADD", "register:40f0:8", ["const:6af594:8", "const:4:8"]]
+ 006af594 ["CALL", null, ["callee:00c59310:8"]]
- 006af584 bytes bfa61694
+ 006af594 bytes 5fa71694
- 006af5cc ["INT_ADD", "register:40f0:8", ["const:6af5cc:8", "const:4:8"]]
- 006af5cc ["CALL", null, ["callee:00c591c0:8"]]
+ 006af5dc ["INT_ADD", "register:40f0:8", ["const:6af5dc:8", "const:4:8"]]
+ 006af5dc ["CALL", null, ["callee:00c591c0:8"]]
- 006af5cc bytes 59a61694
+ 006af5dc bytes f9a61694
- 006af5ec ["INT_ADD", "register:40f0:8", ["const:6af5ec:8", "const:4:8"]]
- 006af5ec ["CALL", null, ["callee:00c59270:8"]]
+ 006af5fc ["INT_ADD", "register:40f0:8", ["const:6af5fc:8", "const:4:8"]]
+ 006af5fc ["CALL", null, ["callee:00c59270:8"]]
- 006af5ec bytes 7da61694
+ 006af5fc bytes 1da71694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e40713d0fe6c4bd4f36adc541bec112"></a>

### [`006af654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006af/006af654.md) → [`006af664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af664.md) FUN_006af664

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`006ae338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ae/006ae338.md) [`0082891c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00828/0082891c.md) [`009e5a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e5/009e5a08.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 3件 [`006ae348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae348.md) [`00828a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00828/00828a5c.md) [`009e5d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e5/009e5d70.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006af678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006af/006af654.md#insn-006af678) · [`006af6c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006af/006af654.md#insn-006af6c0) · [`006af6e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006af/006af654.md#insn-006af6e0)
- 新版 [`006af688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af664.md#insn-006af688) · [`006af6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af664.md#insn-006af6d0) · [`006af6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af664.md#insn-006af6f0)

~~~diff
- 006af678 ["INT_ADD", "register:40f0:8", ["const:6af678:8", "const:4:8"]]
- 006af678 ["CALL", null, ["callee:00c59310:8"]]
+ 006af688 ["INT_ADD", "register:40f0:8", ["const:6af688:8", "const:4:8"]]
+ 006af688 ["CALL", null, ["callee:00c59310:8"]]
- 006af678 bytes 82a61694
+ 006af688 bytes 22a71694
- 006af6c0 ["INT_ADD", "register:40f0:8", ["const:6af6c0:8", "const:4:8"]]
- 006af6c0 ["CALL", null, ["callee:00c591c0:8"]]
+ 006af6d0 ["INT_ADD", "register:40f0:8", ["const:6af6d0:8", "const:4:8"]]
+ 006af6d0 ["CALL", null, ["callee:00c591c0:8"]]
- 006af6c0 bytes 1ca61694
+ 006af6d0 bytes bca61694
- 006af6e0 ["INT_ADD", "register:40f0:8", ["const:6af6e0:8", "const:4:8"]]
- 006af6e0 ["CALL", null, ["callee:00c59270:8"]]
+ 006af6f0 ["INT_ADD", "register:40f0:8", ["const:6af6f0:8", "const:4:8"]]
+ 006af6f0 ["CALL", null, ["callee:00c59270:8"]]
- 006af6e0 bytes 40a61694
+ 006af6f0 bytes e0a61694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38dbad59fc7024c443c90c1f78008bfb"></a>

### [`006b25ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b25ec.md) → [`006b25fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b25fc.md) FUN_006b25fc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`006b7914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b7/006b7914.md) [`007f16b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f1/007f16b0.md) [`008cc7ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008cc/008cc7ec.md) [`00aed33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aed/00aed33c.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 4件 [`006b7924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7924.md) [`007f17f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f17f0.md) [`008ccb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cc/008ccb54.md) [`00aed5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed5c0.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006b260c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b25ec.md#insn-006b260c) · [`006b2620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b25ec.md#insn-006b2620) · [`006b2628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b25ec.md#insn-006b2628)
- 新版 [`006b261c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b25fc.md#insn-006b261c) · [`006b2630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b25fc.md#insn-006b2630) · [`006b2638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b25fc.md#insn-006b2638)

~~~diff
- 006b260c ["INT_ADD", "register:40f0:8", ["const:6b260c:8", "const:4:8"]]
- 006b260c ["CALL", null, ["callee:00c55020:8"]]
+ 006b261c ["INT_ADD", "register:40f0:8", ["const:6b261c:8", "const:4:8"]]
+ 006b261c ["CALL", null, ["callee:00c55020:8"]]
- 006b260c bytes e1891694
+ 006b261c bytes 818a1694
- 006b2620 ["COPY", "register:0:8", ["register:4040:8"]]
- 006b2620 ["INT_ADD", "register:40f0:8", ["const:6b2620:8", "const:4:8"]]
- 006b2620 ["CALLIND", null, ["register:0:8"]]
+ 006b2630 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006b2630 ["INT_ADD", "register:40f0:8", ["const:6b2630:8", "const:4:8"]]
+ 006b2630 ["CALLIND", null, ["register:0:8"]]
- 006b2620 bytes 00013fd6
+ 006b2630 bytes 00013fd6
- 006b2628 ["INT_ADD", "register:40f0:8", ["const:6b2628:8", "const:4:8"]]
- 006b2628 ["CALL", null, ["callee:00c591b0:8"]]
+ 006b2638 ["INT_ADD", "register:40f0:8", ["const:6b2638:8", "const:4:8"]]
+ 006b2638 ["CALL", null, ["callee:00c591b0:8"]]
- 006b2628 bytes 3e9a1694
+ 006b2638 bytes de9a1694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-472a1eb8bec2bb61a1a712b07f03bfe0"></a>

### [`006b2840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b2840.md) → [`006b2850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2850.md) FUN_006b2850

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`006b2f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b2f64.md) [`006b3888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b3/006b3888.md) [`008e76ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008e7/008e76ac.md) · 呼出先 7件 [`0064adf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064a/0064adf8.md) [`00658870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00658/00658870.md) [`006e8fd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e8/006e8fd4.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008b88dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b88dc.md)
- 新版 呼出元 3件 [`006b2f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2f74.md) [`006b3898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3898.md) [`008e7a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e7a14.md) · 呼出先 7件 [`0064ae08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064a/0064ae08.md) [`00658880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00658/00658880.md) [`006e8fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e8/006e8fe0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8c44.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006b28d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b2840.md#insn-006b28d8) · [`006b2948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b2840.md#insn-006b2948) · [`006b2980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b2840.md#insn-006b2980)
- 新版 [`006b28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2850.md#insn-006b28e8) · [`006b2958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2850.md#insn-006b2958) · [`006b2990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2850.md#insn-006b2990)

~~~diff
- 006b28d8 ["INT_ADD", "register:40f0:8", ["const:6b28d8:8", "const:4:8"]]
- 006b28d8 ["CALL", null, ["callee:006e8fe0:8"]]
+ 006b28e8 ["INT_ADD", "register:40f0:8", ["const:6b28e8:8", "const:4:8"]]
+ 006b28e8 ["CALL", null, ["callee:006e8fe0:8"]]
- 006b28d8 bytes bfd90094
+ 006b28e8 bytes bed90094
- 006b2948 ["INT_ADD", "register:40f0:8", ["const:6b2948:8", "const:4:8"]]
- 006b2948 ["CALL", null, ["callee:0064ae08:8"]]
+ 006b2958 ["INT_ADD", "register:40f0:8", ["const:6b2958:8", "const:4:8"]]
+ 006b2958 ["CALL", null, ["callee:0064ae08:8"]]
- 006b2948 bytes 2c61fe97
+ 006b2958 bytes 2c61fe97
- 006b2980 ["INT_ADD", "register:40f0:8", ["const:6b2980:8", "const:4:8"]]
- 006b2980 ["CALL", null, ["callee:00852654:8"]]
+ 006b2990 ["INT_ADD", "register:40f0:8", ["const:6b2990:8", "const:4:8"]]
+ 006b2990 ["CALL", null, ["callee:00852654:8"]]
- 006b2980 bytes df7e0694
+ 006b2990 bytes 317f0694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3351ad47a40fa51ee40820ed56ed70d3"></a>

### [`006b2d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b2d34.md) → [`006b2d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2d44.md) FUN_006b2d44

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) · 呼出先 1件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md)
- 新版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006b2d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b2d34.md#insn-006b2d8c)
- 新版 [`006b2d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2d44.md#insn-006b2d9c)

~~~diff
- 006b2d8c ["INT_ADD", "register:40f0:8", ["const:6b2d8c:8", "const:4:8"]]
- 006b2d8c ["CALL", null, ["callee:005c1b9c:8"]]
+ 006b2d9c ["INT_ADD", "register:40f0:8", ["const:6b2d9c:8", "const:4:8"]]
+ 006b2d9c ["CALL", null, ["callee:005c1b9c:8"]]
- 006b2d8c bytes 803bfc97
+ 006b2d9c bytes 803bfc97
~~~


<a id="compare-bc1bbcde5dffbfe7abdd4bb7f552379e"></a>

### [`006b7a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b7/006b7a78.md) → [`006b7a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7a88.md) FUN_006b7a88

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`006b7914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b7/006b7914.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`006b7924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7924.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006b7a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b7/006b7a78.md#insn-006b7a88)
- 新版 [`006b7a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7a88.md#insn-006b7a98)

~~~diff
- 006b7a88 ["INT_ADD", "register:40f0:8", ["const:6b7a88:8", "const:4:8"]]
- 006b7a88 ["CALL", null, ["callee:006b7924:8"]]
+ 006b7a98 ["INT_ADD", "register:40f0:8", ["const:6b7a98:8", "const:4:8"]]
+ 006b7a98 ["CALL", null, ["callee:006b7924:8"]]
- 006b7a88 bytes a3ffff97
+ 006b7a98 bytes a3ffff97
~~~


<a id="compare-0053bcb7cdd73ed5a404029da5d14221"></a>

### [`006b7a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b7/006b7a9c.md) → [`006b7aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7aac.md) FUN_006b7aac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`006b7914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b7/006b7914.md) [`006b7a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b7/006b7a9c.md) [`00aed33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aed/00aed33c.md) · 呼出先 4件 [`006b7a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b7/006b7a9c.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`006b7924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7924.md) [`006b7aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7aac.md) [`00aed5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed5c0.md) · 呼出先 4件 [`006b7aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7aac.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006b7ab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b7/006b7a9c.md#insn-006b7ab8) · [`006b7ac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b7/006b7a9c.md#insn-006b7ac4) · [`006b7ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b7/006b7a9c.md#insn-006b7ad8)
- 新版 [`006b7ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7aac.md#insn-006b7ac8) · [`006b7ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7aac.md#insn-006b7ad4) · [`006b7ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b7/006b7aac.md#insn-006b7ae8)

~~~diff
- 006b7ab8 ["INT_ADD", "register:40f0:8", ["const:6b7ab8:8", "const:4:8"]]
- 006b7ab8 ["CALL", null, ["local:b0:8"]]
+ 006b7ac8 ["INT_ADD", "register:40f0:8", ["const:6b7ac8:8", "const:4:8"]]
+ 006b7ac8 ["CALL", null, ["local:b0:8"]]
- 006b7ab8 bytes f9ffff97
+ 006b7ac8 bytes f9ffff97
- 006b7ac4 ["INT_ADD", "register:40f0:8", ["const:6b7ac4:8", "const:4:8"]]
- 006b7ac4 ["CALL", null, ["local:b0:8"]]
+ 006b7ad4 ["INT_ADD", "register:40f0:8", ["const:6b7ad4:8", "const:4:8"]]
+ 006b7ad4 ["CALL", null, ["local:b0:8"]]
- 006b7ac4 bytes f6ffff97
+ 006b7ad4 bytes f6ffff97
- 006b7ad8 ["INT_ADD", "register:40f0:8", ["const:6b7ad8:8", "const:4:8"]]
- 006b7ad8 ["CALL", null, ["callee:00c55020:8"]]
+ 006b7ae8 ["INT_ADD", "register:40f0:8", ["const:6b7ae8:8", "const:4:8"]]
+ 006b7ae8 ["CALL", null, ["callee:00c55020:8"]]
- 006b7ad8 bytes ae741694
+ 006b7ae8 bytes 4e751694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2407ac66d876fc536c08e02b9680300"></a>

### [`006b8f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b8/006b8f84.md) → [`006b8f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8f94.md) FUN_006b8f94

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006ffa48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ff/006ffa48.md) · 呼出先 2件 [`0046db10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046db10.md) [`006b8e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b8/006b8e6c.md)
- 新版 呼出元 1件 [`006ffa54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ffa54.md) · 呼出先 2件 [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md) [`006b8e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8e7c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006b8f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b8/006b8f84.md#insn-006b8f90) · [`006b8f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b8/006b8f84.md#insn-006b8f9c)
- 新版 [`006b8fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8f94.md#insn-006b8fa0) · [`006b8fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8f94.md#insn-006b8fac)

~~~diff
- 006b8f90 ["INT_ADD", "register:40f0:8", ["const:6b8f90:8", "const:4:8"]]
- 006b8f90 ["CALL", null, ["callee:006b8e7c:8"]]
+ 006b8fa0 ["INT_ADD", "register:40f0:8", ["const:6b8fa0:8", "const:4:8"]]
+ 006b8fa0 ["CALL", null, ["callee:006b8e7c:8"]]
- 006b8f90 bytes b7ffff97
+ 006b8fa0 bytes b7ffff97
- 006b8f9c ["INT_ADD", "register:40f0:8", ["const:6b8f9c:8", "const:4:8"]]
- 006b8f9c ["CALL", null, ["callee:0046db20:8"]]
+ 006b8fac ["INT_ADD", "register:40f0:8", ["const:6b8fac:8", "const:4:8"]]
+ 006b8fac ["CALL", null, ["callee:0046db20:8"]]
- 006b8f9c bytes ddd2f697
+ 006b8fac bytes ddd2f697
~~~


<a id="compare-2de2b5acb850e3f6ed84fc880e8dafa3"></a>

### [`006b8fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b8/006b8fe4.md) → [`006b8ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8ff4.md) FUN_006b8ff4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 1件 [`006b8e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b8/006b8e6c.md)
- 新版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 1件 [`006b8e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8e7c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006b8fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b8/006b8fe4.md#insn-006b8fec)
- 新版 [`006b8ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b8ff4.md#insn-006b8ffc)

~~~diff
- 006b8fec ["INT_ADD", "register:40f0:8", ["const:6b8fec:8", "const:4:8"]]
- 006b8fec ["CALL", null, ["callee:006b8e7c:8"]]
+ 006b8ffc ["INT_ADD", "register:40f0:8", ["const:6b8ffc:8", "const:4:8"]]
+ 006b8ffc ["CALL", null, ["callee:006b8e7c:8"]]
- 006b8fec bytes a0ffff97
+ 006b8ffc bytes a0ffff97
~~~


<a id="compare-667407890fce0596e3e4c6f6242fbe6d"></a>

### [`006b9060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9060.md) → [`006b9070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9070.md) FUN_006b9070

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006b89c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b8/006b89c0.md) · 呼出先 9件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006b904c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b904c.md) [`006b92e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b92e4.md) [`006b9354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9354.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md)
- 新版 呼出元 1件 [`006b89d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b89d0.md) · 呼出先 9件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md) [`006b92f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b92f4.md) [`006b9364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9364.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006b910c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9060.md#insn-006b910c) · [`006b9160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9060.md#insn-006b9160) · [`006b9180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9060.md#insn-006b9180)
- 新版 [`006b911c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9070.md#insn-006b911c) · [`006b9170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9070.md#insn-006b9170) · [`006b9190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9070.md#insn-006b9190)

~~~diff
- 006b910c ["INT_ADD", "register:40f0:8", ["const:6b910c:8", "const:4:8"]]
- 006b910c ["CALL", null, ["callee:00c591c0:8"]]
+ 006b911c ["INT_ADD", "register:40f0:8", ["const:6b911c:8", "const:4:8"]]
+ 006b911c ["CALL", null, ["callee:00c591c0:8"]]
- 006b910c bytes 897f1694
+ 006b911c bytes 29801694
- 006b9160 ["INT_ADD", "register:40f0:8", ["const:6b9160:8", "const:4:8"]]
- 006b9160 ["CALL", null, ["callee:00c591c0:8"]]
+ 006b9170 ["INT_ADD", "register:40f0:8", ["const:6b9170:8", "const:4:8"]]
+ 006b9170 ["CALL", null, ["callee:00c591c0:8"]]
- 006b9160 bytes 747f1694
+ 006b9170 bytes 14801694
- 006b9180 ["INT_ADD", "register:40f0:8", ["const:6b9180:8", "const:4:8"]]
- 006b9180 ["CALL", null, ["callee:00c59330:8"]]
+ 006b9190 ["INT_ADD", "register:40f0:8", ["const:6b9190:8", "const:4:8"]]
+ 006b9190 ["CALL", null, ["callee:00c59330:8"]]
- 006b9180 bytes c87f1694
+ 006b9190 bytes 68801694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-18fcaafb7b7f6a53c7c8611db67e3a7c"></a>

### [`006b92e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b92e4.md) → [`006b92f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b92f4.md) FUN_006b92f4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006b9060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9060.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`006b9070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9070.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006b9308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b92e4.md#insn-006b9308)
- 新版 [`006b9318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b92f4.md#insn-006b9318)

~~~diff
- 006b9308 ["INT_ADD", "register:40f0:8", ["const:6b9308:8", "const:4:8"]]
- 006b9308 ["CALL", null, ["callee:00c591e0:8"]]
+ 006b9318 ["INT_ADD", "register:40f0:8", ["const:6b9318:8", "const:4:8"]]
+ 006b9318 ["CALL", null, ["callee:00c591e0:8"]]
- 006b9308 bytes 127f1694
+ 006b9318 bytes b27f1694
~~~


<a id="compare-2fa2a074b13feb9c1487d78aef1be3e2"></a>

### [`006b9368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9368.md) → [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) FUN_006b9378

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`006b89c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b8/006b89c0.md) [`006b9368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9368.md) [`006b9dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9dec.md) · 呼出先 10件 [`006b904c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b904c.md) [`006b9368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9368.md) [`006b9dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9dec.md) [`006ba8dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba8dc.md) [`006ba948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba948.md)
- 新版 呼出元 3件 [`006b89d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b8/006b89d0.md) [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) [`006b9dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md) · 呼出先 10件 [`006b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md) [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) [`006b9dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md) [`006ba8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba8ec.md) [`006ba958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006b9408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9368.md#insn-006b9408) · [`006b9418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9368.md#insn-006b9418) · [`006b9454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9368.md#insn-006b9454)
- 新版 [`006b9418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md#insn-006b9418) · [`006b9428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md#insn-006b9428) · [`006b9464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md#insn-006b9464)

~~~diff
- 006b9408 ["INT_ADD", "register:40f0:8", ["const:6b9408:8", "const:4:8"]]
- 006b9408 ["CALL", null, ["callee:00c591c0:8"]]
+ 006b9418 ["INT_ADD", "register:40f0:8", ["const:6b9418:8", "const:4:8"]]
+ 006b9418 ["CALL", null, ["callee:00c591c0:8"]]
- 006b9408 bytes ca7e1694
+ 006b9418 bytes 6a7f1694
- 006b9418 ["INT_ADD", "register:40f0:8", ["const:6b9418:8", "const:4:8"]]
- 006b9418 ["CALL", null, ["callee:00c59330:8"]]
+ 006b9428 ["INT_ADD", "register:40f0:8", ["const:6b9428:8", "const:4:8"]]
+ 006b9428 ["CALL", null, ["callee:00c59330:8"]]
- 006b9418 bytes 227f1694
+ 006b9428 bytes c27f1694
- 006b9454 ["INT_ADD", "register:40f0:8", ["const:6b9454:8", "const:4:8"]]
- 006b9454 ["CALL", null, ["local:b0:8"]]
+ 006b9464 ["INT_ADD", "register:40f0:8", ["const:6b9464:8", "const:4:8"]]
+ 006b9464 ["CALL", null, ["local:b0:8"]]
- 006b9454 bytes c5ffff97
+ 006b9464 bytes c5ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9881addfacf9828eba257849f172102d"></a>

### [`006b9dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9dec.md) → [`006b9dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md) FUN_006b9dfc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006b9368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9368.md) · 呼出先 8件 [`006b904c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b904c.md) [`006b9368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9368.md) [`006ba8dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba8dc.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) · 呼出先 8件 [`006b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md) [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) [`006ba8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba8ec.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006b9ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9dec.md#insn-006b9ec0) · [`006b9ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9dec.md#insn-006b9ee0) · [`006b9ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9dec.md#insn-006b9ff8)
- 新版 [`006b9ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md#insn-006b9ed0) · [`006b9ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md#insn-006b9ef0) · [`006ba008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md#insn-006ba008)

~~~diff
- 006b9ec0 ["INT_ADD", "register:40f0:8", ["const:6b9ec0:8", "const:4:8"]]
- 006b9ec0 ["CALL", null, ["callee:00c591c0:8"]]
+ 006b9ed0 ["INT_ADD", "register:40f0:8", ["const:6b9ed0:8", "const:4:8"]]
+ 006b9ed0 ["CALL", null, ["callee:00c591c0:8"]]
- 006b9ec0 bytes 1c7c1694
+ 006b9ed0 bytes bc7c1694
- 006b9ee0 ["INT_ADD", "register:40f0:8", ["const:6b9ee0:8", "const:4:8"]]
- 006b9ee0 ["CALL", null, ["callee:00c59330:8"]]
+ 006b9ef0 ["INT_ADD", "register:40f0:8", ["const:6b9ef0:8", "const:4:8"]]
+ 006b9ef0 ["CALL", null, ["callee:00c59330:8"]]
- 006b9ee0 bytes 707c1694
+ 006b9ef0 bytes 107d1694
- 006b9ff8 ["INT_ADD", "register:40f0:8", ["const:6b9ff8:8", "const:4:8"]]
- 006b9ff8 ["CALL", null, ["callee:00c591c0:8"]]
+ 006ba008 ["INT_ADD", "register:40f0:8", ["const:6ba008:8", "const:4:8"]]
+ 006ba008 ["CALL", null, ["callee:00c591c0:8"]]
- 006b9ff8 bytes ce7b1694
+ 006ba008 bytes 6e7c1694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba7c482e5368b422cbc7430e843c1798"></a>

### [`006ba8dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba8dc.md) → [`006ba8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba8ec.md) FUN_006ba8ec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`006b9368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9368.md) [`006b9dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9dec.md) [`006ba948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba948.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) [`006b9dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md) [`006ba958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006ba92c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba8dc.md#insn-006ba92c)
- 新版 [`006ba93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba8ec.md#insn-006ba93c)

~~~diff
- 006ba92c ["INT_ADD", "register:40f0:8", ["const:6ba92c:8", "const:4:8"]]
- 006ba92c ["CALL", null, ["callee:00c591e0:8"]]
+ 006ba93c ["INT_ADD", "register:40f0:8", ["const:6ba93c:8", "const:4:8"]]
+ 006ba93c ["CALL", null, ["callee:00c591e0:8"]]
- 006ba92c bytes 89791694
+ 006ba93c bytes 297a1694
~~~


<a id="compare-73b3444534c9589e15dcf57592f23673"></a>

### [`006ba948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba948.md) → [`006ba958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md) FUN_006ba958

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006b9368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b9368.md) [`006ba948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba948.md) · 呼出先 8件 [`006b904c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b904c.md) [`006ba8dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba8dc.md) [`006ba948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba948.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) [`006ba958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md) · 呼出先 8件 [`006b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md) [`006ba8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba8ec.md) [`006ba958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006ba9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba948.md#insn-006ba9ec) · [`006baa0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba948.md#insn-006baa0c) · [`006baa5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ba/006ba948.md#insn-006baa5c)
- 新版 [`006ba9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md#insn-006ba9fc) · [`006baa1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md#insn-006baa1c) · [`006baa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md#insn-006baa6c)

~~~diff
- 006ba9ec ["INT_ADD", "register:40f0:8", ["const:6ba9ec:8", "const:4:8"]]
- 006ba9ec ["CALL", null, ["callee:00c591c0:8"]]
+ 006ba9fc ["INT_ADD", "register:40f0:8", ["const:6ba9fc:8", "const:4:8"]]
+ 006ba9fc ["CALL", null, ["callee:00c591c0:8"]]
- 006ba9ec bytes 51791694
+ 006ba9fc bytes f1791694
- 006baa0c ["INT_ADD", "register:40f0:8", ["const:6baa0c:8", "const:4:8"]]
- 006baa0c ["CALL", null, ["callee:00c59330:8"]]
+ 006baa1c ["INT_ADD", "register:40f0:8", ["const:6baa1c:8", "const:4:8"]]
+ 006baa1c ["CALL", null, ["callee:00c59330:8"]]
- 006baa0c bytes a5791694
+ 006baa1c bytes 457a1694
- 006baa5c ["INT_ADD", "register:40f0:8", ["const:6baa5c:8", "const:4:8"]]
- 006baa5c ["CALL", null, ["callee:00c591c0:8"]]
+ 006baa6c ["INT_ADD", "register:40f0:8", ["const:6baa6c:8", "const:4:8"]]
+ 006baa6c ["CALL", null, ["callee:00c591c0:8"]]
- 006baa5c bytes 35791694
+ 006baa6c bytes d5791694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c315bd88a5a3540775c1a47c4e0dcf3"></a>

### [`006bfa38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bf/006bfa38.md) → [`006bfa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bfa44.md) FUN_006bfa44

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`006bc0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bc/006bc0a0.md) [`00720498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00720/00720498.md) [`0088d874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0088d/0088d874.md) [`0090ecfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0090e/0090ecfc.md) [`0094826c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00948/0094826c.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md)
- 新版 呼出元 6件 [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) [`007204a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00720/007204a4.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) [`009485d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00948/009485d4.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006bfa78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bf/006bfa38.md#insn-006bfa78) · [`006bfa88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bf/006bfa38.md#insn-006bfa88) · [`006bfa94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bf/006bfa38.md#insn-006bfa94)
- 新版 [`006bfa84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bfa44.md#insn-006bfa84) · [`006bfa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bfa44.md#insn-006bfa94) · [`006bfaa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bfa44.md#insn-006bfaa0)

~~~diff
- 006bfa78 ["INT_ADD", "register:40f0:8", ["const:6bfa78:8", "const:4:8"]]
- 006bfa78 ["CALL", null, ["callee:00c5bb60:8"]]
+ 006bfa84 ["INT_ADD", "register:40f0:8", ["const:6bfa84:8", "const:4:8"]]
+ 006bfa84 ["CALL", null, ["callee:00c5bb60:8"]]
- 006bfa78 bytes 966f1694
+ 006bfa84 bytes 37701694
- 006bfa88 ["INT_ADD", "register:40f0:8", ["const:6bfa88:8", "const:4:8"]]
- 006bfa88 ["CALL", null, ["callee:00c5bb70:8"]]
+ 006bfa94 ["INT_ADD", "register:40f0:8", ["const:6bfa94:8", "const:4:8"]]
+ 006bfa94 ["CALL", null, ["callee:00c5bb70:8"]]
- 006bfa88 bytes 966f1694
+ 006bfa94 bytes 37701694
- 006bfa94 ["INT_ADD", "register:40f0:8", ["const:6bfa94:8", "const:4:8"]]
- 006bfa94 ["CALL", null, ["callee:00c5bb60:8"]]
+ 006bfaa0 ["INT_ADD", "register:40f0:8", ["const:6bfaa0:8", "const:4:8"]]
+ 006bfaa0 ["CALL", null, ["callee:00c5bb60:8"]]
- 006bfa94 bytes 8f6f1694
+ 006bfaa0 bytes 30701694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8548d8b116b65da88d19b7a64ca031b"></a>

### [`006bfbf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bf/006bfbf4.md) → [`006bfc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bfc00.md) FUN_006bfc00

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006bc0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bc/006bc0a0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006bfc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bf/006bfbf4.md#insn-006bfc20)
- 新版 [`006bfc2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bfc00.md#insn-006bfc2c)

~~~diff
- 006bfc20 ["INT_ADD", "register:40f0:8", ["const:6bfc20:8", "const:4:8"]]
- 006bfc20 ["CALL", null, ["callee:00c591e0:8"]]
+ 006bfc2c ["INT_ADD", "register:40f0:8", ["const:6bfc2c:8", "const:4:8"]]
+ 006bfc2c ["CALL", null, ["callee:00c591e0:8"]]
- 006bfc20 bytes cc641694
+ 006bfc2c bytes 6d651694
~~~


<a id="compare-71ab9d3fb2d8ecd9ac730240b2972d2e"></a>

### [`006bfc3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bf/006bfc3c.md) → [`006bfc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bfc48.md) FUN_006bfc48

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006bc0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bc/006bc0a0.md) · 呼出先 2件 [`005fe688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe688.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) · 呼出先 2件 [`005fe698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe698.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006bfc70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bf/006bfc3c.md#insn-006bfc70) · [`006bfc78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bf/006bfc3c.md#insn-006bfc78)
- 新版 [`006bfc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bfc48.md#insn-006bfc7c) · [`006bfc84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bfc48.md#insn-006bfc84)

~~~diff
- 006bfc70 ["INT_ADD", "register:40f0:8", ["const:6bfc70:8", "const:4:8"]]
- 006bfc70 ["CALL", null, ["callee:005fe698:8"]]
+ 006bfc7c ["INT_ADD", "register:40f0:8", ["const:6bfc7c:8", "const:4:8"]]
+ 006bfc7c ["CALL", null, ["callee:005fe698:8"]]
- 006bfc70 bytes 86fafc97
+ 006bfc7c bytes 87fafc97
- 006bfc78 ["INT_ADD", "register:40f0:8", ["const:6bfc78:8", "const:4:8"]]
- 006bfc78 ["CALL", null, ["callee:00c591e0:8"]]
+ 006bfc84 ["INT_ADD", "register:40f0:8", ["const:6bfc84:8", "const:4:8"]]
+ 006bfc84 ["CALL", null, ["callee:00c591e0:8"]]
- 006bfc78 bytes b6641694
+ 006bfc84 bytes 57651694
~~~


<a id="compare-d054cecee2a29a2792d9aea552edf261"></a>

### [`006c12a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c1/006c12a4.md) → [`006c12b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c1/006c12b0.md) FUN_006c12b0

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 1件 [`00470440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470440.md)
- 新版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 1件 [`00470450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470450.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c12d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c1/006c12a4.md#insn-006c12d4) · [`006c12e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c1/006c12a4.md#insn-006c12e8)
- 新版 [`006c12e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c1/006c12b0.md#insn-006c12e0) · [`006c12f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c1/006c12b0.md#insn-006c12f4)

~~~diff
- 006c12d4 ["INT_ADD", "register:40f0:8", ["const:6c12d4:8", "const:4:8"]]
- 006c12d4 ["CALL", null, ["callee:00470450:8"]]
+ 006c12e0 ["INT_ADD", "register:40f0:8", ["const:6c12e0:8", "const:4:8"]]
+ 006c12e0 ["CALL", null, ["callee:00470450:8"]]
- 006c12d4 bytes 5bbcf697
+ 006c12e0 bytes 5cbcf697
- 006c12e8 ["INT_ADD", "register:40f0:8", ["const:6c12e8:8", "const:4:8"]]
- 006c12e8 ["CALL", null, ["callee:00470450:8"]]
+ 006c12f4 ["INT_ADD", "register:40f0:8", ["const:6c12f4:8", "const:4:8"]]
+ 006c12f4 ["CALL", null, ["callee:00470450:8"]]
- 006c12e8 bytes 56bcf697
+ 006c12f4 bytes 57bcf697
~~~


<a id="compare-b2b7ea747ff673107d9b56ed3af035f5"></a>

### [`006c221c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c2/006c221c.md) → [`006c2228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c2/006c2228.md) FUN_006c2228

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006c2420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c2/006c2420.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`006c242c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c2/006c242c.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c22c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c2/006c221c.md#insn-006c22c4) · [`006c22fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c2/006c221c.md#insn-006c22fc)
- 新版 [`006c22d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c2/006c2228.md#insn-006c22d0) · [`006c2308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c2/006c2228.md#insn-006c2308)

~~~diff
- 006c22c4 ["INT_ADD", "register:40f0:8", ["const:6c22c4:8", "const:4:8"]]
- 006c22c4 ["CALL", null, ["callee:00c591c0:8"]]
+ 006c22d0 ["INT_ADD", "register:40f0:8", ["const:6c22d0:8", "const:4:8"]]
+ 006c22d0 ["CALL", null, ["callee:00c591c0:8"]]
- 006c22c4 bytes 1b5b1694
+ 006c22d0 bytes bc5b1694
- 006c22fc ["INT_ADD", "register:40f0:8", ["const:6c22fc:8", "const:4:8"]]
- 006c22fc ["CALL", null, ["callee:0043bf14:8"]]
+ 006c2308 ["INT_ADD", "register:40f0:8", ["const:6c2308:8", "const:4:8"]]
+ 006c2308 ["CALL", null, ["callee:0043bf14:8"]]
- 006c22fc bytes 02e7f597
+ 006c2308 bytes 03e7f597
~~~


<a id="compare-e6682a34c5ce07720ba792920b01a4f8"></a>

### [`006c34c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c34c4.md) → [`006c34d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c34d0.md) FUN_006c34d0

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 1件 [`006c3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3680.md)
- 新版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 1件 [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c34e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c34c4.md#insn-006c34e8)
- 新版 [`006c34f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c34d0.md#insn-006c34f4)

~~~diff
- 006c34e8 ["INT_ADD", "register:40f0:8", ["const:6c34e8:8", "const:4:8"]]
- 006c34e8 ["CALL", null, ["callee:006c368c:8"]]
+ 006c34f4 ["INT_ADD", "register:40f0:8", ["const:6c34f4:8", "const:4:8"]]
+ 006c34f4 ["CALL", null, ["callee:006c368c:8"]]
- 006c34e8 bytes 66000094
+ 006c34f4 bytes 66000094
~~~


<a id="compare-2b5cb067549431688cf07b14a9cfdb35"></a>

### [`006c34f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c34f8.md) → [`006c3504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3504.md) FUN_006c3504

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0064b598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064b/0064b598.md) [`006e97ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e9/006e97ac.md) · 呼出先 1件 [`006c3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3680.md)
- 新版 呼出元 2件 [`0064b5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064b/0064b5a8.md) [`006e97b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e9/006e97b8.md) · 呼出先 1件 [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c3510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c34f8.md#insn-006c3510)
- 新版 [`006c351c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3504.md#insn-006c351c)

~~~diff
- 006c3510 ["INT_ADD", "register:40f0:8", ["const:6c3510:8", "const:4:8"]]
- 006c3510 ["CALL", null, ["callee:006c368c:8"]]
+ 006c351c ["INT_ADD", "register:40f0:8", ["const:6c351c:8", "const:4:8"]]
+ 006c351c ["CALL", null, ["callee:006c368c:8"]]
- 006c3510 bytes 5c000094
+ 006c351c bytes 5c000094
~~~


<a id="compare-624c1acd67cf93853deaeea34bd9e66d"></a>

### [`006c35bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c35bc.md) → [`006c35c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c35c8.md) FUN_006c35c8

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 1件 [`006c3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3680.md)
- 新版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 1件 [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c35ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c35bc.md#insn-006c35ec)
- 新版 [`006c35f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c35c8.md#insn-006c35f8)

~~~diff
- 006c35ec ["INT_ADD", "register:40f0:8", ["const:6c35ec:8", "const:4:8"]]
- 006c35ec ["CALL", null, ["callee:006c368c:8"]]
+ 006c35f8 ["INT_ADD", "register:40f0:8", ["const:6c35f8:8", "const:4:8"]]
+ 006c35f8 ["CALL", null, ["callee:006c368c:8"]]
- 006c35ec bytes 25000094
+ 006c35f8 bytes 25000094
~~~


<a id="compare-68658bea31ab053aab0affb2b8956853"></a>

### [`006c3608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3608.md) → [`006c3614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3614.md) FUN_006c3614

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`006e6178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e6/006e6178.md) [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) [`008f49a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008f4/008f49a8.md) · 呼出先 1件 [`006c3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3680.md)
- 新版 呼出元 3件 [`006e6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e6/006e6184.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`008f4d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f4/008f4d10.md) · 呼出先 1件 [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c3624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3608.md#insn-006c3624)
- 新版 [`006c3630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3614.md#insn-006c3630)

~~~diff
- 006c3624 ["INT_ADD", "register:40f0:8", ["const:6c3624:8", "const:4:8"]]
- 006c3624 ["CALL", null, ["callee:006c368c:8"]]
+ 006c3630 ["INT_ADD", "register:40f0:8", ["const:6c3630:8", "const:4:8"]]
+ 006c3630 ["CALL", null, ["callee:006c368c:8"]]
- 006c3624 bytes 17000094
+ 006c3630 bytes 17000094
~~~


<a id="compare-458bec9e8883a48b33d1b91f3639b705"></a>

### [`006c3634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3634.md) → [`006c3640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3640.md) FUN_006c3640

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006b3fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b3/006b3fac.md) · 呼出先 1件 [`006c3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3680.md)
- 新版 呼出元 1件 [`006b3fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3fbc.md) · 呼出先 1件 [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c364c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3634.md#insn-006c364c)
- 新版 [`006c3658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3640.md#insn-006c3658)

~~~diff
- 006c364c ["INT_ADD", "register:40f0:8", ["const:6c364c:8", "const:4:8"]]
- 006c364c ["CALL", null, ["callee:006c368c:8"]]
+ 006c3658 ["INT_ADD", "register:40f0:8", ["const:6c3658:8", "const:4:8"]]
+ 006c3658 ["CALL", null, ["callee:006c368c:8"]]
- 006c364c bytes 0d000094
+ 006c3658 bytes 0d000094
~~~


<a id="compare-4b5b1d7b674ae5a55d34e75ea8269d27"></a>

### [`006c365c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c365c.md) → [`006c3668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3668.md) FUN_006c3668

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`0064b598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064b/0064b598.md) [`006b3fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b3/006b3fac.md) [`006e97ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e9/006e97ac.md) [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 1件 [`006c3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3680.md)
- 新版 呼出元 6件 [`0064b5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064b/0064b5a8.md) [`006b3fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3fbc.md) [`006e97b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e9/006e97b8.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 1件 [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c3670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c365c.md#insn-006c3670)
- 新版 [`006c367c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3668.md#insn-006c367c)

~~~diff
- 006c3670 ["INT_ADD", "register:40f0:8", ["const:6c3670:8", "const:4:8"]]
- 006c3670 ["CALL", null, ["callee:006c368c:8"]]
+ 006c367c ["INT_ADD", "register:40f0:8", ["const:6c367c:8", "const:4:8"]]
+ 006c367c ["CALL", null, ["callee:006c368c:8"]]
- 006c3670 bytes 04000094
+ 006c367c bytes 04000094
~~~


<a id="compare-1c087e86e87fb3a9c69796f0bfa268f3"></a>

### [`006c3e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3e7c.md) → [`006c3e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3e88.md) FUN_006c3e88

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0064f0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064f/0064f0a8.md) [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 3件 [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`006c3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3680.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 2件 [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 3件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c3ec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3e7c.md#insn-006c3ec8) · [`006c3ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3e7c.md#insn-006c3ef0) · [`006c3ef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c3/006c3e7c.md#insn-006c3ef4)
- 新版 [`006c3ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3e88.md#insn-006c3ed4) · [`006c3efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3e88.md#insn-006c3efc) · [`006c3f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3e88.md#insn-006c3f00)

~~~diff
- 006c3ec8 ["INT_ADD", "register:40f0:8", ["const:6c3ec8:8", "const:4:8"]]
- 006c3ec8 ["CALL", null, ["callee:006c368c:8"]]
+ 006c3ed4 ["INT_ADD", "register:40f0:8", ["const:6c3ed4:8", "const:4:8"]]
+ 006c3ed4 ["CALL", null, ["callee:006c368c:8"]]
- 006c3ec8 bytes eefdff97
+ 006c3ed4 bytes eefdff97
- 006c3ef0 ["INT_ADD", "register:40f0:8", ["const:6c3ef0:8", "const:4:8"]]
- 006c3ef0 ["CALL", null, ["callee:00852654:8"]]
+ 006c3efc ["INT_ADD", "register:40f0:8", ["const:6c3efc:8", "const:4:8"]]
+ 006c3efc ["CALL", null, ["callee:00852654:8"]]
- 006c3ef0 bytes 83390694
+ 006c3efc bytes d6390694
- 006c3ef4 ["INT_ADD", "register:40f0:8", ["const:6c3ef4:8", "const:4:8"]]
- 006c3ef4 ["CALL", null, ["callee:0046cd34:8"]]
+ 006c3f00 ["INT_ADD", "register:40f0:8", ["const:6c3f00:8", "const:4:8"]]
+ 006c3f00 ["CALL", null, ["callee:0046cd34:8"]]
- 006c3ef4 bytes 8ca3f697
+ 006c3f00 bytes 8da3f697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4e7037a47a6a9b58da424e41f31d69a"></a>

### [`006c408c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c408c.md) → [`006c4098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4098.md) FUN_006c4098

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 2件 [`0057c208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c208.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 2件 [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c40c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c408c.md#insn-006c40c8) · [`006c40f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c408c.md#insn-006c40f4) · [`006c4104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c408c.md#insn-006c4104)
- 新版 [`006c40d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4098.md#insn-006c40d4) · [`006c4100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4098.md#insn-006c4100) · [`006c4110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4098.md#insn-006c4110)

~~~diff
- 006c40c8 ["COPY", "register:0:8", ["register:4048:8"]]
- 006c40c8 ["INT_ADD", "register:40f0:8", ["const:6c40c8:8", "const:4:8"]]
- 006c40c8 ["CALLIND", null, ["register:0:8"]]
+ 006c40d4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 006c40d4 ["INT_ADD", "register:40f0:8", ["const:6c40d4:8", "const:4:8"]]
+ 006c40d4 ["CALLIND", null, ["register:0:8"]]
- 006c40c8 bytes 20013fd6
+ 006c40d4 bytes 20013fd6
- 006c40f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 006c40f4 ["INT_ADD", "register:40f0:8", ["const:6c40f4:8", "const:4:8"]]
- 006c40f4 ["CALLIND", null, ["register:0:8"]]
+ 006c4100 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006c4100 ["INT_ADD", "register:40f0:8", ["const:6c4100:8", "const:4:8"]]
+ 006c4100 ["CALLIND", null, ["register:0:8"]]
- 006c40f4 bytes 00013fd6
+ 006c4100 bytes 00013fd6
- 006c4104 ["INT_ADD", "register:40f0:8", ["const:6c4104:8", "const:4:8"]]
- 006c4104 ["CALL", null, ["callee:0057c218:8"]]
+ 006c4110 ["INT_ADD", "register:40f0:8", ["const:6c4110:8", "const:4:8"]]
+ 006c4110 ["CALL", null, ["callee:0057c218:8"]]
- 006c4104 bytes 41e0fa97
+ 006c4110 bytes 42e0fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-05ef385ed5b84da1199bbf1056264614"></a>

### [`006c4158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c4158.md) → [`006c4164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4164.md) FUN_006c4164

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 4件 [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`0046cde4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cde4.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00a83a34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a83/00a83a34.md)
- 新版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 4件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046cdf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cdf4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00a83cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a83/00a83cb8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c41a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c4158.md#insn-006c41a8) · [`006c41b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c4158.md#insn-006c41b8) · [`006c4238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c4158.md#insn-006c4238)
- 新版 [`006c41b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4164.md#insn-006c41b4) · [`006c41c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4164.md#insn-006c41c4) · [`006c4244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4164.md#insn-006c4244)

~~~diff
- 006c41a8 ["INT_ADD", "register:40f0:8", ["const:6c41a8:8", "const:4:8"]]
- 006c41a8 ["CALL", null, ["callee:00852654:8"]]
+ 006c41b4 ["INT_ADD", "register:40f0:8", ["const:6c41b4:8", "const:4:8"]]
+ 006c41b4 ["CALL", null, ["callee:00852654:8"]]
- 006c41a8 bytes d5380694
+ 006c41b4 bytes 28390694
- 006c41b8 ["INT_ADD", "register:40f0:8", ["const:6c41b8:8", "const:4:8"]]
- 006c41b8 ["CALL", null, ["callee:00a83cb8:8"]]
+ 006c41c4 ["INT_ADD", "register:40f0:8", ["const:6c41c4:8", "const:4:8"]]
+ 006c41c4 ["CALL", null, ["callee:00a83cb8:8"]]
- 006c41b8 bytes 1ffe0e94
+ 006c41c4 bytes bdfe0e94
- 006c4238 ["INT_ADD", "register:40f0:8", ["const:6c4238:8", "const:4:8"]]
- 006c4238 ["CALL", null, ["callee:00852654:8"]]
+ 006c4244 ["INT_ADD", "register:40f0:8", ["const:6c4244:8", "const:4:8"]]
+ 006c4244 ["CALL", null, ["callee:00852654:8"]]
- 006c4238 bytes b1380694
+ 006c4244 bytes 04390694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e2f8091e11591d82349808042dd8564"></a>

### [`006c45c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c45c8.md) → [`006c45d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c45d4.md) FUN_006c45d4

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0064ad80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064a/0064ad80.md) [`006c4640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c4640.md) [`006e8f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e8/006e8f5c.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 3件 [`0064ad90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064a/0064ad90.md) [`006c464c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c464c.md) [`006e8f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e8/006e8f68.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c460c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c45c8.md#insn-006c460c) · [`006c4620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c45c8.md#insn-006c4620) · [`006c4628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c45c8.md#insn-006c4628)
- 新版 [`006c4618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c45d4.md#insn-006c4618) · [`006c462c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c45d4.md#insn-006c462c) · [`006c4634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c45d4.md#insn-006c4634)

~~~diff
- 006c460c ["INT_ADD", "register:40f0:8", ["const:6c460c:8", "const:4:8"]]
- 006c460c ["CALL", null, ["callee:00c55020:8"]]
+ 006c4618 ["INT_ADD", "register:40f0:8", ["const:6c4618:8", "const:4:8"]]
+ 006c4618 ["CALL", null, ["callee:00c55020:8"]]
- 006c460c bytes e1411694
+ 006c4618 bytes 82421694
- 006c4620 ["COPY", "register:0:8", ["register:4040:8"]]
- 006c4620 ["INT_ADD", "register:40f0:8", ["const:6c4620:8", "const:4:8"]]
- 006c4620 ["CALLIND", null, ["register:0:8"]]
+ 006c462c ["COPY", "register:0:8", ["register:4040:8"]]
+ 006c462c ["INT_ADD", "register:40f0:8", ["const:6c462c:8", "const:4:8"]]
+ 006c462c ["CALLIND", null, ["register:0:8"]]
- 006c4620 bytes 00013fd6
+ 006c462c bytes 00013fd6
- 006c4628 ["INT_ADD", "register:40f0:8", ["const:6c4628:8", "const:4:8"]]
- 006c4628 ["CALL", null, ["callee:00c591b0:8"]]
+ 006c4634 ["INT_ADD", "register:40f0:8", ["const:6c4634:8", "const:4:8"]]
+ 006c4634 ["CALL", null, ["callee:00c591b0:8"]]
- 006c4628 bytes 3e521694
+ 006c4634 bytes df521694
~~~


<a id="compare-a213739a87868dc39d557fe650f58c95"></a>

### [`006c679c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c6/006c679c.md) → [`006c67a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c6/006c67a8.md) FUN_006c67a8

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009f6ab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f6/009f6ab4.md) · 呼出先 3件 [`006cb4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cb/006cb4bc.md) [`006d6720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d6720.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009f6e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f6e1c.md) · 呼出先 3件 [`006cb4c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cb4c8.md) [`006d672c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d672c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c67f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c6/006c679c.md#insn-006c67f8) · [`006c6854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c6/006c679c.md#insn-006c6854) · [`006c6888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c6/006c679c.md#insn-006c6888)
- 新版 [`006c6804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c6/006c67a8.md#insn-006c6804) · [`006c6860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c6/006c67a8.md#insn-006c6860) · [`006c6894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c6/006c67a8.md#insn-006c6894)

~~~diff
- 006c67f8 ["INT_ADD", "register:40f0:8", ["const:6c67f8:8", "const:4:8"]]
- 006c67f8 ["CALL", null, ["callee:006cb4c8:8"]]
+ 006c6804 ["INT_ADD", "register:40f0:8", ["const:6c6804:8", "const:4:8"]]
+ 006c6804 ["CALL", null, ["callee:006cb4c8:8"]]
- 006c67f8 bytes 31130094
+ 006c6804 bytes 31130094
- 006c6854 ["INT_ADD", "register:40f0:8", ["const:6c6854:8", "const:4:8"]]
- 006c6854 ["CALL", null, ["callee:006d672c:8"]]
+ 006c6860 ["INT_ADD", "register:40f0:8", ["const:6c6860:8", "const:4:8"]]
+ 006c6860 ["CALL", null, ["callee:006d672c:8"]]
- 006c6854 bytes b33f0094
+ 006c6860 bytes b33f0094
- 006c6888 ["INT_ADD", "register:40f0:8", ["const:6c6888:8", "const:4:8"]]
- 006c6888 ["CALL", null, ["callee:00c59210:8"]]
+ 006c6894 ["INT_ADD", "register:40f0:8", ["const:6c6894:8", "const:4:8"]]
+ 006c6894 ["CALL", null, ["callee:00c59210:8"]]
- 006c6888 bytes be491694
+ 006c6894 bytes 5f4a1694
~~~


<a id="compare-b9cc20db5ea3c61bd281db91298558fa"></a>

### [`006cbc94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cb/006cbc94.md) → [`006cbca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbca0.md) FUN_006cbca0

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006cbe7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cb/006cbe7c.md) [`006ccf80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cc/006ccf80.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`006d7428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7428.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`006cbe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbe88.md) [`006ccf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cc/006ccf8c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`006d7434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7434.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006cbcd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cb/006cbc94.md#insn-006cbcd4) · [`006cbcf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cb/006cbc94.md#insn-006cbcf8) · [`006cbd58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cb/006cbc94.md#insn-006cbd58)
- 新版 [`006cbce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbca0.md#insn-006cbce0) · [`006cbd04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbca0.md#insn-006cbd04) · [`006cbd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbca0.md#insn-006cbd64)

~~~diff
- 006cbcd4 ["INT_ADD", "register:40f0:8", ["const:6cbcd4:8", "const:4:8"]]
- 006cbcd4 ["CALL", null, ["callee:00c591c0:8"]]
+ 006cbce0 ["INT_ADD", "register:40f0:8", ["const:6cbce0:8", "const:4:8"]]
+ 006cbce0 ["CALL", null, ["callee:00c591c0:8"]]
- 006cbcd4 bytes 97341694
+ 006cbce0 bytes 38351694
- 006cbcf8 ["INT_ADD", "register:40f0:8", ["const:6cbcf8:8", "const:4:8"]]
- 006cbcf8 ["CALL", null, ["callee:0043bf14:8"]]
+ 006cbd04 ["INT_ADD", "register:40f0:8", ["const:6cbd04:8", "const:4:8"]]
+ 006cbd04 ["CALL", null, ["callee:0043bf14:8"]]
- 006cbcf8 bytes 83c0f597
+ 006cbd04 bytes 84c0f597
- 006cbd58 ["INT_ADD", "register:40f0:8", ["const:6cbd58:8", "const:4:8"]]
- 006cbd58 ["CALL", null, ["callee:00c591c0:8"]]
+ 006cbd64 ["INT_ADD", "register:40f0:8", ["const:6cbd64:8", "const:4:8"]]
+ 006cbd64 ["CALL", null, ["callee:00c591c0:8"]]
- 006cbd58 bytes 76341694
+ 006cbd64 bytes 17351694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c0b35bf02523efbc256bbcef069a44d"></a>

### [`006d0654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d0/006d0654.md) → [`006d0660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d0/006d0660.md) FUN_006d0660

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d0674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d0/006d0654.md#insn-006d0674) · [`006d0684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d0/006d0654.md#insn-006d0684)
- 新版 [`006d0680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d0/006d0660.md#insn-006d0680) · [`006d0690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d0/006d0660.md#insn-006d0690)

~~~diff
- 006d0674 ["COPY", "register:0:8", ["register:4040:8"]]
- 006d0674 ["INT_ADD", "register:40f0:8", ["const:6d0674:8", "const:4:8"]]
- 006d0674 ["CALLIND", null, ["register:0:8"]]
+ 006d0680 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006d0680 ["INT_ADD", "register:40f0:8", ["const:6d0680:8", "const:4:8"]]
+ 006d0680 ["CALLIND", null, ["register:0:8"]]
- 006d0674 bytes 00013fd6
+ 006d0680 bytes 00013fd6
- 006d0684 ["INT_ADD", "register:40f0:8", ["const:6d0684:8", "const:4:8"]]
- 006d0684 ["CALL", null, ["callee:00c591e0:8"]]
+ 006d0690 ["INT_ADD", "register:40f0:8", ["const:6d0690:8", "const:4:8"]]
+ 006d0690 ["CALL", null, ["callee:00c591e0:8"]]
- 006d0684 bytes 33221694
+ 006d0690 bytes d4221694
~~~


<a id="compare-177e44f1ad4cd7b3bcdb1261e135688d"></a>

### [`006d1660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d1/006d1660.md) → [`006d166c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d1/006d166c.md) FUN_006d166c

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006d4244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d4/006d4244.md) [`006d87f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d8/006d87f0.md) · 呼出先 3件 [`00676e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676e50.md) [`006d62ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d62ac.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`006d4250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d4/006d4250.md) [`006d87fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d8/006d87fc.md) · 呼出先 3件 [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`006d62b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d62b8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d16a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d1/006d1660.md#insn-006d16a0) · [`006d16cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d1/006d1660.md#insn-006d16cc) · [`006d16f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d1/006d1660.md#insn-006d16f8)
- 新版 [`006d16ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d1/006d166c.md#insn-006d16ac) · [`006d16d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d1/006d166c.md#insn-006d16d8) · [`006d1704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d1/006d166c.md#insn-006d1704)

~~~diff
- 006d16a0 ["INT_ADD", "register:40f0:8", ["const:6d16a0:8", "const:4:8"]]
- 006d16a0 ["CALL", null, ["callee:006d62b8:8"]]
+ 006d16ac ["INT_ADD", "register:40f0:8", ["const:6d16ac:8", "const:4:8"]]
+ 006d16ac ["CALL", null, ["callee:006d62b8:8"]]
- 006d16a0 bytes 03130094
+ 006d16ac bytes 03130094
- 006d16cc ["INT_ADD", "register:40f0:8", ["const:6d16cc:8", "const:4:8"]]
- 006d16cc ["CALL", null, ["callee:006d62b8:8"]]
+ 006d16d8 ["INT_ADD", "register:40f0:8", ["const:6d16d8:8", "const:4:8"]]
+ 006d16d8 ["CALL", null, ["callee:006d62b8:8"]]
- 006d16cc bytes f8120094
+ 006d16d8 bytes f8120094
- 006d16f8 ["INT_ADD", "register:40f0:8", ["const:6d16f8:8", "const:4:8"]]
- 006d16f8 ["CALL", null, ["callee:006d62b8:8"]]
+ 006d1704 ["INT_ADD", "register:40f0:8", ["const:6d1704:8", "const:4:8"]]
+ 006d1704 ["CALL", null, ["callee:006d62b8:8"]]
- 006d16f8 bytes ed120094
+ 006d1704 bytes ed120094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25c3b0bcbae5e08b8095913e0e0460d5"></a>

### [`006d2374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d2/006d2374.md) → [`006d2380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d2/006d2380.md) FUN_006d2380

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00986418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00986/00986418.md) · 呼出先 3件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00986780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00986/00986780.md) · 呼出先 3件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d2398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d2/006d2374.md#insn-006d2398) · [`006d23b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d2/006d2374.md#insn-006d23b0) · [`006d23d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d2/006d2374.md#insn-006d23d4)
- 新版 [`006d23a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d2/006d2380.md#insn-006d23a4) · [`006d23bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d2/006d2380.md#insn-006d23bc) · [`006d23e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d2/006d2380.md#insn-006d23e0)

~~~diff
- 006d2398 ["INT_ADD", "register:40f0:8", ["const:6d2398:8", "const:4:8"]]
- 006d2398 ["CALL", null, ["callee:00c54ff0:8"]]
+ 006d23a4 ["INT_ADD", "register:40f0:8", ["const:6d23a4:8", "const:4:8"]]
+ 006d23a4 ["CALL", null, ["callee:00c54ff0:8"]]
- 006d2398 bytes 720a1694
+ 006d23a4 bytes 130b1694
- 006d23b0 ["INT_ADD", "register:40f0:8", ["const:6d23b0:8", "const:4:8"]]
- 006d23b0 ["CALL", null, ["callee:00c55020:8"]]
+ 006d23bc ["INT_ADD", "register:40f0:8", ["const:6d23bc:8", "const:4:8"]]
+ 006d23bc ["CALL", null, ["callee:00c55020:8"]]
- 006d23b0 bytes 780a1694
+ 006d23bc bytes 190b1694
- 006d23d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 006d23d4 ["INT_ADD", "register:40f0:8", ["const:6d23d4:8", "const:4:8"]]
- 006d23d4 ["CALLIND", null, ["register:0:8"]]
+ 006d23e0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006d23e0 ["INT_ADD", "register:40f0:8", ["const:6d23e0:8", "const:4:8"]]
+ 006d23e0 ["CALLIND", null, ["register:0:8"]]
- 006d23d4 bytes 00013fd6
+ 006d23e0 bytes 00013fd6
~~~


<a id="compare-e56dca33156bf27f3324ddf93bde9351"></a>

### [`006d5f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d5/006d5f0c.md) → [`006d5f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d5/006d5f18.md) FUN_006d5f18

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0099803c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00998/0099803c.md) · 呼出先 2件 [`00665230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00665/00665230.md) [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 1件 [`009983a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00998/009983a4.md) · 呼出先 2件 [`00665240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00665/00665240.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d5f4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d5/006d5f0c.md#insn-006d5f4c) · [`006d5f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d5/006d5f0c.md#insn-006d5f68)
- 新版 [`006d5f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d5/006d5f18.md#insn-006d5f58) · [`006d5f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d5/006d5f18.md#insn-006d5f74)

~~~diff
- 006d5f4c ["INT_ADD", "register:40f0:8", ["const:6d5f4c:8", "const:4:8"]]
- 006d5f4c ["CALL", null, ["callee:00665240:8"]]
+ 006d5f58 ["INT_ADD", "register:40f0:8", ["const:6d5f58:8", "const:4:8"]]
+ 006d5f58 ["CALL", null, ["callee:00665240:8"]]
- 006d5f4c bytes b93cfe97
+ 006d5f58 bytes ba3cfe97
- 006d5f68 ["INT_ADD", "register:40f0:8", ["const:6d5f68:8", "const:4:8"]]
- 006d5f68 ["CALL", null, ["callee:00c59780:8"]]
+ 006d5f74 ["INT_ADD", "register:40f0:8", ["const:6d5f74:8", "const:4:8"]]
+ 006d5f74 ["CALL", null, ["callee:00c59780:8"]]
- 006d5f68 bytes 620d1694
+ 006d5f74 bytes 030e1694
~~~


<a id="compare-dc81f417e0ac42390b1428ce5dd9e82d"></a>

### [`006d6208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d6208.md) → [`006d6214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d6214.md) FUN_006d6214

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00ae231c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ae2/00ae231c.md) · 呼出先 3件 [`00665230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00665/00665230.md) [`006d5d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d5/006d5d00.md) [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 1件 [`00ae25a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae2/00ae25a0.md) · 呼出先 3件 [`00665240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00665/00665240.md) [`006d5d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d5/006d5d0c.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d6248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d6208.md#insn-006d6248) · [`006d6264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d6208.md#insn-006d6264)
- 新版 [`006d6254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d6214.md#insn-006d6254) · [`006d6270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d6214.md#insn-006d6270)

~~~diff
- 006d6248 ["INT_ADD", "register:40f0:8", ["const:6d6248:8", "const:4:8"]]
- 006d6248 ["CALL", null, ["callee:00665240:8"]]
+ 006d6254 ["INT_ADD", "register:40f0:8", ["const:6d6254:8", "const:4:8"]]
+ 006d6254 ["CALL", null, ["callee:00665240:8"]]
- 006d6248 bytes fa3bfe97
+ 006d6254 bytes fb3bfe97
- 006d6264 ["INT_ADD", "register:40f0:8", ["const:6d6264:8", "const:4:8"]]
- 006d6264 ["CALL", null, ["callee:00c59780:8"]]
+ 006d6270 ["INT_ADD", "register:40f0:8", ["const:6d6270:8", "const:4:8"]]
+ 006d6270 ["CALL", null, ["callee:00c59780:8"]]
- 006d6264 bytes a30c1694
+ 006d6270 bytes 440d1694
~~~


<a id="compare-9e476166966541ce34db9da20743ed60"></a>

### [`006d62ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d62ac.md) → [`006d62b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d62b8.md) FUN_006d62b8

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 17件 [`006c5700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c5/006c5700.md) [`006c688c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c6/006c688c.md) [`006c7218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c7/006c7218.md) [`006d1660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d1/006d1660.md) [`006d8b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d8/006d8b70.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`006d63d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d63d0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 17件 [`006c570c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c5/006c570c.md) [`006c6898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c6/006c6898.md) [`006c7224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c7/006c7224.md) [`006d166c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d1/006d166c.md) [`006d8b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d8/006d8b7c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`006d63dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d63dc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d6308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d62ac.md#insn-006d6308) · [`006d6328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d62ac.md#insn-006d6328) · [`006d6364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d62ac.md#insn-006d6364)
- 新版 [`006d6314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d62b8.md#insn-006d6314) · [`006d6334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d62b8.md#insn-006d6334) · [`006d6370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d62b8.md#insn-006d6370)

~~~diff
- 006d6308 ["INT_ADD", "register:40f0:8", ["const:6d6308:8", "const:4:8"]]
- 006d6308 ["CALL", null, ["callee:006d63dc:8"]]
+ 006d6314 ["INT_ADD", "register:40f0:8", ["const:6d6314:8", "const:4:8"]]
+ 006d6314 ["CALL", null, ["callee:006d63dc:8"]]
- 006d6308 bytes 32000094
+ 006d6314 bytes 32000094
- 006d6328 ["INT_ADD", "register:40f0:8", ["const:6d6328:8", "const:4:8"]]
- 006d6328 ["CALL", null, ["callee:00c591c0:8"]]
+ 006d6334 ["INT_ADD", "register:40f0:8", ["const:6d6334:8", "const:4:8"]]
+ 006d6334 ["CALL", null, ["callee:00c591c0:8"]]
- 006d6328 bytes 020b1694
+ 006d6334 bytes a30b1694
- 006d6364 ["INT_ADD", "register:40f0:8", ["const:6d6364:8", "const:4:8"]]
- 006d6364 ["CALL", null, ["callee:0043bf14:8"]]
+ 006d6370 ["INT_ADD", "register:40f0:8", ["const:6d6370:8", "const:4:8"]]
+ 006d6370 ["CALL", null, ["callee:0043bf14:8"]]
- 006d6364 bytes e896f597
+ 006d6370 bytes e996f597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91eae8ea4047e6abf0575cbd32123f07"></a>

### [`006d6720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d6720.md) → [`006d672c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d672c.md) FUN_006d672c

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`006c5700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c5/006c5700.md) [`006c679c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c6/006c679c.md) [`006c7218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c7/006c7218.md) [`006cbe7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cb/006cbe7c.md) [`006ccf80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cc/006ccf80.md) · 呼出先 2件 [`006d6720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d6720.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 6件 [`006c570c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c5/006c570c.md) [`006c67a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c6/006c67a8.md) [`006c7224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c7/006c7224.md) [`006cbe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbe88.md) [`006ccf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cc/006ccf8c.md) · 呼出先 2件 [`006d672c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d672c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d6740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d6720.md#insn-006d6740) · [`006d674c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d6720.md#insn-006d674c)
- 新版 [`006d674c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d672c.md#insn-006d674c) · [`006d6758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d672c.md#insn-006d6758)

~~~diff
- 006d6740 ["INT_ADD", "register:40f0:8", ["const:6d6740:8", "const:4:8"]]
- 006d6740 ["CALL", null, ["local:b0:8"]]
+ 006d674c ["INT_ADD", "register:40f0:8", ["const:6d674c:8", "const:4:8"]]
+ 006d674c ["CALL", null, ["local:b0:8"]]
- 006d6740 bytes f8ffff97
+ 006d674c bytes f8ffff97
- 006d674c ["INT_ADD", "register:40f0:8", ["const:6d674c:8", "const:4:8"]]
- 006d674c ["CALL", null, ["local:b0:8"]]
+ 006d6758 ["INT_ADD", "register:40f0:8", ["const:6d6758:8", "const:4:8"]]
+ 006d6758 ["CALL", null, ["local:b0:8"]]
- 006d674c bytes f5ffff97
+ 006d6758 bytes f5ffff97
~~~


<a id="compare-880b3d35abae4aec5aafd644a529bea9"></a>

### [`006d7428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7428.md) → [`006d7434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7434.md) FUN_006d7434

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006cbc94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cb/006cbc94.md) [`006d7428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7428.md) · 呼出先 2件 [`006d7428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7428.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`006cbca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbca0.md) [`006d7434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7434.md) · 呼出先 2件 [`006d7434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7434.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d7448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7428.md#insn-006d7448) · [`006d7454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7428.md#insn-006d7454)
- 新版 [`006d7454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7434.md#insn-006d7454) · [`006d7460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7434.md#insn-006d7460)

~~~diff
- 006d7448 ["INT_ADD", "register:40f0:8", ["const:6d7448:8", "const:4:8"]]
- 006d7448 ["CALL", null, ["local:b0:8"]]
+ 006d7454 ["INT_ADD", "register:40f0:8", ["const:6d7454:8", "const:4:8"]]
+ 006d7454 ["CALL", null, ["local:b0:8"]]
- 006d7448 bytes f8ffff97
+ 006d7454 bytes f8ffff97
- 006d7454 ["INT_ADD", "register:40f0:8", ["const:6d7454:8", "const:4:8"]]
- 006d7454 ["CALL", null, ["local:b0:8"]]
+ 006d7460 ["INT_ADD", "register:40f0:8", ["const:6d7460:8", "const:4:8"]]
+ 006d7460 ["CALL", null, ["local:b0:8"]]
- 006d7454 bytes f5ffff97
+ 006d7460 bytes f5ffff97
~~~


<a id="compare-e504250ca89ce57819defa55c23cdf79"></a>

### [`006d746c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d746c.md) → [`006d7478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7478.md) FUN_006d7478

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006d02f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d0/006d02f4.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5b920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b920.md)
- 新版 呼出元 1件 [`006d0300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d0/006d0300.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d747c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d746c.md#insn-006d747c)
- 新版 [`006d7488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7478.md#insn-006d7488)

~~~diff
- 006d747c ["INT_ADD", "register:40f0:8", ["const:6d747c:8", "const:4:8"]]
- 006d747c ["CALL", null, ["callee:00c5bbb0:8"]]
+ 006d7488 ["INT_ADD", "register:40f0:8", ["const:6d7488:8", "const:4:8"]]
+ 006d7488 ["CALL", null, ["callee:00c5bbb0:8"]]
- 006d747c bytes 29111694
+ 006d7488 bytes ca111694
~~~


<a id="compare-80cd062f600ba622edb75d98fd0552a2"></a>

### [`006d7aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aec.md) → [`006d7af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7af8.md) FUN_006d7af8

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 13件 [`006d7490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7490.md) [`007f4e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f4/007f4e48.md) [`00bf3c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3c7c.md) [`00bf3cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3cfc.md) [`00c18690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c18/00c18690.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 13件 [`006d749c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d749c.md) [`007f4f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f4/007f4f88.md) [`00bf3f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3f00.md) [`00bf3f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3f80.md) [`00c18914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c18914.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d7b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aec.md#insn-006d7b50) · [`006d7b7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aec.md#insn-006d7b7c) · [`006d7b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aec.md#insn-006d7b80)
- 新版 [`006d7b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7af8.md#insn-006d7b5c) · [`006d7b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7af8.md#insn-006d7b88) · [`006d7b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7af8.md#insn-006d7b8c)

~~~diff
- 006d7b50 ["INT_ADD", "register:40f0:8", ["const:6d7b50:8", "const:4:8"]]
- 006d7b50 ["CALL", null, ["callee:00c591c0:8"]]
+ 006d7b5c ["INT_ADD", "register:40f0:8", ["const:6d7b5c:8", "const:4:8"]]
+ 006d7b5c ["CALL", null, ["callee:00c591c0:8"]]
- 006d7b50 bytes f8041694
+ 006d7b5c bytes 99051694
- 006d7b7c ["INT_ADD", "register:40f0:8", ["const:6d7b7c:8", "const:4:8"]]
- 006d7b7c ["CALL", null, ["callee:006d7ab4:8"]]
+ 006d7b88 ["INT_ADD", "register:40f0:8", ["const:6d7b88:8", "const:4:8"]]
+ 006d7b88 ["CALL", null, ["callee:006d7ab4:8"]]
- 006d7b7c bytes cbffff97
+ 006d7b88 bytes cbffff97
- 006d7b80 ["INT_ADD", "register:40f0:8", ["const:6d7b80:8", "const:4:8"]]
- 006d7b80 ["CALL", null, ["callee:00441230:8"]]
+ 006d7b8c ["INT_ADD", "register:40f0:8", ["const:6d7b8c:8", "const:4:8"]]
+ 006d7b8c ["CALL", null, ["callee:00441230:8"]]
- 006d7b80 bytes a8a5f597
+ 006d7b8c bytes a9a5f597
~~~


<a id="compare-c0f97fa082d3f391069cf92de334ed31"></a>

### [`006d82fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d8/006d82fc.md) → [`006d8308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d8/006d8308.md) FUN_006d8308

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 10件 [`006d18c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d1/006d18c0.md) [`006d23ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d2/006d23ec.md) [`006d8660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d8/006d8660.md) [`006d8b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d8/006d8b70.md) [`006d9108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d9/006d9108.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00676e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676e50.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 10件 [`006d18cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d1/006d18cc.md) [`006d23f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d2/006d23f8.md) [`006d866c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d8/006d866c.md) [`006d8b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d8/006d8b7c.md) [`006d9114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d9/006d9114.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d843c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d8/006d82fc.md#insn-006d843c) · [`006d84f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d8/006d82fc.md#insn-006d84f8) · [`006d851c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d8/006d82fc.md#insn-006d851c)
- 新版 [`006d8448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d8/006d8308.md#insn-006d8448) · [`006d8504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d8/006d8308.md#insn-006d8504) · [`006d8528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d8/006d8308.md#insn-006d8528)

~~~diff
- 006d843c ["INT_ADD", "register:40f0:8", ["const:6d843c:8", "const:4:8"]]
- 006d843c ["CALL", null, ["callee:0043bf14:8"]]
+ 006d8448 ["INT_ADD", "register:40f0:8", ["const:6d8448:8", "const:4:8"]]
+ 006d8448 ["CALL", null, ["callee:0043bf14:8"]]
- 006d843c bytes b28ef597
+ 006d8448 bytes b38ef597
- 006d84f8 ["INT_ADD", "register:40f0:8", ["const:6d84f8:8", "const:4:8"]]
- 006d84f8 ["CALL", null, ["callee:00676e60:8"]]
+ 006d8504 ["INT_ADD", "register:40f0:8", ["const:6d8504:8", "const:4:8"]]
+ 006d8504 ["CALL", null, ["callee:00676e60:8"]]
- 006d84f8 bytes 567afe97
+ 006d8504 bytes 577afe97
- 006d851c ["INT_ADD", "register:40f0:8", ["const:6d851c:8", "const:4:8"]]
- 006d851c ["CALL", null, ["callee:00676e60:8"]]
+ 006d8528 ["INT_ADD", "register:40f0:8", ["const:6d8528:8", "const:4:8"]]
+ 006d8528 ["CALL", null, ["callee:00676e60:8"]]
- 006d851c bytes 4d7afe97
+ 006d8528 bytes 4e7afe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-210d8c5612e6482afb807a622b3cb5b4"></a>

### [`006db35c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006db/006db35c.md) → [`006db368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db368.md) FUN_006db368

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 1件 [`0046db10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046db10.md)
- 新版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 1件 [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006db3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006db/006db35c.md#insn-006db3d0)
- 新版 [`006db3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db368.md#insn-006db3dc)

~~~diff
- 006db3d0 ["INT_ADD", "register:40f0:8", ["const:6db3d0:8", "const:4:8"]]
- 006db3d0 ["CALL", null, ["callee:0046db20:8"]]
+ 006db3dc ["INT_ADD", "register:40f0:8", ["const:6db3dc:8", "const:4:8"]]
+ 006db3dc ["CALL", null, ["callee:0046db20:8"]]
- 006db3d0 bytes d049f697
+ 006db3dc bytes d149f697
~~~


<a id="compare-88225771b07244a5dbd89d658c7cd476"></a>

### [`006db424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006db/006db424.md) → [`006db430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db430.md) FUN_006db430

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 4件 [`00480e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480e98.md) [`00480ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480ef0.md) [`004810a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004810a8.md) [`004813f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004813f8.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 4件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006db444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006db/006db424.md#insn-006db444) · [`006db450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006db/006db424.md#insn-006db450) · [`006db45c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006db/006db424.md#insn-006db45c)
- 新版 [`006db450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db430.md#insn-006db450) · [`006db45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db430.md#insn-006db45c) · [`006db468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db430.md#insn-006db468)

~~~diff
- 006db444 ["INT_ADD", "register:40f0:8", ["const:6db444:8", "const:4:8"]]
- 006db444 ["CALL", null, ["callee:00480f00:8"]]
+ 006db450 ["INT_ADD", "register:40f0:8", ["const:6db450:8", "const:4:8"]]
+ 006db450 ["CALL", null, ["callee:00480f00:8"]]
- 006db444 bytes ab96f697
+ 006db450 bytes ac96f697
- 006db450 ["INT_ADD", "register:40f0:8", ["const:6db450:8", "const:4:8"]]
- 006db450 ["CALL", null, ["callee:00481408:8"]]
+ 006db45c ["INT_ADD", "register:40f0:8", ["const:6db45c:8", "const:4:8"]]
+ 006db45c ["CALL", null, ["callee:00481408:8"]]
- 006db450 bytes ea97f697
+ 006db45c bytes eb97f697
- 006db45c ["INT_ADD", "register:40f0:8", ["const:6db45c:8", "const:4:8"]]
- 006db45c ["CALL", null, ["callee:00480ea8:8"]]
+ 006db468 ["INT_ADD", "register:40f0:8", ["const:6db468:8", "const:4:8"]]
+ 006db468 ["CALL", null, ["callee:00480ea8:8"]]
- 006db45c bytes 8f96f697
+ 006db468 bytes 9096f697
~~~


<a id="compare-ad7cc52a1dd6f4648565847cf8fc3484"></a>

### [`006db474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006db/006db474.md) → [`006db480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db480.md) FUN_006db480

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 4件 [`00480478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480478.md) [`004804d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/004804d8.md) [`00480658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480658.md) [`00480aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480aa4.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 4件 [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006db48c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006db/006db474.md#insn-006db48c) · [`006db49c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006db/006db474.md#insn-006db49c) · [`006db4a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006db/006db474.md#insn-006db4a8)
- 新版 [`006db498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db480.md#insn-006db498) · [`006db4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db480.md#insn-006db4a8) · [`006db4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db480.md#insn-006db4b4)

~~~diff
- 006db48c ["INT_ADD", "register:40f0:8", ["const:6db48c:8", "const:4:8"]]
- 006db48c ["CALL", null, ["callee:004804e8:8"]]
+ 006db498 ["INT_ADD", "register:40f0:8", ["const:6db498:8", "const:4:8"]]
+ 006db498 ["CALL", null, ["callee:004804e8:8"]]
- 006db48c bytes 1394f697
+ 006db498 bytes 1494f697
- 006db49c ["INT_ADD", "register:40f0:8", ["const:6db49c:8", "const:4:8"]]
- 006db49c ["CALL", null, ["callee:00480ab4:8"]]
+ 006db4a8 ["INT_ADD", "register:40f0:8", ["const:6db4a8:8", "const:4:8"]]
+ 006db4a8 ["CALL", null, ["callee:00480ab4:8"]]
- 006db49c bytes 8295f697
+ 006db4a8 bytes 8395f697
- 006db4a8 ["INT_ADD", "register:40f0:8", ["const:6db4a8:8", "const:4:8"]]
- 006db4a8 ["CALL", null, ["callee:00480488:8"]]
+ 006db4b4 ["INT_ADD", "register:40f0:8", ["const:6db4b4:8", "const:4:8"]]
+ 006db4b4 ["CALL", null, ["callee:00480488:8"]]
- 006db4a8 bytes f493f697
+ 006db4b4 bytes f593f697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f21ef7afedfbb9bc34640895d2de6634"></a>

### [`006dca84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006dc/006dca84.md) → [`006dca90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dca90.md) FUN_006dca90

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) · 呼出先 1件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md)
- 新版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006dca9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006dc/006dca84.md#insn-006dca9c)
- 新版 [`006dcaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dca90.md#insn-006dcaa8)

~~~diff
- 006dca9c ["INT_ADD", "register:40f0:8", ["const:6dca9c:8", "const:4:8"]]
- 006dca9c ["CALL", null, ["callee:005c1b9c:8"]]
+ 006dcaa8 ["INT_ADD", "register:40f0:8", ["const:6dcaa8:8", "const:4:8"]]
+ 006dcaa8 ["CALL", null, ["callee:005c1b9c:8"]]
- 006dca9c bytes 3c94fb97
+ 006dcaa8 bytes 3d94fb97
~~~


<a id="compare-0777940ec92fa069db7273b77e1c8578"></a>

### [`006dcb50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006dc/006dcb50.md) → [`006dcb5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dcb5c.md) FUN_006dcb5c

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00480538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480538.md) [`00480750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480750.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md) [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006dcba0",
      "incomplete_value": true,
      "site": "006dcba4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`006dcb98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006dc/006dcb50.md#insn-006dcb98) · [`006dcb78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006dc/006dcb50.md#insn-006dcb78) · [`006dcbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006dc/006dcb50.md#insn-006dcbbc)
- 新版 [`006dcba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dcb5c.md#insn-006dcba4) · [`006dcb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dcb5c.md#insn-006dcb84) · [`006dcbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dcb5c.md#insn-006dcbc8)

~~~diff
- 006dcb98 ["INT_ADD", "register:40f0:8", ["const:6dcb98:8", "const:4:8"]]
- 006dcb98 ["CALL", null, ["callee:0043bf14:8"]]
+ 006dcba4 ["INT_ADD", "register:40f0:8", ["const:6dcba4:8", "const:4:8"]]
+ 006dcba4 ["CALL", null, ["callee:0043bf14:8"]]
- 006dcb98 bytes db7cf597
+ 006dcba4 bytes dc7cf597
- 006dcb78 ["INT_ADD", "register:40f0:8", ["const:6dcb78:8", "const:4:8"]]
- 006dcb78 ["CALL", null, ["callee:00480548:8"]]
+ 006dcb84 ["INT_ADD", "register:40f0:8", ["const:6dcb84:8", "const:4:8"]]
+ 006dcb84 ["CALL", null, ["callee:00480548:8"]]
- 006dcb78 bytes 708ef697
+ 006dcb84 bytes 718ef697
- 006dcbbc ["INT_ADD", "register:40f0:8", ["const:6dcbbc:8", "const:4:8"]]
- 006dcbbc ["CALL", null, ["callee:00480548:8"]]
+ 006dcbc8 ["INT_ADD", "register:40f0:8", ["const:6dcbc8:8", "const:4:8"]]
+ 006dcbc8 ["CALL", null, ["callee:00480548:8"]]
- 006dcbbc bytes 5f8ef697
+ 006dcbc8 bytes 608ef697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9624ffe6ecc49557bcc650eaafdec456"></a>

### [`006deb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006de/006deb1c.md) → [`006deb28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006de/006deb28.md) FUN_006deb28

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 3件 [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`0046db10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046db10.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 3件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006deb34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006de/006deb1c.md#insn-006deb34) · [`006deb50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006de/006deb1c.md#insn-006deb50) · [`006deb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006de/006deb1c.md#insn-006deb54)
- 新版 [`006deb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006de/006deb28.md#insn-006deb40) · [`006deb5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006de/006deb28.md#insn-006deb5c) · [`006deb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006de/006deb28.md#insn-006deb60)

~~~diff
- 006deb34 ["INT_ADD", "register:40f0:8", ["const:6deb34:8", "const:4:8"]]
- 006deb34 ["CALL", null, ["callee:0046db20:8"]]
+ 006deb40 ["INT_ADD", "register:40f0:8", ["const:6deb40:8", "const:4:8"]]
+ 006deb40 ["CALL", null, ["callee:0046db20:8"]]
- 006deb34 bytes f73bf697
+ 006deb40 bytes f83bf697
- 006deb50 ["INT_ADD", "register:40f0:8", ["const:6deb50:8", "const:4:8"]]
- 006deb50 ["CALL", null, ["callee:00852654:8"]]
+ 006deb5c ["INT_ADD", "register:40f0:8", ["const:6deb5c:8", "const:4:8"]]
+ 006deb5c ["CALL", null, ["callee:00852654:8"]]
- 006deb50 bytes 6bce0594
+ 006deb5c bytes bece0594
- 006deb54 ["INT_ADD", "register:40f0:8", ["const:6deb54:8", "const:4:8"]]
- 006deb54 ["CALL", null, ["callee:0046cd34:8"]]
+ 006deb60 ["INT_ADD", "register:40f0:8", ["const:6deb60:8", "const:4:8"]]
+ 006deb60 ["CALL", null, ["callee:0046cd34:8"]]
- 006deb54 bytes 7438f697
+ 006deb60 bytes 7538f697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0b1bcd85138b680d96cf5558d6adde6"></a>

### [`006deb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006de/006deb90.md) → [`006deb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006de/006deb9c.md) FUN_006deb9c

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`006dee9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006de/006dee9c.md) [`006e22b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e2/006e22b0.md) [`006e3728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e3/006e3728.md) · 呼出先 4件 [`006b2af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b2/006b2af4.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`0085c2e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c2e4.md) [`009ddecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009ddecc.md)
- 新版 呼出元 3件 [`006deea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006de/006deea8.md) [`006e22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e2/006e22bc.md) [`006e3734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e3/006e3734.md) · 呼出先 4件 [`006b2b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2b04.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0085c43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c43c.md) [`009de234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009de/009de234.md)

変更の種類 constant, local_def_use, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006deba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006de/006deb90.md#insn-006deba0) · [`006debac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006de/006deb90.md#insn-006debac) · [`006debb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006de/006deb90.md#insn-006debb4)
- 新版 [`006debac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006de/006deb9c.md#insn-006debac) · [`006debb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006de/006deb9c.md#insn-006debb8) · [`006debc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006de/006deb9c.md#insn-006debc0)

~~~diff
- 006deba0 ["INT_ADD", "register:40f0:8", ["const:6deba0:8", "const:4:8"]]
- 006deba0 ["CALL", null, ["callee:00852654:8"]]
+ 006debac ["INT_ADD", "register:40f0:8", ["const:6debac:8", "const:4:8"]]
+ 006debac ["CALL", null, ["callee:00852654:8"]]
- 006deba0 bytes 57ce0594
+ 006debac bytes aace0594
- 006debac ["INT_ADD", "register:40f0:8", ["const:6debac:8", "const:4:8"]]
- 006debac ["CALL", null, ["callee:006b2b04:8"]]
+ 006debb8 ["INT_ADD", "register:40f0:8", ["const:6debb8:8", "const:4:8"]]
+ 006debb8 ["CALL", null, ["callee:006b2b04:8"]]
- 006debac bytes d24fff97
+ 006debb8 bytes d34fff97
- 006debb4 ["INT_ADD", "register:40f0:8", ["const:6debb4:8", "const:4:8"]]
- 006debb4 ["CALL", null, ["callee:00852654:8"]]
+ 006debc0 ["INT_ADD", "register:40f0:8", ["const:6debc0:8", "const:4:8"]]
+ 006debc0 ["CALL", null, ["callee:00852654:8"]]
- 006debb4 bytes 52ce0594
+ 006debc0 bytes a5ce0594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9de49818834579afda3dcc0f531e6eb7"></a>

### [`006dff44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006df/006dff44.md) → [`006dff50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006df/006dff50.md) FUN_006dff50

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) [`00717198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00717/00717198.md) [`008c6da4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008c6/008c6da4.md) [`0094826c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00948/0094826c.md) [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 6件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`007171a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00717/007171a4.md) [`008c710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c7/008c710c.md) [`009485d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00948/009485d4.md) [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006dffc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006df/006dff44.md#insn-006dffc4) · [`006dfff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006df/006dff44.md#insn-006dfff4) · [`006e0008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006df/006dff44.md#insn-006e0008)
- 新版 [`006dffd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006df/006dff50.md#insn-006dffd0) · [`006e0000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006df/006dff50.md#insn-006e0000) · [`006e0014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006df/006dff50.md#insn-006e0014)

~~~diff
- 006dffc4 ["INT_ADD", "register:40f0:8", ["const:6dffc4:8", "const:4:8"]]
- 006dffc4 ["CALL", null, ["callee:00c591c0:8"]]
+ 006dffd0 ["INT_ADD", "register:40f0:8", ["const:6dffd0:8", "const:4:8"]]
+ 006dffd0 ["CALL", null, ["callee:00c591c0:8"]]
- 006dffc4 bytes dbe31594
+ 006dffd0 bytes 7ce41594
- 006dfff4 ["INT_ADD", "register:40f0:8", ["const:6dfff4:8", "const:4:8"]]
- 006dfff4 ["CALL", null, ["callee:00c59330:8"]]
+ 006e0000 ["INT_ADD", "register:40f0:8", ["const:6e0000:8", "const:4:8"]]
+ 006e0000 ["CALL", null, ["callee:00c59330:8"]]
- 006dfff4 bytes 2be41594
+ 006e0000 bytes cce41594
- 006e0008 ["INT_ADD", "register:40f0:8", ["const:6e0008:8", "const:4:8"]]
- 006e0008 ["CALL", null, ["callee:00c591e0:8"]]
+ 006e0014 ["INT_ADD", "register:40f0:8", ["const:6e0014:8", "const:4:8"]]
+ 006e0014 ["CALL", null, ["callee:00c591e0:8"]]
- 006e0008 bytes d2e31594
+ 006e0014 bytes 73e41594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd47d7d575edde1f079a5030615bc007"></a>

### [`006e07bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e07bc.md) → [`006e07c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e07c8.md) FUN_006e07c8

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006e07fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e07bc.md#insn-006e07fc) · [`006e080c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e07bc.md#insn-006e080c) · [`006e081c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e07bc.md#insn-006e081c)
- 新版 [`006e0808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e07c8.md#insn-006e0808) · [`006e0818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e07c8.md#insn-006e0818) · [`006e0828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e07c8.md#insn-006e0828)

~~~diff
- 006e07fc ["INT_ADD", "register:40f0:8", ["const:6e07fc:8", "const:4:8"]]
- 006e07fc ["CALL", null, ["callee:00c591e0:8"]]
+ 006e0808 ["INT_ADD", "register:40f0:8", ["const:6e0808:8", "const:4:8"]]
+ 006e0808 ["CALL", null, ["callee:00c591e0:8"]]
- 006e07fc bytes d5e11594
+ 006e0808 bytes 76e21594
- 006e080c ["INT_ADD", "register:40f0:8", ["const:6e080c:8", "const:4:8"]]
- 006e080c ["CALL", null, ["callee:00c591e0:8"]]
+ 006e0818 ["INT_ADD", "register:40f0:8", ["const:6e0818:8", "const:4:8"]]
+ 006e0818 ["CALL", null, ["callee:00c591e0:8"]]
- 006e080c bytes d1e11594
+ 006e0818 bytes 72e21594
- 006e081c ["INT_ADD", "register:40f0:8", ["const:6e081c:8", "const:4:8"]]
- 006e081c ["CALL", null, ["callee:00c591e0:8"]]
+ 006e0828 ["INT_ADD", "register:40f0:8", ["const:6e0828:8", "const:4:8"]]
+ 006e0828 ["CALL", null, ["callee:00c591e0:8"]]
- 006e081c bytes cde11594
+ 006e0828 bytes 6ee21594
~~~


<a id="compare-787b32196206e28744de8e92421cea26"></a>

### [`006e0838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e0838.md) → [`006e0844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e0844.md) FUN_006e0844

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006e0878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e0838.md#insn-006e0878) · [`006e0888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e0838.md#insn-006e0888) · [`006e0898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e0838.md#insn-006e0898)
- 新版 [`006e0884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e0844.md#insn-006e0884) · [`006e0894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e0844.md#insn-006e0894) · [`006e08a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e0844.md#insn-006e08a4)

~~~diff
- 006e0878 ["INT_ADD", "register:40f0:8", ["const:6e0878:8", "const:4:8"]]
- 006e0878 ["CALL", null, ["callee:00c591e0:8"]]
+ 006e0884 ["INT_ADD", "register:40f0:8", ["const:6e0884:8", "const:4:8"]]
+ 006e0884 ["CALL", null, ["callee:00c591e0:8"]]
- 006e0878 bytes b6e11594
+ 006e0884 bytes 57e21594
- 006e0888 ["INT_ADD", "register:40f0:8", ["const:6e0888:8", "const:4:8"]]
- 006e0888 ["CALL", null, ["callee:00c591e0:8"]]
+ 006e0894 ["INT_ADD", "register:40f0:8", ["const:6e0894:8", "const:4:8"]]
+ 006e0894 ["CALL", null, ["callee:00c591e0:8"]]
- 006e0888 bytes b2e11594
+ 006e0894 bytes 53e21594
- 006e0898 ["INT_ADD", "register:40f0:8", ["const:6e0898:8", "const:4:8"]]
- 006e0898 ["CALL", null, ["callee:00c591e0:8"]]
+ 006e08a4 ["INT_ADD", "register:40f0:8", ["const:6e08a4:8", "const:4:8"]]
+ 006e08a4 ["CALL", null, ["callee:00c591e0:8"]]
- 006e0898 bytes aee11594
+ 006e08a4 bytes 4fe21594
~~~


<a id="compare-d8bdf97ac6ceaa8b9dd0769472281a5a"></a>

### [`006e08b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e08b4.md) → [`006e08c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e08c0.md) FUN_006e08c0

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006e08f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e08b4.md#insn-006e08f8)
- 新版 [`006e0904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e08c0.md#insn-006e0904)

~~~diff
- 006e08f8 ["INT_ADD", "register:40f0:8", ["const:6e08f8:8", "const:4:8"]]
- 006e08f8 ["CALL", null, ["callee:00442ca0:8"]]
+ 006e0904 ["INT_ADD", "register:40f0:8", ["const:6e0904:8", "const:4:8"]]
+ 006e0904 ["CALL", null, ["callee:00442ca0:8"]]
- 006e08f8 bytes e688f597
+ 006e0904 bytes e788f597
~~~


<a id="compare-df257101f3a556012f841b6dedee67cd"></a>

### [`006e0990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e0990.md) → [`006e099c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e099c.md) FUN_006e099c

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 3件 [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 2件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006e09c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e0990.md#insn-006e09c0) · [`006e09d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e0990.md#insn-006e09d8) · [`006e09f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e0/006e0990.md#insn-006e09f4)
- 新版 [`006e09cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e099c.md#insn-006e09cc) · [`006e09e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e099c.md#insn-006e09e4) · [`006e0a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e099c.md#insn-006e0a00)

~~~diff
- 006e09c0 ["INT_ADD", "register:40f0:8", ["const:6e09c0:8", "const:4:8"]]
- 006e09c0 ["CALL", null, ["callee:00c591c0:8"]]
+ 006e09cc ["INT_ADD", "register:40f0:8", ["const:6e09cc:8", "const:4:8"]]
+ 006e09cc ["CALL", null, ["callee:00c591c0:8"]]
- 006e09c0 bytes 5ce11594
+ 006e09cc bytes fde11594
- 006e09d8 ["INT_ADD", "register:40f0:8", ["const:6e09d8:8", "const:4:8"]]
- 006e09d8 ["CALL", null, ["callee:00c59330:8"]]
+ 006e09e4 ["INT_ADD", "register:40f0:8", ["const:6e09e4:8", "const:4:8"]]
+ 006e09e4 ["CALL", null, ["callee:00c59330:8"]]
- 006e09d8 bytes b2e11594
+ 006e09e4 bytes 53e21594
- 006e09f4 ["INT_ADD", "register:40f0:8", ["const:6e09f4:8", "const:4:8"]]
- 006e09f4 ["CALL", null, ["callee:00470bb0:8"]]
+ 006e0a00 ["INT_ADD", "register:40f0:8", ["const:6e0a00:8", "const:4:8"]]
+ 006e0a00 ["CALL", null, ["callee:00470bb0:8"]]
- 006e09f4 bytes 6b40f697
+ 006e0a00 bytes 6c40f697
~~~


<a id="compare-2b01479098c62af7ca15d4cfe1c15675"></a>

### [`006e2088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e2/006e2088.md) → [`006e2094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e2/006e2094.md) FUN_006e2094

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006e19e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e1/006e19e8.md) · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 1件 [`006e19f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e1/006e19f4.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006e20d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e2/006e2088.md#insn-006e20d4) · [`006e2100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e2/006e2088.md#insn-006e2100) · [`006e212c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e2/006e2088.md#insn-006e212c)
- 新版 [`006e20e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e2/006e2094.md#insn-006e20e0) · [`006e210c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e2/006e2094.md#insn-006e210c) · [`006e2138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e2/006e2094.md#insn-006e2138)

~~~diff
- 006e20d4 ["INT_ADD", "register:40f0:8", ["const:6e20d4:8", "const:4:8"]]
- 006e20d4 ["CALL", null, ["callee:0043be90:8"]]
+ 006e20e0 ["INT_ADD", "register:40f0:8", ["const:6e20e0:8", "const:4:8"]]
+ 006e20e0 ["CALL", null, ["callee:0043be90:8"]]
- 006e20d4 bytes 6b67f597
+ 006e20e0 bytes 6c67f597
- 006e2100 ["INT_ADD", "register:40f0:8", ["const:6e2100:8", "const:4:8"]]
- 006e2100 ["CALL", null, ["callee:0043be90:8"]]
+ 006e210c ["INT_ADD", "register:40f0:8", ["const:6e210c:8", "const:4:8"]]
+ 006e210c ["CALL", null, ["callee:0043be90:8"]]
- 006e2100 bytes 6067f597
+ 006e210c bytes 6167f597
- 006e212c ["INT_ADD", "register:40f0:8", ["const:6e212c:8", "const:4:8"]]
- 006e212c ["CALL", null, ["callee:0043be90:8"]]
+ 006e2138 ["INT_ADD", "register:40f0:8", ["const:6e2138:8", "const:4:8"]]
+ 006e2138 ["CALL", null, ["callee:0043be90:8"]]
- 006e212c bytes 5567f597
+ 006e2138 bytes 5667f597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2732a977e263f24426f6a77932506de"></a>

### [`006e7640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e7/006e7640.md) → [`006e764c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e7/006e764c.md) FUN_006e764c

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006e6178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e6/006e6178.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`006e6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e6/006e6184.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006e7664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e7/006e7640.md#insn-006e7664) · [`006e76ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e7/006e7640.md#insn-006e76ac) · [`006e76cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e7/006e7640.md#insn-006e76cc)
- 新版 [`006e7670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e7/006e764c.md#insn-006e7670) · [`006e76b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e7/006e764c.md#insn-006e76b8) · [`006e76d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e7/006e764c.md#insn-006e76d8)

~~~diff
- 006e7664 ["INT_ADD", "register:40f0:8", ["const:6e7664:8", "const:4:8"]]
- 006e7664 ["CALL", null, ["callee:00c59310:8"]]
+ 006e7670 ["INT_ADD", "register:40f0:8", ["const:6e7670:8", "const:4:8"]]
+ 006e7670 ["CALL", null, ["callee:00c59310:8"]]
- 006e7664 bytes 87c61594
+ 006e7670 bytes 28c71594
- 006e76ac ["INT_ADD", "register:40f0:8", ["const:6e76ac:8", "const:4:8"]]
- 006e76ac ["CALL", null, ["callee:00c591c0:8"]]
+ 006e76b8 ["INT_ADD", "register:40f0:8", ["const:6e76b8:8", "const:4:8"]]
+ 006e76b8 ["CALL", null, ["callee:00c591c0:8"]]
- 006e76ac bytes 21c61594
+ 006e76b8 bytes c2c61594
- 006e76cc ["INT_ADD", "register:40f0:8", ["const:6e76cc:8", "const:4:8"]]
- 006e76cc ["CALL", null, ["callee:00c59270:8"]]
+ 006e76d8 ["INT_ADD", "register:40f0:8", ["const:6e76d8:8", "const:4:8"]]
+ 006e76d8 ["CALL", null, ["callee:00c59270:8"]]
- 006e76cc bytes 45c61594
+ 006e76d8 bytes e6c61594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-843179a13cf63afc02a0ad00df03e5f2"></a>

### [`006e8f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e8/006e8f5c.md) → [`006e8f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e8/006e8f68.md) FUN_006e8f68

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 3件 [`006c45c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c45c8.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 3件 [`006c45d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c45d4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006e8f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e8/006e8f5c.md#insn-006e8f70) · [`006e8f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e8/006e8f5c.md#insn-006e8f78) · [`006e8f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e8/006e8f5c.md#insn-006e8f80)
- 新版 [`006e8f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e8/006e8f68.md#insn-006e8f7c) · [`006e8f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e8/006e8f68.md#insn-006e8f84) · [`006e8f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e8/006e8f68.md#insn-006e8f8c)

~~~diff
- 006e8f70 ["INT_ADD", "register:40f0:8", ["const:6e8f70:8", "const:4:8"]]
- 006e8f70 ["CALL", null, ["callee:006c45d4:8"]]
+ 006e8f7c ["INT_ADD", "register:40f0:8", ["const:6e8f7c:8", "const:4:8"]]
+ 006e8f7c ["CALL", null, ["callee:006c45d4:8"]]
- 006e8f70 bytes 966dff97
+ 006e8f7c bytes 966dff97
- 006e8f78 ["INT_ADD", "register:40f0:8", ["const:6e8f78:8", "const:4:8"]]
- 006e8f78 ["CALL", null, ["callee:006c45d4:8"]]
+ 006e8f84 ["INT_ADD", "register:40f0:8", ["const:6e8f84:8", "const:4:8"]]
+ 006e8f84 ["CALL", null, ["callee:006c45d4:8"]]
- 006e8f78 bytes 946dff97
+ 006e8f84 bytes 946dff97
- 006e8f80 ["INT_ADD", "register:40f0:8", ["const:6e8f80:8", "const:4:8"]]
- 006e8f80 ["CALL", null, ["callee:006c45d4:8"]]
+ 006e8f8c ["INT_ADD", "register:40f0:8", ["const:6e8f8c:8", "const:4:8"]]
+ 006e8f8c ["CALL", null, ["callee:006c45d4:8"]]
- 006e8f80 bytes 926dff97
+ 006e8f8c bytes 926dff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abae44e68a433fb08cf00a436fa52b96"></a>

### [`006ecad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ec/006ecad4.md) → [`006ecae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ec/006ecae0.md) FUN_006ecae0

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006b3fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b3/006b3fac.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`006b3fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3fbc.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006ecafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ec/006ecad4.md#insn-006ecafc) · [`006ecb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ec/006ecad4.md#insn-006ecb10) · [`006ecb18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ec/006ecad4.md#insn-006ecb18)
- 新版 [`006ecb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ec/006ecae0.md#insn-006ecb08) · [`006ecb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ec/006ecae0.md#insn-006ecb1c) · [`006ecb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ec/006ecae0.md#insn-006ecb24)

~~~diff
- 006ecafc ["INT_ADD", "register:40f0:8", ["const:6ecafc:8", "const:4:8"]]
- 006ecafc ["CALL", null, ["callee:00c55020:8"]]
+ 006ecb08 ["INT_ADD", "register:40f0:8", ["const:6ecb08:8", "const:4:8"]]
+ 006ecb08 ["CALL", null, ["callee:00c55020:8"]]
- 006ecafc bytes a5a01594
+ 006ecb08 bytes 46a11594
- 006ecb10 ["COPY", "register:0:8", ["register:4040:8"]]
- 006ecb10 ["INT_ADD", "register:40f0:8", ["const:6ecb10:8", "const:4:8"]]
- 006ecb10 ["CALLIND", null, ["register:0:8"]]
+ 006ecb1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 006ecb1c ["INT_ADD", "register:40f0:8", ["const:6ecb1c:8", "const:4:8"]]
+ 006ecb1c ["CALLIND", null, ["register:0:8"]]
- 006ecb10 bytes 00013fd6
+ 006ecb1c bytes 00013fd6
- 006ecb18 ["INT_ADD", "register:40f0:8", ["const:6ecb18:8", "const:4:8"]]
- 006ecb18 ["CALL", null, ["callee:00c591b0:8"]]
+ 006ecb24 ["INT_ADD", "register:40f0:8", ["const:6ecb24:8", "const:4:8"]]
+ 006ecb24 ["CALL", null, ["callee:00c591b0:8"]]
- 006ecb18 bytes 02b11594
+ 006ecb24 bytes a3b11594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-beddc8e6b94ad3cd3820fbd15ea02af6"></a>

### [`006f0814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f0/006f0814.md) → [`006f0820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f0/006f0820.md) FUN_006f0820

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`006efb4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ef/006efb4c.md) [`006fde34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006fd/006fde34.md) [`0093c770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c770.md) [`00ab5d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ab5/00ab5d64.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 4件 [`006efb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ef/006efb58.md) [`006fde40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fde40.md) [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) [`00ab5fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab5/00ab5fe8.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006f0838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f0/006f0814.md#insn-006f0838) · [`006f0880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f0/006f0814.md#insn-006f0880) · [`006f08a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f0/006f0814.md#insn-006f08a0)
- 新版 [`006f0844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f0/006f0820.md#insn-006f0844) · [`006f088c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f0/006f0820.md#insn-006f088c) · [`006f08ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f0/006f0820.md#insn-006f08ac)

~~~diff
- 006f0838 ["INT_ADD", "register:40f0:8", ["const:6f0838:8", "const:4:8"]]
- 006f0838 ["CALL", null, ["callee:00c59310:8"]]
+ 006f0844 ["INT_ADD", "register:40f0:8", ["const:6f0844:8", "const:4:8"]]
+ 006f0844 ["CALL", null, ["callee:00c59310:8"]]
- 006f0838 bytes 12a21594
+ 006f0844 bytes b3a21594
- 006f0880 ["INT_ADD", "register:40f0:8", ["const:6f0880:8", "const:4:8"]]
- 006f0880 ["CALL", null, ["callee:00c591c0:8"]]
+ 006f088c ["INT_ADD", "register:40f0:8", ["const:6f088c:8", "const:4:8"]]
+ 006f088c ["CALL", null, ["callee:00c591c0:8"]]
- 006f0880 bytes aca11594
+ 006f088c bytes 4da21594
- 006f08a0 ["INT_ADD", "register:40f0:8", ["const:6f08a0:8", "const:4:8"]]
- 006f08a0 ["CALL", null, ["callee:00c59270:8"]]
+ 006f08ac ["INT_ADD", "register:40f0:8", ["const:6f08ac:8", "const:4:8"]]
+ 006f08ac ["CALL", null, ["callee:00c59270:8"]]
- 006f08a0 bytes d0a11594
+ 006f08ac bytes 71a21594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94c44da90b9939a352bd379c5ed94fe3"></a>

### [`006f19c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f1/006f19c8.md) → [`006f19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f1/006f19d4.md) FUN_006f19d4

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) [`0075ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075ef88.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 9件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006f1a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f1/006f19c8.md#insn-006f1a30) · [`006f1a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f1/006f19c8.md#insn-006f1a68)
- 新版 [`006f1a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f1/006f19d4.md#insn-006f1a3c) · [`006f1a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f1/006f19d4.md#insn-006f1a74)

~~~diff
- 006f1a30 ["INT_ADD", "register:40f0:8", ["const:6f1a30:8", "const:4:8"]]
- 006f1a30 ["CALL", null, ["callee:00c591c0:8"]]
+ 006f1a3c ["INT_ADD", "register:40f0:8", ["const:6f1a3c:8", "const:4:8"]]
+ 006f1a3c ["CALL", null, ["callee:00c591c0:8"]]
- 006f1a30 bytes 409d1594
+ 006f1a3c bytes e19d1594
- 006f1a68 ["INT_ADD", "register:40f0:8", ["const:6f1a68:8", "const:4:8"]]
- 006f1a68 ["CALL", null, ["callee:0043bf14:8"]]
+ 006f1a74 ["INT_ADD", "register:40f0:8", ["const:6f1a74:8", "const:4:8"]]
+ 006f1a74 ["CALL", null, ["callee:0043bf14:8"]]
- 006f1a68 bytes 2729f597
+ 006f1a74 bytes 2829f597
~~~


<a id="compare-ed4049590b8a91d1f8b9895ca88e6f3a"></a>

### [`006f8a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f8/006f8a5c.md) → [`006f8a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f8/006f8a68.md) FUN_006f8a68

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f2/006f28dc.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md)
- 新版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006f8a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f8/006f8a5c.md#insn-006f8a98) · [`006f8aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006f8/006f8a5c.md#insn-006f8aac)
- 新版 [`006f8aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f8/006f8a68.md#insn-006f8aa4) · [`006f8ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f8/006f8a68.md#insn-006f8ab8)

~~~diff
- 006f8a98 ["INT_ADD", "register:40f0:8", ["const:6f8a98:8", "const:4:8"]]
- 006f8a98 ["CALL", null, ["callee:005410ec:8"]]
+ 006f8aa4 ["INT_ADD", "register:40f0:8", ["const:6f8aa4:8", "const:4:8"]]
+ 006f8aa4 ["CALL", null, ["callee:005410ec:8"]]
- 006f8a98 bytes 9121f997
+ 006f8aa4 bytes 9221f997
- 006f8aac ["INT_ADD", "register:40f0:8", ["const:6f8aac:8", "const:4:8"]]
- 006f8aac ["CALL", null, ["callee:0043be90:8"]]
+ 006f8ab8 ["INT_ADD", "register:40f0:8", ["const:6f8ab8:8", "const:4:8"]]
+ 006f8ab8 ["CALL", null, ["callee:0043be90:8"]]
- 006f8aac bytes f50cf597
+ 006f8ab8 bytes f60cf597
~~~


