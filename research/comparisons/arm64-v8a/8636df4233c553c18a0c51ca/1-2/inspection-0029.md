# v16.0.3 → v16.0.4 · 要調査の変更候補 (29)

[一覧の目次](README.md)

<a id="compare-f145ef1841abcbdd30e6bc8c4be21d4f"></a>

### [`009ae750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae750.md) → [`009aeab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aeab8.md) FUN_009aeab8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00764918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00764/00764918.md) · 呼出先 3件 [`009b5154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5154.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00764924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764924.md) · 呼出先 3件 [`009b54bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54bc.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ae784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae750.md#insn-009ae784) · [`009ae7ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae750.md#insn-009ae7ec) · [`009ae800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae750.md#insn-009ae800)
- 新版 [`009aeaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aeab8.md#insn-009aeaec) · [`009aeb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aeab8.md#insn-009aeb54) · [`009aeb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aeab8.md#insn-009aeb68)

~~~diff
- 009ae784 ["INT_ADD", "register:40f0:8", ["const:9ae784:8", "const:4:8"]]
- 009ae784 ["CALL", null, ["callee:009b54bc:8"]]
+ 009aeaec ["INT_ADD", "register:40f0:8", ["const:9aeaec:8", "const:4:8"]]
+ 009aeaec ["CALL", null, ["callee:009b54bc:8"]]
- 009ae784 bytes 741a0094
+ 009aeaec bytes 741a0094
- 009ae7ec ["INT_ADD", "register:40f0:8", ["const:9ae7ec:8", "const:4:8"]]
- 009ae7ec ["CALL", null, ["callee:00c55020:8"]]
+ 009aeb54 ["INT_ADD", "register:40f0:8", ["const:9aeb54:8", "const:4:8"]]
+ 009aeb54 ["CALL", null, ["callee:00c55020:8"]]
- 009ae7ec bytes 69990a94
+ 009aeb54 bytes 33990a94
- 009ae800 ["COPY", "register:0:8", ["register:4040:8"]]
- 009ae800 ["INT_ADD", "register:40f0:8", ["const:9ae800:8", "const:4:8"]]
- 009ae800 ["CALLIND", null, ["register:0:8"]]
+ 009aeb68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009aeb68 ["INT_ADD", "register:40f0:8", ["const:9aeb68:8", "const:4:8"]]
+ 009aeb68 ["CALLIND", null, ["register:0:8"]]
- 009ae800 bytes 00013fd6
+ 009aeb68 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d74f2cff91558e9e284e56c4591d0d3"></a>

### [`009ae87c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae87c.md) → [`009aebe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aebe4.md) FUN_009aebe4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0043c5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c5b8.md) · 呼出先 7件 [`009b56a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b56a0.md) [`009b6ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6ca4.md) [`009b6d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6d54.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) · 呼出先 7件 [`009b5a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5a08.md) [`009b700c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b700c.md) [`009b70bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b70bc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ae8c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae87c.md#insn-009ae8c8) · [`009ae8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae87c.md#insn-009ae8d0) · [`009ae8e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae87c.md#insn-009ae8e4)
- 新版 [`009aec30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aebe4.md#insn-009aec30) · [`009aec38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aebe4.md#insn-009aec38) · [`009aec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aebe4.md#insn-009aec4c)

~~~diff
- 009ae8c8 ["INT_ADD", "register:40f0:8", ["const:9ae8c8:8", "const:4:8"]]
- 009ae8c8 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009aec30 ["INT_ADD", "register:40f0:8", ["const:9aec30:8", "const:4:8"]]
+ 009aec30 ["CALL", null, ["callee:00c54ff0:8"]]
- 009ae8c8 bytes 26990a94
+ 009aec30 bytes f0980a94
- 009ae8d0 ["INT_ADD", "register:40f0:8", ["const:9ae8d0:8", "const:4:8"]]
- 009ae8d0 ["CALL", null, ["callee:009b700c:8"]]
+ 009aec38 ["INT_ADD", "register:40f0:8", ["const:9aec38:8", "const:4:8"]]
+ 009aec38 ["CALL", null, ["callee:009b700c:8"]]
- 009ae8d0 bytes f5200094
+ 009aec38 bytes f5200094
- 009ae8e4 ["INT_ADD", "register:40f0:8", ["const:9ae8e4:8", "const:4:8"]]
- 009ae8e4 ["CALL", null, ["callee:009b5a08:8"]]
+ 009aec4c ["INT_ADD", "register:40f0:8", ["const:9aec4c:8", "const:4:8"]]
+ 009aec4c ["CALL", null, ["callee:009b5a08:8"]]
- 009ae8e4 bytes 6f1b0094
+ 009aec4c bytes 6f1b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f44a40989d9c8e3ee1fc50a3678c17b9"></a>

### [`009ae980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae980.md) → [`009aece8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aece8.md) FUN_009aece8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 11件 [`00764918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00764/00764918.md) [`00792dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00792/00792dfc.md) [`0085e4f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085e/0085e4f8.md) [`009b0ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0ea8.md) [`009b9b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9b50.md) · 呼出先 9件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009b2e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2e90.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 11件 [`00764924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764924.md) [`00792e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/00792e08.md) [`0085e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085e/0085e860.md) [`009b1210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1210.md) [`009b9eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9eb8.md) · 呼出先 9件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009b31f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b31f8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009aea1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae980.md#insn-009aea1c) · [`009aea80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae980.md#insn-009aea80) · [`009aeaa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae980.md#insn-009aeaa8)
- 新版 [`009aed84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aece8.md#insn-009aed84) · [`009aede8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aece8.md#insn-009aede8) · [`009aee10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aece8.md#insn-009aee10)

~~~diff
- 009aea1c ["INT_ADD", "register:40f0:8", ["const:9aea1c:8", "const:4:8"]]
- 009aea1c ["CALL", null, ["callee:00c54ff0:8"]]
+ 009aed84 ["INT_ADD", "register:40f0:8", ["const:9aed84:8", "const:4:8"]]
+ 009aed84 ["CALL", null, ["callee:00c54ff0:8"]]
- 009aea1c bytes d1980a94
+ 009aed84 bytes 9b980a94
- 009aea80 ["INT_ADD", "register:40f0:8", ["const:9aea80:8", "const:4:8"]]
- 009aea80 ["CALL", null, ["callee:00c591c0:8"]]
+ 009aede8 ["INT_ADD", "register:40f0:8", ["const:9aede8:8", "const:4:8"]]
+ 009aede8 ["CALL", null, ["callee:00c591c0:8"]]
- 009aea80 bytes 2ca90a94
+ 009aede8 bytes f6a80a94
- 009aeaa8 ["INT_ADD", "register:40f0:8", ["const:9aeaa8:8", "const:4:8"]]
- 009aeaa8 ["CALL", null, ["callee:00c59330:8"]]
+ 009aee10 ["INT_ADD", "register:40f0:8", ["const:9aee10:8", "const:4:8"]]
+ 009aee10 ["CALL", null, ["callee:00c59330:8"]]
- 009aeaa8 bytes 7ea90a94
+ 009aee10 bytes 48a90a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-323713ae03344f2604c0b1d6cbc478b9"></a>

### [`009aeb78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aeb78.md) → [`009aeee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aeee0.md) FUN_009aeee0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0072b5a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0072b/0072b5a8.md) [`00793d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00793/00793d3c.md) · 呼出先 5件 [`009b6c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c94.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`0072b5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b5b4.md) [`00793d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00793/00793d48.md) · 呼出先 5件 [`009b6ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ffc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009aebc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aeb78.md#insn-009aebc8) · [`009aebd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aeb78.md#insn-009aebd0) · [`009aebf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aeb78.md#insn-009aebf0)
- 新版 [`009aef30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aeee0.md#insn-009aef30) · [`009aef38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aeee0.md#insn-009aef38) · [`009aef58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aeee0.md#insn-009aef58)

~~~diff
- 009aebc8 ["INT_ADD", "register:40f0:8", ["const:9aebc8:8", "const:4:8"]]
- 009aebc8 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009aef30 ["INT_ADD", "register:40f0:8", ["const:9aef30:8", "const:4:8"]]
+ 009aef30 ["CALL", null, ["callee:00c54ff0:8"]]
- 009aebc8 bytes 66980a94
+ 009aef30 bytes 30980a94
- 009aebd0 ["INT_ADD", "register:40f0:8", ["const:9aebd0:8", "const:4:8"]]
- 009aebd0 ["CALL", null, ["callee:009b6ffc:8"]]
+ 009aef38 ["INT_ADD", "register:40f0:8", ["const:9aef38:8", "const:4:8"]]
+ 009aef38 ["CALL", null, ["callee:009b6ffc:8"]]
- 009aebd0 bytes 31200094
+ 009aef38 bytes 31200094
- 009aebf0 ["INT_ADD", "register:40f0:8", ["const:9aebf0:8", "const:4:8"]]
- 009aebf0 ["CALL", null, ["callee:00c55020:8"]]
+ 009aef58 ["INT_ADD", "register:40f0:8", ["const:9aef58:8", "const:4:8"]]
+ 009aef58 ["CALL", null, ["callee:00c55020:8"]]
- 009aebf0 bytes 68980a94
+ 009aef58 bytes 32980a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6d4df103e0d8796d1edf845a21c2984"></a>

### [`009aec84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aec84.md) → [`009aefec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aefec.md) FUN_009aefec

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0061343c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00613/0061343c.md) [`00614054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/00614054.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) · 呼出先 6件 [`009abd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abd20.md) [`009b6c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c94.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 3件 [`0061344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md) [`00614064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/00614064.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 6件 [`009ac088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac088.md) [`009b6ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ffc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009aecd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aec84.md#insn-009aecd4) · [`009aecdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aec84.md#insn-009aecdc) · [`009aecfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aec84.md#insn-009aecfc)
- 新版 [`009af03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aefec.md#insn-009af03c) · [`009af044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aefec.md#insn-009af044) · [`009af064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aefec.md#insn-009af064)

~~~diff
- 009aecd4 ["INT_ADD", "register:40f0:8", ["const:9aecd4:8", "const:4:8"]]
- 009aecd4 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009af03c ["INT_ADD", "register:40f0:8", ["const:9af03c:8", "const:4:8"]]
+ 009af03c ["CALL", null, ["callee:00c54ff0:8"]]
- 009aecd4 bytes 23980a94
+ 009af03c bytes ed970a94
- 009aecdc ["INT_ADD", "register:40f0:8", ["const:9aecdc:8", "const:4:8"]]
- 009aecdc ["CALL", null, ["callee:009b6ffc:8"]]
+ 009af044 ["INT_ADD", "register:40f0:8", ["const:9af044:8", "const:4:8"]]
+ 009af044 ["CALL", null, ["callee:009b6ffc:8"]]
- 009aecdc bytes ee1f0094
+ 009af044 bytes ee1f0094
- 009aecfc ["INT_ADD", "register:40f0:8", ["const:9aecfc:8", "const:4:8"]]
- 009aecfc ["CALL", null, ["callee:00c55020:8"]]
+ 009af064 ["INT_ADD", "register:40f0:8", ["const:9af064:8", "const:4:8"]]
+ 009af064 ["CALL", null, ["callee:00c55020:8"]]
- 009aecfc bytes 25980a94
+ 009af064 bytes ef970a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91d2661d2f7dab632a5365b284b1344d"></a>

### [`009aedbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aedbc.md) → [`009af124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af124.md) FUN_009af124

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0061343c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00613/0061343c.md) · 呼出先 6件 [`009b6c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c94.md) [`009b6cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6cd4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0061344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md) · 呼出先 6件 [`009b6ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ffc.md) [`009b703c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b703c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009aee0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aedbc.md#insn-009aee0c) · [`009aee14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aedbc.md#insn-009aee14) · [`009aee28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aedbc.md#insn-009aee28)
- 新版 [`009af174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af124.md#insn-009af174) · [`009af17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af124.md#insn-009af17c) · [`009af190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af124.md#insn-009af190)

~~~diff
- 009aee0c ["INT_ADD", "register:40f0:8", ["const:9aee0c:8", "const:4:8"]]
- 009aee0c ["CALL", null, ["callee:00c54ff0:8"]]
+ 009af174 ["INT_ADD", "register:40f0:8", ["const:9af174:8", "const:4:8"]]
+ 009af174 ["CALL", null, ["callee:00c54ff0:8"]]
- 009aee0c bytes d5970a94
+ 009af174 bytes 9f970a94
- 009aee14 ["INT_ADD", "register:40f0:8", ["const:9aee14:8", "const:4:8"]]
- 009aee14 ["CALL", null, ["callee:009b6ffc:8"]]
+ 009af17c ["INT_ADD", "register:40f0:8", ["const:9af17c:8", "const:4:8"]]
+ 009af17c ["CALL", null, ["callee:009b6ffc:8"]]
- 009aee14 bytes a01f0094
+ 009af17c bytes a01f0094
- 009aee28 ["INT_ADD", "register:40f0:8", ["const:9aee28:8", "const:4:8"]]
- 009aee28 ["CALL", null, ["callee:00c55020:8"]]
+ 009af190 ["INT_ADD", "register:40f0:8", ["const:9af190:8", "const:4:8"]]
+ 009af190 ["CALL", null, ["callee:00c55020:8"]]
- 009aee28 bytes da970a94
+ 009af190 bytes a4970a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e581c62cf14e32255e67f722e6cc8b0"></a>

### [`009aeee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aeee8.md) → [`009af250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af250.md) FUN_009af250

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00605644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md) [`00614054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/00614054.md) [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) · 呼出先 6件 [`009b6c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c94.md) [`009b6cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6cb4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 4件 [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`00614064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/00614064.md) [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 6件 [`009b6ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ffc.md) [`009b701c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b701c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009aef34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aeee8.md#insn-009aef34) · [`009aef3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aeee8.md#insn-009aef3c) · [`009aef50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aeee8.md#insn-009aef50)
- 新版 [`009af29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af250.md#insn-009af29c) · [`009af2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af250.md#insn-009af2a4) · [`009af2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af250.md#insn-009af2b8)

~~~diff
- 009aef34 ["INT_ADD", "register:40f0:8", ["const:9aef34:8", "const:4:8"]]
- 009aef34 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009af29c ["INT_ADD", "register:40f0:8", ["const:9af29c:8", "const:4:8"]]
+ 009af29c ["CALL", null, ["callee:00c54ff0:8"]]
- 009aef34 bytes 8b970a94
+ 009af29c bytes 55970a94
- 009aef3c ["INT_ADD", "register:40f0:8", ["const:9aef3c:8", "const:4:8"]]
- 009aef3c ["CALL", null, ["callee:009b6ffc:8"]]
+ 009af2a4 ["INT_ADD", "register:40f0:8", ["const:9af2a4:8", "const:4:8"]]
+ 009af2a4 ["CALL", null, ["callee:009b6ffc:8"]]
- 009aef3c bytes 561f0094
+ 009af2a4 bytes 561f0094
- 009aef50 ["INT_ADD", "register:40f0:8", ["const:9aef50:8", "const:4:8"]]
- 009aef50 ["CALL", null, ["callee:00c55020:8"]]
+ 009af2b8 ["INT_ADD", "register:40f0:8", ["const:9af2b8:8", "const:4:8"]]
+ 009af2b8 ["CALL", null, ["callee:00c55020:8"]]
- 009aef50 bytes 90970a94
+ 009af2b8 bytes 5a970a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f78ac5fdfe08f2bd435c66a3880e65a"></a>

### [`009af00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af00c.md) → [`009af374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af374.md) FUN_009af374

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0061343c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00613/0061343c.md) · 呼出先 6件 [`009b6c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c94.md) [`009b6ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6ca4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0061344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md) · 呼出先 6件 [`009b6ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ffc.md) [`009b700c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b700c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009af058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af00c.md#insn-009af058) · [`009af060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af00c.md#insn-009af060) · [`009af074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af00c.md#insn-009af074)
- 新版 [`009af3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af374.md#insn-009af3c0) · [`009af3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af374.md#insn-009af3c8) · [`009af3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af374.md#insn-009af3dc)

~~~diff
- 009af058 ["INT_ADD", "register:40f0:8", ["const:9af058:8", "const:4:8"]]
- 009af058 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009af3c0 ["INT_ADD", "register:40f0:8", ["const:9af3c0:8", "const:4:8"]]
+ 009af3c0 ["CALL", null, ["callee:00c54ff0:8"]]
- 009af058 bytes 42970a94
+ 009af3c0 bytes 0c970a94
- 009af060 ["INT_ADD", "register:40f0:8", ["const:9af060:8", "const:4:8"]]
- 009af060 ["CALL", null, ["callee:009b6ffc:8"]]
+ 009af3c8 ["INT_ADD", "register:40f0:8", ["const:9af3c8:8", "const:4:8"]]
+ 009af3c8 ["CALL", null, ["callee:009b6ffc:8"]]
- 009af060 bytes 0d1f0094
+ 009af3c8 bytes 0d1f0094
- 009af074 ["INT_ADD", "register:40f0:8", ["const:9af074:8", "const:4:8"]]
- 009af074 ["CALL", null, ["callee:00c55020:8"]]
+ 009af3dc ["INT_ADD", "register:40f0:8", ["const:9af3dc:8", "const:4:8"]]
+ 009af3dc ["CALL", null, ["callee:00c55020:8"]]
- 009af074 bytes 47970a94
+ 009af3dc bytes 11970a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4400b1dfc686df7c75e8abf38b74c8c3"></a>

### [`009af130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af130.md) → [`009af498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af498.md) FUN_009af498

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0061343c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00613/0061343c.md) · 呼出先 6件 [`009b4b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b68.md) [`009b6c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c94.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0061344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md) · 呼出先 6件 [`009b4ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4ed0.md) [`009b6ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ffc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009af188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af130.md#insn-009af188) · [`009af190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af130.md#insn-009af190) · [`009af1a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af130.md#insn-009af1a4)
- 新版 [`009af4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af498.md#insn-009af4f0) · [`009af4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af498.md#insn-009af4f8) · [`009af50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af498.md#insn-009af50c)

~~~diff
- 009af188 ["INT_ADD", "register:40f0:8", ["const:9af188:8", "const:4:8"]]
- 009af188 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009af4f0 ["INT_ADD", "register:40f0:8", ["const:9af4f0:8", "const:4:8"]]
+ 009af4f0 ["CALL", null, ["callee:00c54ff0:8"]]
- 009af188 bytes f6960a94
+ 009af4f0 bytes c0960a94
- 009af190 ["INT_ADD", "register:40f0:8", ["const:9af190:8", "const:4:8"]]
- 009af190 ["CALL", null, ["callee:009b6ffc:8"]]
+ 009af4f8 ["INT_ADD", "register:40f0:8", ["const:9af4f8:8", "const:4:8"]]
+ 009af4f8 ["CALL", null, ["callee:009b6ffc:8"]]
- 009af190 bytes c11e0094
+ 009af4f8 bytes c11e0094
- 009af1a4 ["INT_ADD", "register:40f0:8", ["const:9af1a4:8", "const:4:8"]]
- 009af1a4 ["CALL", null, ["callee:00c55020:8"]]
+ 009af50c ["INT_ADD", "register:40f0:8", ["const:9af50c:8", "const:4:8"]]
+ 009af50c ["CALL", null, ["callee:00c55020:8"]]
- 009af1a4 bytes fb960a94
+ 009af50c bytes c5960a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e88e9ac24fef64852877f6aba86f8456"></a>

### [`009af904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af904.md) → [`009afc6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009afc6c.md) FUN_009afc6c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009af924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af904.md#insn-009af924) · [`009af938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af904.md#insn-009af938) · [`009af940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af904.md#insn-009af940)
- 新版 [`009afc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009afc6c.md#insn-009afc8c) · [`009afca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009afc6c.md#insn-009afca0) · [`009afca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009afc6c.md#insn-009afca8)

~~~diff
- 009af924 ["INT_ADD", "register:40f0:8", ["const:9af924:8", "const:4:8"]]
- 009af924 ["CALL", null, ["callee:00c55020:8"]]
+ 009afc8c ["INT_ADD", "register:40f0:8", ["const:9afc8c:8", "const:4:8"]]
+ 009afc8c ["CALL", null, ["callee:00c55020:8"]]
- 009af924 bytes 1b950a94
+ 009afc8c bytes e5940a94
- 009af938 ["COPY", "register:0:8", ["register:4040:8"]]
- 009af938 ["INT_ADD", "register:40f0:8", ["const:9af938:8", "const:4:8"]]
- 009af938 ["CALLIND", null, ["register:0:8"]]
+ 009afca0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009afca0 ["INT_ADD", "register:40f0:8", ["const:9afca0:8", "const:4:8"]]
+ 009afca0 ["CALLIND", null, ["register:0:8"]]
- 009af938 bytes 00013fd6
+ 009afca0 bytes 00013fd6
- 009af940 ["INT_ADD", "register:40f0:8", ["const:9af940:8", "const:4:8"]]
- 009af940 ["CALL", null, ["callee:00c591b0:8"]]
+ 009afca8 ["INT_ADD", "register:40f0:8", ["const:9afca8:8", "const:4:8"]]
+ 009afca8 ["CALL", null, ["callee:00c591b0:8"]]
- 009af940 bytes 78a50a94
+ 009afca8 bytes 42a50a94
~~~


<a id="compare-e65f4d5a940a834a0e207096a1308912"></a>

### [`009afb2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009afb2c.md) → [`009afe94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009afe94.md) FUN_009afe94

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`0075951c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00759/0075951c.md) [`0075ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075ef88.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`00773cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773cc8.md) · 呼出先 5件 [`009b6ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6ca4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 4件 [`00759528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00759/00759528.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) · 呼出先 5件 [`009b700c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b700c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009afb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009afb2c.md#insn-009afb70) · [`009afb78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009afb2c.md#insn-009afb78) · [`009afb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009afb2c.md#insn-009afb94)
- 新版 [`009afed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009afe94.md#insn-009afed8) · [`009afee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009afe94.md#insn-009afee0) · [`009afefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009afe94.md#insn-009afefc)

~~~diff
- 009afb70 ["INT_ADD", "register:40f0:8", ["const:9afb70:8", "const:4:8"]]
- 009afb70 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009afed8 ["INT_ADD", "register:40f0:8", ["const:9afed8:8", "const:4:8"]]
+ 009afed8 ["CALL", null, ["callee:00c54ff0:8"]]
- 009afb70 bytes 7c940a94
+ 009afed8 bytes 46940a94
- 009afb78 ["INT_ADD", "register:40f0:8", ["const:9afb78:8", "const:4:8"]]
- 009afb78 ["CALL", null, ["callee:009b700c:8"]]
+ 009afee0 ["INT_ADD", "register:40f0:8", ["const:9afee0:8", "const:4:8"]]
+ 009afee0 ["CALL", null, ["callee:009b700c:8"]]
- 009afb78 bytes 4b1c0094
+ 009afee0 bytes 4b1c0094
- 009afb94 ["INT_ADD", "register:40f0:8", ["const:9afb94:8", "const:4:8"]]
- 009afb94 ["CALL", null, ["callee:00c55020:8"]]
+ 009afefc ["INT_ADD", "register:40f0:8", ["const:9afefc:8", "const:4:8"]]
+ 009afefc ["CALL", null, ["callee:00c55020:8"]]
- 009afb94 bytes 7f940a94
+ 009afefc bytes 49940a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11dc058d47585ea6ef5c5350bdda344b"></a>

### [`009afc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009afc20.md) → [`009aff88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009aff88.md) FUN_009aff88

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 5件 [`009b6d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6d30.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 5件 [`009b7098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7098.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009afc88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009afc20.md#insn-009afc88) · [`009afc94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009afc20.md#insn-009afc94) · [`009afca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009afc20.md#insn-009afca8)
- 新版 [`009afff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009aff88.md#insn-009afff0) · [`009afffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009aff88.md#insn-009afffc) · [`009b0010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009aff88.md#insn-009b0010)

~~~diff
- 009afc88 ["INT_ADD", "register:40f0:8", ["const:9afc88:8", "const:4:8"]]
- 009afc88 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009afff0 ["INT_ADD", "register:40f0:8", ["const:9afff0:8", "const:4:8"]]
+ 009afff0 ["CALL", null, ["callee:00c54ff0:8"]]
- 009afc88 bytes 36940a94
+ 009afff0 bytes 00940a94
- 009afc94 ["INT_ADD", "register:40f0:8", ["const:9afc94:8", "const:4:8"]]
- 009afc94 ["CALL", null, ["callee:009b7098:8"]]
+ 009afffc ["INT_ADD", "register:40f0:8", ["const:9afffc:8", "const:4:8"]]
+ 009afffc ["CALL", null, ["callee:009b7098:8"]]
- 009afc94 bytes 271c0094
+ 009afffc bytes 271c0094
- 009afca8 ["INT_ADD", "register:40f0:8", ["const:9afca8:8", "const:4:8"]]
- 009afca8 ["CALL", null, ["callee:00c55020:8"]]
+ 009b0010 ["INT_ADD", "register:40f0:8", ["const:9b0010:8", "const:4:8"]]
+ 009b0010 ["CALL", null, ["callee:00c55020:8"]]
- 009afca8 bytes 3a940a94
+ 009b0010 bytes 04940a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed328de96a0d6851eee692f452f70dbe"></a>

### [`009affcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009affcc.md) → [`009b0334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0334.md) FUN_009b0334

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 6件 [`009b6ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6ca4.md) [`009b6ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6ce8.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 6件 [`009b700c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b700c.md) [`009b7050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7050.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b0038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009affcc.md#insn-009b0038) · [`009b0048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009affcc.md#insn-009b0048) · [`009b0058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009affcc.md#insn-009b0058)
- 新版 [`009b03a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0334.md#insn-009b03a0) · [`009b03b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0334.md#insn-009b03b0) · [`009b03c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0334.md#insn-009b03c0)

~~~diff
- 009b0038 ["INT_ADD", "register:40f0:8", ["const:9b0038:8", "const:4:8"]]
- 009b0038 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009b03a0 ["INT_ADD", "register:40f0:8", ["const:9b03a0:8", "const:4:8"]]
+ 009b03a0 ["CALL", null, ["callee:00c54ff0:8"]]
- 009b0038 bytes 4a930a94
+ 009b03a0 bytes 14930a94
- 009b0048 ["INT_ADD", "register:40f0:8", ["const:9b0048:8", "const:4:8"]]
- 009b0048 ["CALL", null, ["callee:009b700c:8"]]
+ 009b03b0 ["INT_ADD", "register:40f0:8", ["const:9b03b0:8", "const:4:8"]]
+ 009b03b0 ["CALL", null, ["callee:009b700c:8"]]
- 009b0048 bytes 171b0094
+ 009b03b0 bytes 171b0094
- 009b0058 ["INT_ADD", "register:40f0:8", ["const:9b0058:8", "const:4:8"]]
- 009b0058 ["CALL", null, ["callee:009b7050:8"]]
+ 009b03c0 ["INT_ADD", "register:40f0:8", ["const:9b03c0:8", "const:4:8"]]
+ 009b03c0 ["CALL", null, ["callee:009b7050:8"]]
- 009b0058 bytes 241b0094
+ 009b03c0 bytes 241b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6d0e9d8345cac9734378780faf78772"></a>

### [`009b0124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0124.md) → [`009b048c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b048c.md) FUN_009b048c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 5件 [`009b6cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6cf8.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 5件 [`009b7060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7060.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b0174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0124.md#insn-009b0174) · [`009b0184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0124.md#insn-009b0184) · [`009b0194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0124.md#insn-009b0194)
- 新版 [`009b04dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b048c.md#insn-009b04dc) · [`009b04ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b048c.md#insn-009b04ec) · [`009b04fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b048c.md#insn-009b04fc)

~~~diff
- 009b0174 ["INT_ADD", "register:40f0:8", ["const:9b0174:8", "const:4:8"]]
- 009b0174 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009b04dc ["INT_ADD", "register:40f0:8", ["const:9b04dc:8", "const:4:8"]]
+ 009b04dc ["CALL", null, ["callee:00c54ff0:8"]]
- 009b0174 bytes fb920a94
+ 009b04dc bytes c5920a94
- 009b0184 ["INT_ADD", "register:40f0:8", ["const:9b0184:8", "const:4:8"]]
- 009b0184 ["CALL", null, ["callee:009b7060:8"]]
+ 009b04ec ["INT_ADD", "register:40f0:8", ["const:9b04ec:8", "const:4:8"]]
+ 009b04ec ["CALL", null, ["callee:009b7060:8"]]
- 009b0184 bytes dd1a0094
+ 009b04ec bytes dd1a0094
- 009b0194 ["INT_ADD", "register:40f0:8", ["const:9b0194:8", "const:4:8"]]
- 009b0194 ["CALL", null, ["callee:00c55020:8"]]
+ 009b04fc ["INT_ADD", "register:40f0:8", ["const:9b04fc:8", "const:4:8"]]
+ 009b04fc ["CALL", null, ["callee:00c55020:8"]]
- 009b0194 bytes ff920a94
+ 009b04fc bytes c9920a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3626a920c7c788cc7f2b27d8ae565dd9"></a>

### [`009b04c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b04c4.md) → [`009b082c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b082c.md) FUN_009b082c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 6件 [`009abd6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abd6c.md) [`009b6c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c94.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 6件 [`009ac0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac0d4.md) [`009b6ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ffc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b0514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b04c4.md#insn-009b0514) · [`009b051c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b04c4.md#insn-009b051c) · [`009b053c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b04c4.md#insn-009b053c)
- 新版 [`009b087c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b082c.md#insn-009b087c) · [`009b0884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b082c.md#insn-009b0884) · [`009b08a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b082c.md#insn-009b08a4)

~~~diff
- 009b0514 ["INT_ADD", "register:40f0:8", ["const:9b0514:8", "const:4:8"]]
- 009b0514 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009b087c ["INT_ADD", "register:40f0:8", ["const:9b087c:8", "const:4:8"]]
+ 009b087c ["CALL", null, ["callee:00c54ff0:8"]]
- 009b0514 bytes 13920a94
+ 009b087c bytes dd910a94
- 009b051c ["INT_ADD", "register:40f0:8", ["const:9b051c:8", "const:4:8"]]
- 009b051c ["CALL", null, ["callee:009b6ffc:8"]]
+ 009b0884 ["INT_ADD", "register:40f0:8", ["const:9b0884:8", "const:4:8"]]
+ 009b0884 ["CALL", null, ["callee:009b6ffc:8"]]
- 009b051c bytes de190094
+ 009b0884 bytes de190094
- 009b053c ["INT_ADD", "register:40f0:8", ["const:9b053c:8", "const:4:8"]]
- 009b053c ["CALL", null, ["callee:00c55020:8"]]
+ 009b08a4 ["INT_ADD", "register:40f0:8", ["const:9b08a4:8", "const:4:8"]]
+ 009b08a4 ["CALL", null, ["callee:00c55020:8"]]
- 009b053c bytes 15920a94
+ 009b08a4 bytes df910a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ecebb47008128d66d75aed888732b05"></a>

### [`009b05fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b05fc.md) → [`009b0964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0964.md) FUN_009b0964

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 2件 [`009b6c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c94.md) [`009b6d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6d1c.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`009b6ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ffc.md) [`009b7084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7084.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b0624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b05fc.md#insn-009b0624)
- 新版 [`009b098c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0964.md#insn-009b098c)

~~~diff
- 009b0624 ["INT_ADD", "register:40f0:8", ["const:9b0624:8", "const:4:8"]]
- 009b0624 ["CALL", null, ["callee:009b6ffc:8"]]
+ 009b098c ["INT_ADD", "register:40f0:8", ["const:9b098c:8", "const:4:8"]]
+ 009b098c ["CALL", null, ["callee:009b6ffc:8"]]
- 009b0624 bytes 9c190094
+ 009b098c bytes 9c190094
~~~


<a id="compare-aa001f90442f879a437f559863d9b033"></a>

### [`009b0664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0664.md) → [`009b09cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b09cc.md) FUN_009b09cc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0072b5a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0072b/0072b5a8.md) · 呼出先 9件 [`0048d1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1e4.md) [`009b5154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5154.md) [`009b6d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6d64.md) [`009b6d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6d74.md) [`00a34c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34c64.md)
- 新版 呼出元 1件 [`0072b5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b5b4.md) · 呼出先 9件 [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`009b54bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54bc.md) [`009b70cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b70cc.md) [`009b70dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b70dc.md) [`00a34fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34fcc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b06c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0664.md#insn-009b06c4) · [`009b06cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0664.md#insn-009b06cc) · [`009b06e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0664.md#insn-009b06e4)
- 新版 [`009b0a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b09cc.md#insn-009b0a2c) · [`009b0a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b09cc.md#insn-009b0a34) · [`009b0a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b09cc.md#insn-009b0a4c)

~~~diff
- 009b06c4 ["INT_ADD", "register:40f0:8", ["const:9b06c4:8", "const:4:8"]]
- 009b06c4 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009b0a2c ["INT_ADD", "register:40f0:8", ["const:9b0a2c:8", "const:4:8"]]
+ 009b0a2c ["CALL", null, ["callee:00c54ff0:8"]]
- 009b06c4 bytes a7910a94
+ 009b0a2c bytes 71910a94
- 009b06cc ["INT_ADD", "register:40f0:8", ["const:9b06cc:8", "const:4:8"]]
- 009b06cc ["CALL", null, ["callee:009b54bc:8"]]
+ 009b0a34 ["INT_ADD", "register:40f0:8", ["const:9b0a34:8", "const:4:8"]]
+ 009b0a34 ["CALL", null, ["callee:009b54bc:8"]]
- 009b06cc bytes a2120094
+ 009b0a34 bytes a2120094
- 009b06e4 ["INT_ADD", "register:40f0:8", ["const:9b06e4:8", "const:4:8"]]
- 009b06e4 ["CALL", null, ["callee:00c55020:8"]]
+ 009b0a4c ["INT_ADD", "register:40f0:8", ["const:9b0a4c:8", "const:4:8"]]
+ 009b0a4c ["CALL", null, ["callee:00c55020:8"]]
- 009b06e4 bytes ab910a94
+ 009b0a4c bytes 75910a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce769b083786ab67059bd8eb7ffa25e6"></a>

### [`009b0e24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0e24.md) → [`009b118c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b118c.md) FUN_009b118c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b0988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0988.md) · 呼出先 0件 
- 新版 呼出元 1件 [`009b0cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0cf0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b0e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0e24.md#insn-009b0e60)
- 新版 [`009b11c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b118c.md#insn-009b11c8)

~~~diff
- 009b0e60 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b0e60 ["INT_ADD", "register:40f0:8", ["const:9b0e60:8", "const:4:8"]]
- 009b0e60 ["CALLIND", null, ["register:0:8"]]
+ 009b11c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b11c8 ["INT_ADD", "register:40f0:8", ["const:9b11c8:8", "const:4:8"]]
+ 009b11c8 ["CALLIND", null, ["register:0:8"]]
- 009b0e60 bytes 00013fd6
+ 009b11c8 bytes 00013fd6
~~~


<a id="compare-d8dcfb2770e6635e81c533f8ac2e6ac6"></a>

### [`009b14d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b14d4.md) → [`009b183c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b183c.md) FUN_009b183c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086aef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086aef8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086b260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b260.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b14ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b14d4.md#insn-009b14ec)
- 新版 [`009b1854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b183c.md#insn-009b1854)

~~~diff
- 009b14ec ["INT_ADD", "register:40f0:8", ["const:9b14ec:8", "const:4:8"]]
- 009b14ec ["CALL", null, ["callee:0086b260:8"]]
+ 009b1854 ["INT_ADD", "register:40f0:8", ["const:9b1854:8", "const:4:8"]]
+ 009b1854 ["CALL", null, ["callee:0086b260:8"]]
- 009b14ec bytes 83e6fa97
+ 009b1854 bytes 83e6fa97
~~~


<a id="compare-f4f90d7f82dbd9857acbca77093a9ee1"></a>

### [`009b1be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1be8.md) → [`009b1f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f50.md) FUN_009b1f50

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`009ada74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ada74.md) [`009adc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adc30.md) [`009adf68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adf68.md) [`009ae4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae4a4.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009b1d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d44.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 4件 [`009adddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adddc.md) [`009adf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adf98.md) [`009ae2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae2d0.md) [`009ae80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae80c.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009b20ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20ac.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b1c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1be8.md#insn-009b1c54) · [`009b1c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1be8.md#insn-009b1c80) · [`009b1ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1be8.md#insn-009b1ce0)
- 新版 [`009b1fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f50.md#insn-009b1fbc) · [`009b1fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f50.md#insn-009b1fe8) · [`009b2048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f50.md#insn-009b2048)

~~~diff
- 009b1c54 ["INT_ADD", "register:40f0:8", ["const:9b1c54:8", "const:4:8"]]
- 009b1c54 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b1fbc ["INT_ADD", "register:40f0:8", ["const:9b1fbc:8", "const:4:8"]]
+ 009b1fbc ["CALL", null, ["callee:00c591c0:8"]]
- 009b1c54 bytes b79c0a94
+ 009b1fbc bytes 819c0a94
- 009b1c80 ["INT_ADD", "register:40f0:8", ["const:9b1c80:8", "const:4:8"]]
- 009b1c80 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009b1fe8 ["INT_ADD", "register:40f0:8", ["const:9b1fe8:8", "const:4:8"]]
+ 009b1fe8 ["CALL", null, ["callee:00c54ff0:8"]]
- 009b1c80 bytes 388c0a94
+ 009b1fe8 bytes 028c0a94
- 009b1ce0 ["INT_ADD", "register:40f0:8", ["const:9b1ce0:8", "const:4:8"]]
- 009b1ce0 ["CALL", null, ["callee:00c55020:8"]]
+ 009b2048 ["INT_ADD", "register:40f0:8", ["const:9b2048:8", "const:4:8"]]
+ 009b2048 ["CALL", null, ["callee:00c55020:8"]]
- 009b1ce0 bytes 2c8c0a94
+ 009b2048 bytes f68b0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0592a8914547f4db6a28f623e8e91eed"></a>

### [`009b1d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d58.md) → [`009b20c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20c0.md) FUN_009b20c0

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009adf68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adf68.md) [`009b1d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d58.md) · 呼出先 3件 [`009b1d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d58.md) [`009b2914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2914.md) [`009b2c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2c64.md)
- 新版 呼出元 2件 [`009ae2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae2d0.md) [`009b20c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20c0.md) · 呼出先 3件 [`009b20c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20c0.md) [`009b2c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b2c7c.md) [`009b2fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b2fcc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b23c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d58.md#insn-009b23c8) · [`009b23e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d58.md#insn-009b23e0) · [`009b2420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d58.md#insn-009b2420)
- 新版 [`009b2730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20c0.md#insn-009b2730) · [`009b2748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20c0.md#insn-009b2748) · [`009b2788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20c0.md#insn-009b2788)

~~~diff
- 009b23c8 ["INT_ADD", "register:40f0:8", ["const:9b23c8:8", "const:4:8"]]
- 009b23c8 ["CALL", null, ["callee:009b2c7c:8"]]
+ 009b2730 ["INT_ADD", "register:40f0:8", ["const:9b2730:8", "const:4:8"]]
+ 009b2730 ["CALL", null, ["callee:009b2c7c:8"]]
- 009b23c8 bytes 53010094
+ 009b2730 bytes 53010094
- 009b23e0 ["INT_ADD", "register:40f0:8", ["const:9b23e0:8", "const:4:8"]]
- 009b23e0 ["CALL", null, ["callee:009b2c7c:8"]]
+ 009b2748 ["INT_ADD", "register:40f0:8", ["const:9b2748:8", "const:4:8"]]
+ 009b2748 ["CALL", null, ["callee:009b2c7c:8"]]
- 009b23e0 bytes 4d010094
+ 009b2748 bytes 4d010094
- 009b2420 ["INT_ADD", "register:40f0:8", ["const:9b2420:8", "const:4:8"]]
- 009b2420 ["CALL", null, ["local:b0:8"]]
+ 009b2788 ["INT_ADD", "register:40f0:8", ["const:9b2788:8", "const:4:8"]]
+ 009b2788 ["CALL", null, ["local:b0:8"]]
- 009b2420 bytes 4efeff97
+ 009b2788 bytes 4efeff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc96130218d71d3f28019b04d913a94a"></a>

### [`009b2914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2914.md) → [`009b2c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b2c7c.md) FUN_009b2c7c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009b1d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d58.md) · 呼出先 1件 [`009b2c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2c64.md)
- 新版 呼出元 1件 [`009b20c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20c0.md) · 呼出先 1件 [`009b2fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b2fcc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b29a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2914.md#insn-009b29a8) · [`009b2ac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2914.md#insn-009b2ac4)
- 新版 [`009b2d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b2c7c.md#insn-009b2d10) · [`009b2e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b2c7c.md#insn-009b2e2c)

~~~diff
- 009b29a8 ["INT_ADD", "register:40f0:8", ["const:9b29a8:8", "const:4:8"]]
- 009b29a8 ["CALL", null, ["callee:009b2fcc:8"]]
+ 009b2d10 ["INT_ADD", "register:40f0:8", ["const:9b2d10:8", "const:4:8"]]
+ 009b2d10 ["CALL", null, ["callee:009b2fcc:8"]]
- 009b29a8 bytes af000094
+ 009b2d10 bytes af000094
- 009b2ac4 ["INT_ADD", "register:40f0:8", ["const:9b2ac4:8", "const:4:8"]]
- 009b2ac4 ["CALL", null, ["callee:009b2fcc:8"]]
+ 009b2e2c ["INT_ADD", "register:40f0:8", ["const:9b2e2c:8", "const:4:8"]]
+ 009b2e2c ["CALL", null, ["callee:009b2fcc:8"]]
- 009b2ac4 bytes 68000094
+ 009b2e2c bytes 68000094
~~~


<a id="compare-de44787839161a25117f0045e9875bf7"></a>

### [`009b2ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2ddc.md) → [`009b3144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3144.md) FUN_009b3144

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009adf68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adf68.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009ae2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae2d0.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b2e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2ddc.md#insn-009b2e4c) · [`009b2e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2ddc.md#insn-009b2e60) · [`009b2e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2ddc.md#insn-009b2e68)
- 新版 [`009b31b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3144.md#insn-009b31b4) · [`009b31c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3144.md#insn-009b31c8) · [`009b31d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3144.md#insn-009b31d0)

~~~diff
- 009b2e4c ["INT_ADD", "register:40f0:8", ["const:9b2e4c:8", "const:4:8"]]
- 009b2e4c ["CALL", null, ["callee:00c55020:8"]]
+ 009b31b4 ["INT_ADD", "register:40f0:8", ["const:9b31b4:8", "const:4:8"]]
+ 009b31b4 ["CALL", null, ["callee:00c55020:8"]]
- 009b2e4c bytes d1870a94
+ 009b31b4 bytes 9b870a94
- 009b2e60 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b2e60 ["INT_ADD", "register:40f0:8", ["const:9b2e60:8", "const:4:8"]]
- 009b2e60 ["CALLIND", null, ["register:0:8"]]
+ 009b31c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b31c8 ["INT_ADD", "register:40f0:8", ["const:9b31c8:8", "const:4:8"]]
+ 009b31c8 ["CALLIND", null, ["register:0:8"]]
- 009b2e60 bytes 00013fd6
+ 009b31c8 bytes 00013fd6
- 009b2e68 ["INT_ADD", "register:40f0:8", ["const:9b2e68:8", "const:4:8"]]
- 009b2e68 ["CALL", null, ["callee:00c591b0:8"]]
+ 009b31d0 ["INT_ADD", "register:40f0:8", ["const:9b31d0:8", "const:4:8"]]
+ 009b31d0 ["CALL", null, ["callee:00c591b0:8"]]
- 009b2e68 bytes 2e980a94
+ 009b31d0 bytes f8970a94
~~~


<a id="compare-6d36232528dc42c76519852224eff93e"></a>

### [`009b310c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b310c.md) → [`009b3474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3474.md) FUN_009b3474

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b312c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b310c.md#insn-009b312c) · [`009b3140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b310c.md#insn-009b3140) · [`009b3148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b310c.md#insn-009b3148)
- 新版 [`009b3494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3474.md#insn-009b3494) · [`009b34a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3474.md#insn-009b34a8) · [`009b34b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3474.md#insn-009b34b0)

~~~diff
- 009b312c ["INT_ADD", "register:40f0:8", ["const:9b312c:8", "const:4:8"]]
- 009b312c ["CALL", null, ["callee:00c55020:8"]]
+ 009b3494 ["INT_ADD", "register:40f0:8", ["const:9b3494:8", "const:4:8"]]
+ 009b3494 ["CALL", null, ["callee:00c55020:8"]]
- 009b312c bytes 19870a94
+ 009b3494 bytes e3860a94
- 009b3140 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b3140 ["INT_ADD", "register:40f0:8", ["const:9b3140:8", "const:4:8"]]
- 009b3140 ["CALLIND", null, ["register:0:8"]]
+ 009b34a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b34a8 ["INT_ADD", "register:40f0:8", ["const:9b34a8:8", "const:4:8"]]
+ 009b34a8 ["CALLIND", null, ["register:0:8"]]
- 009b3140 bytes 00013fd6
+ 009b34a8 bytes 00013fd6
- 009b3148 ["INT_ADD", "register:40f0:8", ["const:9b3148:8", "const:4:8"]]
- 009b3148 ["CALL", null, ["callee:00c591b0:8"]]
+ 009b34b0 ["INT_ADD", "register:40f0:8", ["const:9b34b0:8", "const:4:8"]]
+ 009b34b0 ["CALL", null, ["callee:00c591b0:8"]]
- 009b3148 bytes 76970a94
+ 009b34b0 bytes 40970a94
~~~


<a id="compare-7573d4e01ac75fd106e11cc97954ef80"></a>

### [`009b3190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3190.md) → [`009b34f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b34f8.md) FUN_009b34f8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009af26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af26c.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009af5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af5d4.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b31b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3190.md#insn-009b31b0) · [`009b31c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3190.md#insn-009b31c4) · [`009b31cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3190.md#insn-009b31cc)
- 新版 [`009b3518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b34f8.md#insn-009b3518) · [`009b352c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b34f8.md#insn-009b352c) · [`009b3534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b34f8.md#insn-009b3534)

~~~diff
- 009b31b0 ["INT_ADD", "register:40f0:8", ["const:9b31b0:8", "const:4:8"]]
- 009b31b0 ["CALL", null, ["callee:00c55020:8"]]
+ 009b3518 ["INT_ADD", "register:40f0:8", ["const:9b3518:8", "const:4:8"]]
+ 009b3518 ["CALL", null, ["callee:00c55020:8"]]
- 009b31b0 bytes f8860a94
+ 009b3518 bytes c2860a94
- 009b31c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b31c4 ["INT_ADD", "register:40f0:8", ["const:9b31c4:8", "const:4:8"]]
- 009b31c4 ["CALLIND", null, ["register:0:8"]]
+ 009b352c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b352c ["INT_ADD", "register:40f0:8", ["const:9b352c:8", "const:4:8"]]
+ 009b352c ["CALLIND", null, ["register:0:8"]]
- 009b31c4 bytes 00013fd6
+ 009b352c bytes 00013fd6
- 009b31cc ["INT_ADD", "register:40f0:8", ["const:9b31cc:8", "const:4:8"]]
- 009b31cc ["CALL", null, ["callee:00c591b0:8"]]
+ 009b3534 ["INT_ADD", "register:40f0:8", ["const:9b3534:8", "const:4:8"]]
+ 009b3534 ["CALL", null, ["callee:00c591b0:8"]]
- 009b31cc bytes 55970a94
+ 009b3534 bytes 1f970a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfbf5d1bf60d1f3d05eaac3a74193a49"></a>

### [`009b3210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3210.md) → [`009b3578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3578.md) FUN_009b3578

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005aa560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa560.md) [`009aafe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aafe0.md) [`009af26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af26c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md) [`009ab348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab348.md) [`009af5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af5d4.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b32a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3210.md#insn-009b32a8) · [`009b3304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3210.md#insn-009b3304) · [`009b3318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3210.md#insn-009b3318)
- 新版 [`009b3610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3578.md#insn-009b3610) · [`009b366c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3578.md#insn-009b366c) · [`009b3680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3578.md#insn-009b3680)

~~~diff
- 009b32a8 ["INT_ADD", "register:40f0:8", ["const:9b32a8:8", "const:4:8"]]
- 009b32a8 ["CALL", null, ["callee:0043be90:8"]]
+ 009b3610 ["INT_ADD", "register:40f0:8", ["const:9b3610:8", "const:4:8"]]
+ 009b3610 ["CALL", null, ["callee:0043be90:8"]]
- 009b32a8 bytes f622ea97
+ 009b3610 bytes 2022ea97
- 009b3304 ["INT_ADD", "register:40f0:8", ["const:9b3304:8", "const:4:8"]]
- 009b3304 ["CALL", null, ["callee:009ab348:8"]]
+ 009b366c ["INT_ADD", "register:40f0:8", ["const:9b366c:8", "const:4:8"]]
+ 009b366c ["CALL", null, ["callee:009ab348:8"]]
- 009b3304 bytes 37dfff97
+ 009b366c bytes 37dfff97
- 009b3318 ["INT_ADD", "register:40f0:8", ["const:9b3318:8", "const:4:8"]]
- 009b3318 ["CALL", null, ["callee:009af5d4:8"]]
+ 009b3680 ["INT_ADD", "register:40f0:8", ["const:9b3680:8", "const:4:8"]]
+ 009b3680 ["CALL", null, ["callee:009af5d4:8"]]
- 009b3318 bytes d5efff97
+ 009b3680 bytes d5efff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea18a9f968afae51252969248dcedec1"></a>

### [`009b35b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b35b4.md) → [`009b391c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b391c.md) FUN_009b391c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009af26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af26c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009af5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af5d4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b35f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b35b4.md#insn-009b35f0)
- 新版 [`009b3958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b391c.md#insn-009b3958)

~~~diff
- 009b35f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b35f0 ["INT_ADD", "register:40f0:8", ["const:9b35f0:8", "const:4:8"]]
- 009b35f0 ["CALLIND", null, ["register:0:8"]]
+ 009b3958 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b3958 ["INT_ADD", "register:40f0:8", ["const:9b3958:8", "const:4:8"]]
+ 009b3958 ["CALLIND", null, ["register:0:8"]]
- 009b35f0 bytes 00013fd6
+ 009b3958 bytes 00013fd6
~~~


<a id="compare-262b87764e63db38e3307be0e7fb8977"></a>

### [`009b3604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3604.md) → [`009b396c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b396c.md) FUN_009b396c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b363c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3604.md#insn-009b363c) · [`009b3670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3604.md#insn-009b3670) · [`009b3674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3604.md#insn-009b3674)
- 新版 [`009b39a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b396c.md#insn-009b39a4) · [`009b39d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b396c.md#insn-009b39d8) · [`009b39dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b396c.md#insn-009b39dc)

~~~diff
- 009b363c ["COPY", "register:0:8", ["register:4040:8"]]
- 009b363c ["INT_ADD", "register:40f0:8", ["const:9b363c:8", "const:4:8"]]
- 009b363c ["CALLIND", null, ["register:0:8"]]
+ 009b39a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b39a4 ["INT_ADD", "register:40f0:8", ["const:9b39a4:8", "const:4:8"]]
+ 009b39a4 ["CALLIND", null, ["register:0:8"]]
- 009b363c bytes 00013fd6
+ 009b39a4 bytes 00013fd6
- 009b3670 ["INT_ADD", "register:40f0:8", ["const:9b3670:8", "const:4:8"]]
- 009b3670 ["CALL", null, ["callee:0045a0e4:8"]]
+ 009b39d8 ["INT_ADD", "register:40f0:8", ["const:9b39d8:8", "const:4:8"]]
+ 009b39d8 ["CALL", null, ["callee:0045a0e4:8"]]
- 009b3670 bytes 999aea97
+ 009b39d8 bytes c399ea97
- 009b3674 ["INT_ADD", "register:40f0:8", ["const:9b3674:8", "const:4:8"]]
- 009b3674 ["CALL", null, ["callee:00c59210:8"]]
+ 009b39dc ["INT_ADD", "register:40f0:8", ["const:9b39dc:8", "const:4:8"]]
+ 009b39dc ["CALL", null, ["callee:00c59210:8"]]
- 009b3674 bytes 43960a94
+ 009b39dc bytes 0d960a94
~~~


<a id="compare-112daf55278ec283d077e29df25244e3"></a>

### [`009b3c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3c48.md) → [`009b3fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3fb0.md) FUN_009b3fb0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b0988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0988.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009b0cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0cf0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b3c88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3c48.md#insn-009b3c88) · [`009b3cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3c48.md#insn-009b3cb4)
- 新版 [`009b3ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3fb0.md#insn-009b3ff0) · [`009b401c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3fb0.md#insn-009b401c)

~~~diff
- 009b3c88 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b3c88 ["INT_ADD", "register:40f0:8", ["const:9b3c88:8", "const:4:8"]]
- 009b3c88 ["CALLIND", null, ["register:0:8"]]
+ 009b3ff0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b3ff0 ["INT_ADD", "register:40f0:8", ["const:9b3ff0:8", "const:4:8"]]
+ 009b3ff0 ["CALLIND", null, ["register:0:8"]]
- 009b3c88 bytes 00013fd6
+ 009b3ff0 bytes 00013fd6
- 009b3cb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b3cb4 ["INT_ADD", "register:40f0:8", ["const:9b3cb4:8", "const:4:8"]]
- 009b3cb4 ["CALLIND", null, ["register:0:8"]]
+ 009b401c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b401c ["INT_ADD", "register:40f0:8", ["const:9b401c:8", "const:4:8"]]
+ 009b401c ["CALLIND", null, ["register:0:8"]]
- 009b3cb4 bytes 00013fd6
+ 009b401c bytes 00013fd6
~~~


<a id="compare-9ed0ef7a0a2ec34a1b0bc49d67915f5a"></a>

### [`009b3cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3cc8.md) → [`009b4030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4030.md) FUN_009b4030

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b3d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3cc8.md#insn-009b3d10) · [`009b3d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3cc8.md#insn-009b3d74) · [`009b3d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3cc8.md#insn-009b3d78)
- 新版 [`009b4078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4030.md#insn-009b4078) · [`009b40dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4030.md#insn-009b40dc) · [`009b40e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4030.md#insn-009b40e0)

~~~diff
- 009b3d10 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b3d10 ["INT_ADD", "register:40f0:8", ["const:9b3d10:8", "const:4:8"]]
- 009b3d10 ["CALLIND", null, ["register:0:8"]]
+ 009b4078 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b4078 ["INT_ADD", "register:40f0:8", ["const:9b4078:8", "const:4:8"]]
+ 009b4078 ["CALLIND", null, ["register:0:8"]]
- 009b3d10 bytes 00013fd6
+ 009b4078 bytes 00013fd6
- 009b3d74 ["INT_ADD", "register:40f0:8", ["const:9b3d74:8", "const:4:8"]]
- 009b3d74 ["CALL", null, ["callee:0045a0e4:8"]]
+ 009b40dc ["INT_ADD", "register:40f0:8", ["const:9b40dc:8", "const:4:8"]]
+ 009b40dc ["CALL", null, ["callee:0045a0e4:8"]]
- 009b3d74 bytes d898ea97
+ 009b40dc bytes 0298ea97
- 009b3d78 ["INT_ADD", "register:40f0:8", ["const:9b3d78:8", "const:4:8"]]
- 009b3d78 ["CALL", null, ["callee:00c59210:8"]]
+ 009b40e0 ["INT_ADD", "register:40f0:8", ["const:9b40e0:8", "const:4:8"]]
+ 009b40e0 ["CALL", null, ["callee:00c59210:8"]]
- 009b3d78 bytes 82940a94
+ 009b40e0 bytes 4c940a94
~~~


<a id="compare-babcf605acd42fae0d187ae40ccebbe8"></a>

### [`009b4b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b08.md) → [`009b4e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4e70.md) FUN_009b4e70

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`0084a338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a338.md) [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) [`009b1bdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1bdc.md) · 呼出先 2件 [`0086aef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086aef8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084a490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a490.md) [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) [`009b1f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f44.md) · 呼出先 2件 [`0086b260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b260.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b4b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b08.md#insn-009b4b30) · [`009b4b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b08.md#insn-009b4b38) · [`009b4b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b08.md#insn-009b4b48)
- 新版 [`009b4e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4e70.md#insn-009b4e98) · [`009b4ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4e70.md#insn-009b4ea0) · [`009b4eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4e70.md#insn-009b4eb0)

~~~diff
- 009b4b30 ["INT_ADD", "register:40f0:8", ["const:9b4b30:8", "const:4:8"]]
- 009b4b30 ["CALL", null, ["callee:0086b260:8"]]
+ 009b4e98 ["INT_ADD", "register:40f0:8", ["const:9b4e98:8", "const:4:8"]]
+ 009b4e98 ["CALL", null, ["callee:0086b260:8"]]
- 009b4b30 bytes f2d8fa97
+ 009b4e98 bytes f2d8fa97
- 009b4b38 ["INT_ADD", "register:40f0:8", ["const:9b4b38:8", "const:4:8"]]
- 009b4b38 ["CALL", null, ["callee:00c591e0:8"]]
+ 009b4ea0 ["INT_ADD", "register:40f0:8", ["const:9b4ea0:8", "const:4:8"]]
+ 009b4ea0 ["CALL", null, ["callee:00c591e0:8"]]
- 009b4b38 bytes 06910a94
+ 009b4ea0 bytes d0900a94
- 009b4b48 ["INT_ADD", "register:40f0:8", ["const:9b4b48:8", "const:4:8"]]
- 009b4b48 ["CALL", null, ["callee:00c591e0:8"]]
+ 009b4eb0 ["INT_ADD", "register:40f0:8", ["const:9b4eb0:8", "const:4:8"]]
+ 009b4eb0 ["CALL", null, ["callee:00c591e0:8"]]
- 009b4b48 bytes 02910a94
+ 009b4eb0 bytes cc900a94
~~~


<a id="compare-7340c0151eaafb6c253a5b2964ffbf03"></a>

### [`009b68e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b68e8.md) → [`009b6c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6c50.md) FUN_009b6c50

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009adc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adc30.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0086aef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086aef8.md) [`009ad2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad2b8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009adf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adf98.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0086b260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b260.md) [`009ad620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad620.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b6910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b68e8.md#insn-009b6910) · [`009b6950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b68e8.md#insn-009b6950) · [`009b6990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b68e8.md#insn-009b6990)
- 新版 [`009b6c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6c50.md#insn-009b6c78) · [`009b6cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6c50.md#insn-009b6cb8) · [`009b6cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6c50.md#insn-009b6cf8)

~~~diff
- 009b6910 ["INT_ADD", "register:40f0:8", ["const:9b6910:8", "const:4:8"]]
- 009b6910 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b6c78 ["INT_ADD", "register:40f0:8", ["const:9b6c78:8", "const:4:8"]]
+ 009b6c78 ["CALL", null, ["callee:00c591c0:8"]]
- 009b6910 bytes 88890a94
+ 009b6c78 bytes 52890a94
- 009b6950 ["INT_ADD", "register:40f0:8", ["const:9b6950:8", "const:4:8"]]
- 009b6950 ["CALL", null, ["callee:0043be90:8"]]
+ 009b6cb8 ["INT_ADD", "register:40f0:8", ["const:9b6cb8:8", "const:4:8"]]
+ 009b6cb8 ["CALL", null, ["callee:0043be90:8"]]
- 009b6950 bytes 4c15ea97
+ 009b6cb8 bytes 7614ea97
- 009b6990 ["INT_ADD", "register:40f0:8", ["const:9b6990:8", "const:4:8"]]
- 009b6990 ["CALL", null, ["callee:009ad620:8"]]
+ 009b6cf8 ["INT_ADD", "register:40f0:8", ["const:9b6cf8:8", "const:4:8"]]
+ 009b6cf8 ["CALL", null, ["callee:009ad620:8"]]
- 009b6990 bytes 4adaff97
+ 009b6cf8 bytes 4adaff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3fd4a220eef3c1f1d5153001475654bb"></a>

### [`009b6b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6b78.md) → [`009b6ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ee0.md) FUN_009b6ee0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ad928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad928.md) · 呼出先 2件 [`009aa364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa364.md) [`009aa5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa5b4.md)
- 新版 呼出元 1件 [`009adc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adc90.md) · 呼出先 2件 [`009aa6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa6cc.md) [`009aa91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa91c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b6b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6b78.md#insn-009b6b94)
- 新版 [`009b6efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ee0.md#insn-009b6efc)

~~~diff
- 009b6b94 ["INT_ADD", "register:40f0:8", ["const:9b6b94:8", "const:4:8"]]
- 009b6b94 ["CALL", null, ["callee:009aa6cc:8"]]
+ 009b6efc ["INT_ADD", "register:40f0:8", ["const:9b6efc:8", "const:4:8"]]
+ 009b6efc ["CALL", null, ["callee:009aa6cc:8"]]
- 009b6b94 bytes f4cdff97
+ 009b6efc bytes f4cdff97
~~~


<a id="compare-101f663c01c0624f1c95b7b45b787fba"></a>

### [`009b6bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6bb8.md) → [`009b6f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f20.md) FUN_009b6f20

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ada74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ada74.md) · 呼出先 4件 [`009aa300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa300.md) [`009aa444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa444.md) [`009aa5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa5c4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009adddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adddc.md) · 呼出先 4件 [`009aa668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa668.md) [`009aa7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa7ac.md) [`009aa92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa92c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b6be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6bb8.md#insn-009b6be0) · [`009b6c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6bb8.md#insn-009b6c00) · [`009b6c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6bb8.md#insn-009b6c10)
- 新版 [`009b6f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f20.md#insn-009b6f48) · [`009b6f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f20.md#insn-009b6f68) · [`009b6f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f20.md#insn-009b6f78)

~~~diff
- 009b6be0 ["INT_ADD", "register:40f0:8", ["const:9b6be0:8", "const:4:8"]]
- 009b6be0 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b6f48 ["INT_ADD", "register:40f0:8", ["const:9b6f48:8", "const:4:8"]]
+ 009b6f48 ["CALL", null, ["callee:00c591c0:8"]]
- 009b6be0 bytes d4880a94
+ 009b6f48 bytes 9e880a94
- 009b6c00 ["INT_ADD", "register:40f0:8", ["const:9b6c00:8", "const:4:8"]]
- 009b6c00 ["CALL", null, ["callee:009aa668:8"]]
+ 009b6f68 ["INT_ADD", "register:40f0:8", ["const:9b6f68:8", "const:4:8"]]
+ 009b6f68 ["CALL", null, ["callee:009aa668:8"]]
- 009b6c00 bytes c0cdff97
+ 009b6f68 bytes c0cdff97
- 009b6c10 ["INT_ADD", "register:40f0:8", ["const:9b6c10:8", "const:4:8"]]
- 009b6c10 ["CALL", null, ["callee:009aa7ac:8"]]
+ 009b6f78 ["INT_ADD", "register:40f0:8", ["const:9b6f78:8", "const:4:8"]]
+ 009b6f78 ["CALL", null, ["callee:009aa7ac:8"]]
- 009b6c10 bytes 0dceff97
+ 009b6f78 bytes 0dceff97
~~~


<a id="compare-3cd5fcd9a40978a03e397584a4e4d5ae"></a>

### [`009b6c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c2c.md) → [`009b6f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f94.md) FUN_009b6f94

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ae4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae4a4.md) · 呼出先 3件 [`009aa300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa300.md) [`009aa5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa5f0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009ae80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae80c.md) · 呼出先 3件 [`009aa668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa668.md) [`009aa958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa958.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b6c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c2c.md#insn-009b6c54) · [`009b6c74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c2c.md#insn-009b6c74)
- 新版 [`009b6fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f94.md#insn-009b6fbc) · [`009b6fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f94.md#insn-009b6fdc)

~~~diff
- 009b6c54 ["INT_ADD", "register:40f0:8", ["const:9b6c54:8", "const:4:8"]]
- 009b6c54 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b6fbc ["INT_ADD", "register:40f0:8", ["const:9b6fbc:8", "const:4:8"]]
+ 009b6fbc ["CALL", null, ["callee:00c591c0:8"]]
- 009b6c54 bytes b7880a94
+ 009b6fbc bytes 81880a94
- 009b6c74 ["INT_ADD", "register:40f0:8", ["const:9b6c74:8", "const:4:8"]]
- 009b6c74 ["CALL", null, ["callee:009aa668:8"]]
+ 009b6fdc ["INT_ADD", "register:40f0:8", ["const:9b6fdc:8", "const:4:8"]]
+ 009b6fdc ["CALL", null, ["callee:009aa668:8"]]
- 009b6c74 bytes a3cdff97
+ 009b6fdc bytes a3cdff97
~~~


<a id="compare-23e37a0a3a40f83935932edf50be7abd"></a>

### [`009b6d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6d84.md) → [`009b70ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b70ec.md) FUN_009b70ec

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009b4134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4134.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005aa2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa2d4.md) [`005aa344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa344.md) [`005aa574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa574.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009b449c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b449c.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005aa2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa2e4.md) [`005aa354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md) [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b6e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6d84.md#insn-009b6e28) · [`009b6e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6d84.md#insn-009b6e50) · [`009b6f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6d84.md#insn-009b6f20)
- 新版 [`009b7190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b70ec.md#insn-009b7190) · [`009b71b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b70ec.md#insn-009b71b8) · [`009b7288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b70ec.md#insn-009b7288)

~~~diff
- 009b6e28 ["INT_ADD", "register:40f0:8", ["const:9b6e28:8", "const:4:8"]]
- 009b6e28 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b7190 ["INT_ADD", "register:40f0:8", ["const:9b7190:8", "const:4:8"]]
+ 009b7190 ["CALL", null, ["callee:00c591c0:8"]]
- 009b6e28 bytes 42880a94
+ 009b7190 bytes 0c880a94
- 009b6e50 ["INT_ADD", "register:40f0:8", ["const:9b6e50:8", "const:4:8"]]
- 009b6e50 ["CALL", null, ["callee:005aa354:8"]]
+ 009b71b8 ["INT_ADD", "register:40f0:8", ["const:9b71b8:8", "const:4:8"]]
+ 009b71b8 ["CALL", null, ["callee:005aa354:8"]]
- 009b6e50 bytes 3dcdef97
+ 009b71b8 bytes 67ccef97
- 009b6f20 ["INT_ADD", "register:40f0:8", ["const:9b6f20:8", "const:4:8"]]
- 009b6f20 ["CALL", null, ["callee:005aa584:8"]]
+ 009b7288 ["INT_ADD", "register:40f0:8", ["const:9b7288:8", "const:4:8"]]
+ 009b7288 ["CALL", null, ["callee:005aa584:8"]]
- 009b6f20 bytes 95cdef97
+ 009b7288 bytes bfccef97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d33d78de2b955280b9cd754c064c8dcf"></a>

### [`009b6fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6fd0.md) → [`009b7338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7338.md) FUN_009b7338

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005aa574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa574.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b6ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6fd0.md#insn-009b6ff8)
- 新版 [`009b7360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7338.md#insn-009b7360)

~~~diff
- 009b6ff8 ["INT_ADD", "register:40f0:8", ["const:9b6ff8:8", "const:4:8"]]
- 009b6ff8 ["CALL", null, ["callee:005aa584:8"]]
+ 009b7360 ["INT_ADD", "register:40f0:8", ["const:9b7360:8", "const:4:8"]]
+ 009b7360 ["CALL", null, ["callee:005aa584:8"]]
- 009b6ff8 bytes 5fcdef97
+ 009b7360 bytes 89ccef97
~~~


<a id="compare-4678d67fc915fd4f57eb8b8737c6e066"></a>

### [`009b7220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7220.md) → [`009b7588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7588.md) FUN_009b7588

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b4b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b68.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009b4ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4ed0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b725c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7220.md#insn-009b725c)
- 新版 [`009b75c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7588.md#insn-009b75c4)

~~~diff
- 009b725c ["COPY", "register:0:8", ["register:4040:8"]]
- 009b725c ["INT_ADD", "register:40f0:8", ["const:9b725c:8", "const:4:8"]]
- 009b725c ["CALLIND", null, ["register:0:8"]]
+ 009b75c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b75c4 ["INT_ADD", "register:40f0:8", ["const:9b75c4:8", "const:4:8"]]
+ 009b75c4 ["CALLIND", null, ["register:0:8"]]
- 009b725c bytes 00013fd6
+ 009b75c4 bytes 00013fd6
~~~


<a id="compare-ebb58ca09ec370798080b2bc1bf6d86a"></a>

### [`009b7270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7270.md) → [`009b75d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b75d8.md) FUN_009b75d8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`005aa560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa560.md) [`009aafe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aafe0.md) [`009ab064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab064.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md) [`009ab348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab348.md) [`009ab3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab3cc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b72d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7270.md#insn-009b72d0) · [`009b72fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7270.md#insn-009b72fc) · [`009b730c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7270.md#insn-009b730c)
- 新版 [`009b7638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b75d8.md#insn-009b7638) · [`009b7664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b75d8.md#insn-009b7664) · [`009b7674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b75d8.md#insn-009b7674)

~~~diff
- 009b72d0 ["INT_ADD", "register:40f0:8", ["const:9b72d0:8", "const:4:8"]]
- 009b72d0 ["CALL", null, ["callee:009ab3cc:8"]]
+ 009b7638 ["INT_ADD", "register:40f0:8", ["const:9b7638:8", "const:4:8"]]
+ 009b7638 ["CALL", null, ["callee:009ab3cc:8"]]
- 009b72d0 bytes 65cfff97
+ 009b7638 bytes 65cfff97
- 009b72fc ["COPY", "register:0:8", ["register:4040:8"]]
- 009b72fc ["INT_ADD", "register:40f0:8", ["const:9b72fc:8", "const:4:8"]]
- 009b72fc ["CALLIND", null, ["register:0:8"]]
+ 009b7664 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b7664 ["INT_ADD", "register:40f0:8", ["const:9b7664:8", "const:4:8"]]
+ 009b7664 ["CALLIND", null, ["register:0:8"]]
- 009b72fc bytes 00013fd6
+ 009b7664 bytes 00013fd6
- 009b730c ["INT_ADD", "register:40f0:8", ["const:9b730c:8", "const:4:8"]]
- 009b730c ["CALL", null, ["callee:0043be90:8"]]
+ 009b7674 ["INT_ADD", "register:40f0:8", ["const:9b7674:8", "const:4:8"]]
+ 009b7674 ["CALL", null, ["callee:0043be90:8"]]
- 009b730c bytes dd12ea97
+ 009b7674 bytes 0712ea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e35b379553f91e2c9859589409564a8c"></a>

### [`009b7674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7674.md) → [`009b79dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b79dc.md) FUN_009b79dc

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b4b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b68.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009b4ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4ed0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b76b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7674.md#insn-009b76b0)
- 新版 [`009b7a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b79dc.md#insn-009b7a18)

~~~diff
- 009b76b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b76b0 ["INT_ADD", "register:40f0:8", ["const:9b76b0:8", "const:4:8"]]
- 009b76b0 ["CALLIND", null, ["register:0:8"]]
+ 009b7a18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b7a18 ["INT_ADD", "register:40f0:8", ["const:9b7a18:8", "const:4:8"]]
+ 009b7a18 ["CALLIND", null, ["register:0:8"]]
- 009b76b0 bytes 00013fd6
+ 009b7a18 bytes 00013fd6
~~~


<a id="compare-c903dbdc98db3ab4f8d3330a73911c97"></a>

### [`009b76c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b76c4.md) → [`009b7a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7a2c.md) FUN_009b7a2c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`009ab064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab064.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`009ab3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab3cc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b76f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b76c4.md#insn-009b76f4) · [`009b7720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b76c4.md#insn-009b7720) · [`009b7758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b76c4.md#insn-009b7758)
- 新版 [`009b7a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7a2c.md#insn-009b7a5c) · [`009b7a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7a2c.md#insn-009b7a88) · [`009b7ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7a2c.md#insn-009b7ac0)

~~~diff
- 009b76f4 ["INT_ADD", "register:40f0:8", ["const:9b76f4:8", "const:4:8"]]
- 009b76f4 ["CALL", null, ["callee:009ab3cc:8"]]
+ 009b7a5c ["INT_ADD", "register:40f0:8", ["const:9b7a5c:8", "const:4:8"]]
+ 009b7a5c ["CALL", null, ["callee:009ab3cc:8"]]
- 009b76f4 bytes 5cceff97
+ 009b7a5c bytes 5cceff97
- 009b7720 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b7720 ["INT_ADD", "register:40f0:8", ["const:9b7720:8", "const:4:8"]]
- 009b7720 ["CALLIND", null, ["register:0:8"]]
+ 009b7a88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b7a88 ["INT_ADD", "register:40f0:8", ["const:9b7a88:8", "const:4:8"]]
+ 009b7a88 ["CALLIND", null, ["register:0:8"]]
- 009b7720 bytes 00013fd6
+ 009b7a88 bytes 00013fd6
- 009b7758 ["INT_ADD", "register:40f0:8", ["const:9b7758:8", "const:4:8"]]
- 009b7758 ["CALL", null, ["callee:0045a0e4:8"]]
+ 009b7ac0 ["INT_ADD", "register:40f0:8", ["const:9b7ac0:8", "const:4:8"]]
+ 009b7ac0 ["CALL", null, ["callee:0045a0e4:8"]]
- 009b7758 bytes 5f8aea97
+ 009b7ac0 bytes 8989ea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16d1c6e5a6b966626535ebd793a53f0a"></a>

### [`009b7848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7848.md) → [`009b7bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7bb0.md) FUN_009b7bb0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005aa560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa560.md) [`009aafe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aafe0.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md) [`009ab348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab348.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b78a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7848.md#insn-009b78a0) · [`009b78f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7848.md#insn-009b78f8) · [`009b7908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7848.md#insn-009b7908)
- 新版 [`009b7c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7bb0.md#insn-009b7c08) · [`009b7c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7bb0.md#insn-009b7c60) · [`009b7c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7bb0.md#insn-009b7c70)

~~~diff
- 009b78a0 ["INT_ADD", "register:40f0:8", ["const:9b78a0:8", "const:4:8"]]
- 009b78a0 ["CALL", null, ["callee:0043be90:8"]]
+ 009b7c08 ["INT_ADD", "register:40f0:8", ["const:9b7c08:8", "const:4:8"]]
+ 009b7c08 ["CALL", null, ["callee:0043be90:8"]]
- 009b78a0 bytes 7811ea97
+ 009b7c08 bytes a210ea97
- 009b78f8 ["INT_ADD", "register:40f0:8", ["const:9b78f8:8", "const:4:8"]]
- 009b78f8 ["CALL", null, ["callee:009ab348:8"]]
+ 009b7c60 ["INT_ADD", "register:40f0:8", ["const:9b7c60:8", "const:4:8"]]
+ 009b7c60 ["CALL", null, ["callee:009ab348:8"]]
- 009b78f8 bytes bacdff97
+ 009b7c60 bytes bacdff97
- 009b7908 ["INT_ADD", "register:40f0:8", ["const:9b7908:8", "const:4:8"]]
- 009b7908 ["CALL", null, ["callee:00c591e0:8"]]
+ 009b7c70 ["INT_ADD", "register:40f0:8", ["const:9b7c70:8", "const:4:8"]]
+ 009b7c70 ["CALL", null, ["callee:00c591e0:8"]]
- 009b7908 bytes 92850a94
+ 009b7c70 bytes 5c850a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2dbf3b201cdebd77ea5652e4835c5f43"></a>

### [`009b7c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7c08.md) → [`009b7f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7f70.md) FUN_009b7f70

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b5e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5e2c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009b6194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6194.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b7c44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7c08.md#insn-009b7c44)
- 新版 [`009b7fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7f70.md#insn-009b7fac)

~~~diff
- 009b7c44 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b7c44 ["INT_ADD", "register:40f0:8", ["const:9b7c44:8", "const:4:8"]]
- 009b7c44 ["CALLIND", null, ["register:0:8"]]
+ 009b7fac ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b7fac ["INT_ADD", "register:40f0:8", ["const:9b7fac:8", "const:4:8"]]
+ 009b7fac ["CALLIND", null, ["register:0:8"]]
- 009b7c44 bytes 00013fd6
+ 009b7fac bytes 00013fd6
~~~


<a id="compare-2d5cc6b1abc00cbbba1e7ec60aa6127f"></a>

### [`009b7c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7c58.md) → [`009b7fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7fc0.md) FUN_009b7fc0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`005aa114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa114.md) [`005aa574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa574.md) [`009ab624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab624.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`005aa124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md) [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md) [`009ab98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab98c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b7cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7c58.md#insn-009b7cb8) · [`009b7cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7c58.md#insn-009b7cc8) · [`009b7cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7c58.md#insn-009b7cf4)
- 新版 [`009b8020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7fc0.md#insn-009b8020) · [`009b8030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7fc0.md#insn-009b8030) · [`009b805c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7fc0.md#insn-009b805c)

~~~diff
- 009b7cb8 ["INT_ADD", "register:40f0:8", ["const:9b7cb8:8", "const:4:8"]]
- 009b7cb8 ["CALL", null, ["callee:005aa124:8"]]
+ 009b8020 ["INT_ADD", "register:40f0:8", ["const:9b8020:8", "const:4:8"]]
+ 009b8020 ["CALL", null, ["callee:005aa124:8"]]
- 009b7cb8 bytes 17c9ef97
+ 009b8020 bytes 41c8ef97
- 009b7cc8 ["INT_ADD", "register:40f0:8", ["const:9b7cc8:8", "const:4:8"]]
- 009b7cc8 ["CALL", null, ["callee:009ab98c:8"]]
+ 009b8030 ["INT_ADD", "register:40f0:8", ["const:9b8030:8", "const:4:8"]]
+ 009b8030 ["CALL", null, ["callee:009ab98c:8"]]
- 009b7cc8 bytes 57ceff97
+ 009b8030 bytes 57ceff97
- 009b7cf4 ["INT_ADD", "register:40f0:8", ["const:9b7cf4:8", "const:4:8"]]
- 009b7cf4 ["CALL", null, ["callee:005aa584:8"]]
+ 009b805c ["INT_ADD", "register:40f0:8", ["const:9b805c:8", "const:4:8"]]
+ 009b805c ["CALL", null, ["callee:005aa584:8"]]
- 009b7cf4 bytes 20caef97
+ 009b805c bytes 4ac9ef97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97c7a0d1086b07394b0b79389bf637a6"></a>

### [`009b7fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7fa8.md) → [`009b8310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8310.md) FUN_009b8310

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b5e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5e2c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009b6194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6194.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b7fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7fa8.md#insn-009b7fe4)
- 新版 [`009b834c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8310.md#insn-009b834c)

~~~diff
- 009b7fe4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b7fe4 ["INT_ADD", "register:40f0:8", ["const:9b7fe4:8", "const:4:8"]]
- 009b7fe4 ["CALLIND", null, ["register:0:8"]]
+ 009b834c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b834c ["INT_ADD", "register:40f0:8", ["const:9b834c:8", "const:4:8"]]
+ 009b834c ["CALLIND", null, ["register:0:8"]]
- 009b7fe4 bytes 00013fd6
+ 009b834c bytes 00013fd6
~~~


<a id="compare-449aaa9c7c2047e517344c87af71166d"></a>

### [`009b7ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7ff8.md) → [`009b8360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8360.md) FUN_009b8360

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b8038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7ff8.md#insn-009b8038) · [`009b806c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7ff8.md#insn-009b806c) · [`009b8070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7ff8.md#insn-009b8070)
- 新版 [`009b83a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8360.md#insn-009b83a0) · [`009b83d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8360.md#insn-009b83d4) · [`009b83d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8360.md#insn-009b83d8)

~~~diff
- 009b8038 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b8038 ["INT_ADD", "register:40f0:8", ["const:9b8038:8", "const:4:8"]]
- 009b8038 ["CALLIND", null, ["register:0:8"]]
+ 009b83a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b83a0 ["INT_ADD", "register:40f0:8", ["const:9b83a0:8", "const:4:8"]]
+ 009b83a0 ["CALLIND", null, ["register:0:8"]]
- 009b8038 bytes 00013fd6
+ 009b83a0 bytes 00013fd6
- 009b806c ["INT_ADD", "register:40f0:8", ["const:9b806c:8", "const:4:8"]]
- 009b806c ["CALL", null, ["callee:0045a0e4:8"]]
+ 009b83d4 ["INT_ADD", "register:40f0:8", ["const:9b83d4:8", "const:4:8"]]
+ 009b83d4 ["CALL", null, ["callee:0045a0e4:8"]]
- 009b806c bytes 1a88ea97
+ 009b83d4 bytes 4487ea97
- 009b8070 ["INT_ADD", "register:40f0:8", ["const:9b8070:8", "const:4:8"]]
- 009b8070 ["CALL", null, ["callee:00c59210:8"]]
+ 009b83d8 ["INT_ADD", "register:40f0:8", ["const:9b83d8:8", "const:4:8"]]
+ 009b83d8 ["CALL", null, ["callee:00c59210:8"]]
- 009b8070 bytes c4830a94
+ 009b83d8 bytes 8e830a94
~~~


<a id="compare-6f7dac1fcc3a862e9ec18d1de6439b8e"></a>

### [`009b83e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b83e8.md) → [`009b8750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8750.md) FUN_009b8750

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b63bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b63bc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009b6724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6724.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b8424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b83e8.md#insn-009b8424)
- 新版 [`009b878c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8750.md#insn-009b878c)

~~~diff
- 009b8424 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b8424 ["INT_ADD", "register:40f0:8", ["const:9b8424:8", "const:4:8"]]
- 009b8424 ["CALLIND", null, ["register:0:8"]]
+ 009b878c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b878c ["INT_ADD", "register:40f0:8", ["const:9b878c:8", "const:4:8"]]
+ 009b878c ["CALLIND", null, ["register:0:8"]]
- 009b8424 bytes 00013fd6
+ 009b878c bytes 00013fd6
~~~


<a id="compare-7c0dcf788ec56fcc529c7149e60a79bb"></a>

### [`009b8438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8438.md) → [`009b87a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b87a0.md) FUN_009b87a0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b8470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8438.md#insn-009b8470) · [`009b84a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8438.md#insn-009b84a4) · [`009b84a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8438.md#insn-009b84a8)
- 新版 [`009b87d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b87a0.md#insn-009b87d8) · [`009b880c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b87a0.md#insn-009b880c) · [`009b8810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b87a0.md#insn-009b8810)

~~~diff
- 009b8470 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b8470 ["INT_ADD", "register:40f0:8", ["const:9b8470:8", "const:4:8"]]
- 009b8470 ["CALLIND", null, ["register:0:8"]]
+ 009b87d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b87d8 ["INT_ADD", "register:40f0:8", ["const:9b87d8:8", "const:4:8"]]
+ 009b87d8 ["CALLIND", null, ["register:0:8"]]
- 009b8470 bytes 00013fd6
+ 009b87d8 bytes 00013fd6
- 009b84a4 ["INT_ADD", "register:40f0:8", ["const:9b84a4:8", "const:4:8"]]
- 009b84a4 ["CALL", null, ["callee:0045a0e4:8"]]
+ 009b880c ["INT_ADD", "register:40f0:8", ["const:9b880c:8", "const:4:8"]]
+ 009b880c ["CALL", null, ["callee:0045a0e4:8"]]
- 009b84a4 bytes 0c87ea97
+ 009b880c bytes 3686ea97
- 009b84a8 ["INT_ADD", "register:40f0:8", ["const:9b84a8:8", "const:4:8"]]
- 009b84a8 ["CALL", null, ["callee:00c59210:8"]]
+ 009b8810 ["INT_ADD", "register:40f0:8", ["const:9b8810:8", "const:4:8"]]
+ 009b8810 ["CALL", null, ["callee:00c59210:8"]]
- 009b84a8 bytes b6820a94
+ 009b8810 bytes 80820a94
~~~


<a id="compare-ddfe8c5a3b76ab9b4444cd2c144f4065"></a>

### [`009b86a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b86a8.md) → [`009b8a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8a10.md) FUN_009b8a10

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b63bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b63bc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009b6724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6724.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b86e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b86a8.md#insn-009b86e4)
- 新版 [`009b8a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8a10.md#insn-009b8a4c)

~~~diff
- 009b86e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b86e4 ["INT_ADD", "register:40f0:8", ["const:9b86e4:8", "const:4:8"]]
- 009b86e4 ["CALLIND", null, ["register:0:8"]]
+ 009b8a4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b8a4c ["INT_ADD", "register:40f0:8", ["const:9b8a4c:8", "const:4:8"]]
+ 009b8a4c ["CALLIND", null, ["register:0:8"]]
- 009b86e4 bytes 00013fd6
+ 009b8a4c bytes 00013fd6
~~~


<a id="compare-37bd3331e05108f0136bc7f4dfabfeb4"></a>

### [`009b86f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b86f8.md) → [`009b8a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8a60.md) FUN_009b8a60

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b8714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b86f8.md#insn-009b8714)
- 新版 [`009b8a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8a60.md#insn-009b8a7c)

~~~diff
- 009b8714 ["INT_ADD", "register:40f0:8", ["const:9b8714:8", "const:4:8"]]
- 009b8714 ["CALL", null, ["callee:0045a0e4:8"]]
+ 009b8a7c ["INT_ADD", "register:40f0:8", ["const:9b8a7c:8", "const:4:8"]]
+ 009b8a7c ["CALL", null, ["callee:0045a0e4:8"]]
- 009b8714 bytes 7086ea97
+ 009b8a7c bytes 9a85ea97
~~~


<a id="compare-4229c872fb5a9b1720f4b9c7af226b66"></a>

### [`009b8a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8a8c.md) → [`009b8df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8df4.md) FUN_009b8df4

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b5900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5900.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009b5c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5c68.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b8ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8a8c.md#insn-009b8ac8)
- 新版 [`009b8e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8df4.md#insn-009b8e30)

~~~diff
- 009b8ac8 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b8ac8 ["INT_ADD", "register:40f0:8", ["const:9b8ac8:8", "const:4:8"]]
- 009b8ac8 ["CALLIND", null, ["register:0:8"]]
+ 009b8e30 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b8e30 ["INT_ADD", "register:40f0:8", ["const:9b8e30:8", "const:4:8"]]
+ 009b8e30 ["CALLIND", null, ["register:0:8"]]
- 009b8ac8 bytes 00013fd6
+ 009b8e30 bytes 00013fd6
~~~


<a id="compare-9df6879b29434a2564d057d37ee90821"></a>

### [`009b8adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8adc.md) → [`009b8e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8e44.md) FUN_009b8e44

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b8b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8adc.md#insn-009b8b14) · [`009b8b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8adc.md#insn-009b8b48) · [`009b8b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8adc.md#insn-009b8b4c)
- 新版 [`009b8e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8e44.md#insn-009b8e7c) · [`009b8eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8e44.md#insn-009b8eb0) · [`009b8eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8e44.md#insn-009b8eb4)

~~~diff
- 009b8b14 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b8b14 ["INT_ADD", "register:40f0:8", ["const:9b8b14:8", "const:4:8"]]
- 009b8b14 ["CALLIND", null, ["register:0:8"]]
+ 009b8e7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b8e7c ["INT_ADD", "register:40f0:8", ["const:9b8e7c:8", "const:4:8"]]
+ 009b8e7c ["CALLIND", null, ["register:0:8"]]
- 009b8b14 bytes 00013fd6
+ 009b8e7c bytes 00013fd6
- 009b8b48 ["INT_ADD", "register:40f0:8", ["const:9b8b48:8", "const:4:8"]]
- 009b8b48 ["CALL", null, ["callee:0045a0e4:8"]]
+ 009b8eb0 ["INT_ADD", "register:40f0:8", ["const:9b8eb0:8", "const:4:8"]]
+ 009b8eb0 ["CALL", null, ["callee:0045a0e4:8"]]
- 009b8b48 bytes 6385ea97
+ 009b8eb0 bytes 8d84ea97
- 009b8b4c ["INT_ADD", "register:40f0:8", ["const:9b8b4c:8", "const:4:8"]]
- 009b8b4c ["CALL", null, ["callee:00c59210:8"]]
+ 009b8eb4 ["INT_ADD", "register:40f0:8", ["const:9b8eb4:8", "const:4:8"]]
+ 009b8eb4 ["CALL", null, ["callee:00c59210:8"]]
- 009b8b4c bytes 0d810a94
+ 009b8eb4 bytes d7800a94
~~~


<a id="compare-f4b2043d301666b4946eef627525a6d5"></a>

### [`009b8d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8d4c.md) → [`009b90b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b90b4.md) FUN_009b90b4

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b5900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5900.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009b5c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5c68.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b8d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8d4c.md#insn-009b8d88)
- 新版 [`009b90f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b90b4.md#insn-009b90f0)

~~~diff
- 009b8d88 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b8d88 ["INT_ADD", "register:40f0:8", ["const:9b8d88:8", "const:4:8"]]
- 009b8d88 ["CALLIND", null, ["register:0:8"]]
+ 009b90f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b90f0 ["INT_ADD", "register:40f0:8", ["const:9b90f0:8", "const:4:8"]]
+ 009b90f0 ["CALLIND", null, ["register:0:8"]]
- 009b8d88 bytes 00013fd6
+ 009b90f0 bytes 00013fd6
~~~


<a id="compare-41bbc9d48e01e5eb9c3dc2c6ccf30da8"></a>

### [`009b8d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8d9c.md) → [`009b9104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9104.md) FUN_009b9104

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b8db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b8/009b8d9c.md#insn-009b8db8)
- 新版 [`009b9120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9104.md#insn-009b9120)

~~~diff
- 009b8db8 ["INT_ADD", "register:40f0:8", ["const:9b8db8:8", "const:4:8"]]
- 009b8db8 ["CALL", null, ["callee:0045a0e4:8"]]
+ 009b9120 ["INT_ADD", "register:40f0:8", ["const:9b9120:8", "const:4:8"]]
+ 009b9120 ["CALL", null, ["callee:0045a0e4:8"]]
- 009b8db8 bytes c784ea97
+ 009b9120 bytes f183ea97
~~~


<a id="compare-bcd6687a64b570f54181fc33bd2771d2"></a>

### [`009b9130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9130.md) → [`009b9498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9498.md) FUN_009b9498

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b5164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5164.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009b54cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54cc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b916c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9130.md#insn-009b916c)
- 新版 [`009b94d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9498.md#insn-009b94d4)

~~~diff
- 009b916c ["COPY", "register:0:8", ["register:4040:8"]]
- 009b916c ["INT_ADD", "register:40f0:8", ["const:9b916c:8", "const:4:8"]]
- 009b916c ["CALLIND", null, ["register:0:8"]]
+ 009b94d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b94d4 ["INT_ADD", "register:40f0:8", ["const:9b94d4:8", "const:4:8"]]
+ 009b94d4 ["CALLIND", null, ["register:0:8"]]
- 009b916c bytes 00013fd6
+ 009b94d4 bytes 00013fd6
~~~


<a id="compare-e2a5dbc3008a7675bda518993dcb4641"></a>

### [`009b9180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9180.md) → [`009b94e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b94e8.md) FUN_009b94e8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b91b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9180.md#insn-009b91b8) · [`009b91ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9180.md#insn-009b91ec) · [`009b91f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9180.md#insn-009b91f0)
- 新版 [`009b9520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b94e8.md#insn-009b9520) · [`009b9554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b94e8.md#insn-009b9554) · [`009b9558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b94e8.md#insn-009b9558)

~~~diff
- 009b91b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b91b8 ["INT_ADD", "register:40f0:8", ["const:9b91b8:8", "const:4:8"]]
- 009b91b8 ["CALLIND", null, ["register:0:8"]]
+ 009b9520 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b9520 ["INT_ADD", "register:40f0:8", ["const:9b9520:8", "const:4:8"]]
+ 009b9520 ["CALLIND", null, ["register:0:8"]]
- 009b91b8 bytes 00013fd6
+ 009b9520 bytes 00013fd6
- 009b91ec ["INT_ADD", "register:40f0:8", ["const:9b91ec:8", "const:4:8"]]
- 009b91ec ["CALL", null, ["callee:0045a0e4:8"]]
+ 009b9554 ["INT_ADD", "register:40f0:8", ["const:9b9554:8", "const:4:8"]]
+ 009b9554 ["CALL", null, ["callee:0045a0e4:8"]]
- 009b91ec bytes ba83ea97
+ 009b9554 bytes e482ea97
- 009b91f0 ["INT_ADD", "register:40f0:8", ["const:9b91f0:8", "const:4:8"]]
- 009b91f0 ["CALL", null, ["callee:00c59210:8"]]
+ 009b9558 ["INT_ADD", "register:40f0:8", ["const:9b9558:8", "const:4:8"]]
+ 009b9558 ["CALL", null, ["callee:00c59210:8"]]
- 009b91f0 bytes 647f0a94
+ 009b9558 bytes 2e7f0a94
~~~


<a id="compare-95087776815be8c804d8f2f30e998320"></a>

### [`009b93f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b93f0.md) → [`009b9758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9758.md) FUN_009b9758

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b5164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5164.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009b54cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54cc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b942c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b93f0.md#insn-009b942c)
- 新版 [`009b9794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9758.md#insn-009b9794)

~~~diff
- 009b942c ["COPY", "register:0:8", ["register:4040:8"]]
- 009b942c ["INT_ADD", "register:40f0:8", ["const:9b942c:8", "const:4:8"]]
- 009b942c ["CALLIND", null, ["register:0:8"]]
+ 009b9794 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b9794 ["INT_ADD", "register:40f0:8", ["const:9b9794:8", "const:4:8"]]
+ 009b9794 ["CALLIND", null, ["register:0:8"]]
- 009b942c bytes 00013fd6
+ 009b9794 bytes 00013fd6
~~~


<a id="compare-66800ec5608fad9c92a7b5425fff3cf6"></a>

### [`009b9440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9440.md) → [`009b97a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b97a8.md) FUN_009b97a8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b945c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9440.md#insn-009b945c)
- 新版 [`009b97c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b97a8.md#insn-009b97c4)

~~~diff
- 009b945c ["INT_ADD", "register:40f0:8", ["const:9b945c:8", "const:4:8"]]
- 009b945c ["CALL", null, ["callee:0045a0e4:8"]]
+ 009b97c4 ["INT_ADD", "register:40f0:8", ["const:9b97c4:8", "const:4:8"]]
+ 009b97c4 ["CALL", null, ["callee:0045a0e4:8"]]
- 009b945c bytes 1e83ea97
+ 009b97c4 bytes 4882ea97
~~~


<a id="compare-7fdee3db655504b7df52358f4e541110"></a>

### [`009b9818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9818.md) → [`009b9b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9b80.md) FUN_009b9b80

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0075ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075ef88.md) · 呼出先 2件 [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 1件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 2件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b9830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9818.md#insn-009b9830) · [`009b9858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9818.md#insn-009b9858)
- 新版 [`009b9b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9b80.md#insn-009b9b98) · [`009b9bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9b80.md#insn-009b9bc0)

~~~diff
- 009b9830 ["INT_ADD", "register:40f0:8", ["const:9b9830:8", "const:4:8"]]
- 009b9830 ["CALL", null, ["callee:0046cd34:8"]]
+ 009b9b98 ["INT_ADD", "register:40f0:8", ["const:9b9b98:8", "const:4:8"]]
+ 009b9b98 ["CALL", null, ["callee:0046cd34:8"]]
- 009b9830 bytes 3dcdea97
+ 009b9b98 bytes 67ccea97
- 009b9858 ["INT_ADD", "register:40f0:8", ["const:9b9858:8", "const:4:8"]]
- 009b9858 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009b9bc0 ["INT_ADD", "register:40f0:8", ["const:9b9bc0:8", "const:4:8"]]
+ 009b9bc0 ["CALL", null, ["callee:00c54ff0:8"]]
- 009b9858 bytes 426d0a94
+ 009b9bc0 bytes 0c6d0a94
~~~


<a id="compare-f31bb4cefcadb94459f5e2bf755fea5e"></a>

### [`009b986c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b986c.md) → [`009b9bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9bd4.md) FUN_009b9bd4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0075ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075ef88.md) [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`00849790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849790.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 3件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`008498e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008498e8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009b9890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b986c.md#insn-009b9890) · [`009b98a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b986c.md#insn-009b98a4) · [`009b98c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b986c.md#insn-009b98c4)
- 新版 [`009b9bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9bd4.md#insn-009b9bf8) · [`009b9c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9bd4.md#insn-009b9c0c) · [`009b9c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9bd4.md#insn-009b9c2c)

~~~diff
- 009b9890 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b9890 ["INT_ADD", "register:40f0:8", ["const:9b9890:8", "const:4:8"]]
- 009b9890 ["CALLIND", null, ["register:0:8"]]
+ 009b9bf8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b9bf8 ["INT_ADD", "register:40f0:8", ["const:9b9bf8:8", "const:4:8"]]
+ 009b9bf8 ["CALLIND", null, ["register:0:8"]]
- 009b9890 bytes 00013fd6
+ 009b9bf8 bytes 00013fd6
- 009b98a4 ["INT_ADD", "register:40f0:8", ["const:9b98a4:8", "const:4:8"]]
- 009b98a4 ["CALL", null, ["callee:00c55020:8"]]
+ 009b9c0c ["INT_ADD", "register:40f0:8", ["const:9b9c0c:8", "const:4:8"]]
+ 009b9c0c ["CALL", null, ["callee:00c55020:8"]]
- 009b98a4 bytes 3b6d0a94
+ 009b9c0c bytes 056d0a94
- 009b98c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b98c4 ["INT_ADD", "register:40f0:8", ["const:9b98c4:8", "const:4:8"]]
- 009b98c4 ["CALLIND", null, ["register:0:8"]]
+ 009b9c2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b9c2c ["INT_ADD", "register:40f0:8", ["const:9b9c2c:8", "const:4:8"]]
+ 009b9c2c ["CALLIND", null, ["register:0:8"]]
- 009b98c4 bytes 00013fd6
+ 009b9c2c bytes 00013fd6
~~~


<a id="compare-c4729579e444f9815ca0aad6ff1317a5"></a>

### [`009ba48c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009ba48c.md) → [`009ba7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009ba7f4.md) FUN_009ba7f4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009bb37c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bb/009bb37c.md) · 呼出先 4件 [`00936e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00936/00936e34.md) [`009ae980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae980.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009bb6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb6e4.md) · 呼出先 4件 [`0093719c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/0093719c.md) [`009aece8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aece8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ba4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009ba48c.md#insn-009ba4bc) · [`009ba514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009ba48c.md#insn-009ba514) · [`009ba524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009ba48c.md#insn-009ba524)
- 新版 [`009ba824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009ba7f4.md#insn-009ba824) · [`009ba87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009ba7f4.md#insn-009ba87c) · [`009ba88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009ba7f4.md#insn-009ba88c)

~~~diff
- 009ba4bc ["INT_ADD", "register:40f0:8", ["const:9ba4bc:8", "const:4:8"]]
- 009ba4bc ["CALL", null, ["callee:009aece8:8"]]
+ 009ba824 ["INT_ADD", "register:40f0:8", ["const:9ba824:8", "const:4:8"]]
+ 009ba824 ["CALL", null, ["callee:009aece8:8"]]
- 009ba4bc bytes 31d1ff97
+ 009ba824 bytes 31d1ff97
- 009ba514 ["INT_ADD", "register:40f0:8", ["const:9ba514:8", "const:4:8"]]
- 009ba514 ["CALL", null, ["callee:0093719c:8"]]
+ 009ba87c ["INT_ADD", "register:40f0:8", ["const:9ba87c:8", "const:4:8"]]
+ 009ba87c ["CALL", null, ["callee:0093719c:8"]]
- 009ba514 bytes 48f2fd97
+ 009ba87c bytes 48f2fd97
- 009ba524 ["INT_ADD", "register:40f0:8", ["const:9ba524:8", "const:4:8"]]
- 009ba524 ["CALL", null, ["callee:00c591e0:8"]]
+ 009ba88c ["INT_ADD", "register:40f0:8", ["const:9ba88c:8", "const:4:8"]]
+ 009ba88c ["CALL", null, ["callee:00c591e0:8"]]
- 009ba524 bytes 8b7a0a94
+ 009ba88c bytes 557a0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4247f8a1eb4c7219ee7e0da1734865c5"></a>

### [`009ba580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009ba580.md) → [`009ba8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009ba8e8.md) FUN_009ba8e8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 6件 [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md) [`008b7f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f44.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md) [`009ae980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae980.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 6件 [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md) [`008b82ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b82ac.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md) [`009aece8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aece8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ba5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009ba580.md#insn-009ba5b4) · [`009ba5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009ba580.md#insn-009ba5d4) · [`009ba5e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009ba580.md#insn-009ba5e8)
- 新版 [`009ba91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009ba8e8.md#insn-009ba91c) · [`009ba93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009ba8e8.md#insn-009ba93c) · [`009ba950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009ba8e8.md#insn-009ba950)

~~~diff
- 009ba5b4 ["INT_ADD", "register:40f0:8", ["const:9ba5b4:8", "const:4:8"]]
- 009ba5b4 ["CALL", null, ["callee:009aece8:8"]]
+ 009ba91c ["INT_ADD", "register:40f0:8", ["const:9ba91c:8", "const:4:8"]]
+ 009ba91c ["CALL", null, ["callee:009aece8:8"]]
- 009ba5b4 bytes f3d0ff97
+ 009ba91c bytes f3d0ff97
- 009ba5d4 ["INT_ADD", "register:40f0:8", ["const:9ba5d4:8", "const:4:8"]]
- 009ba5d4 ["CALL", null, ["callee:008b8d34:8"]]
+ 009ba93c ["INT_ADD", "register:40f0:8", ["const:9ba93c:8", "const:4:8"]]
+ 009ba93c ["CALL", null, ["callee:008b8d34:8"]]
- 009ba5d4 bytes fef8fb97
+ 009ba93c bytes fef8fb97
- 009ba5e8 ["INT_ADD", "register:40f0:8", ["const:9ba5e8:8", "const:4:8"]]
- 009ba5e8 ["CALL", null, ["callee:008b82ac:8"]]
+ 009ba950 ["INT_ADD", "register:40f0:8", ["const:9ba950:8", "const:4:8"]]
+ 009ba950 ["CALL", null, ["callee:008b82ac:8"]]
- 009ba5e8 bytes 57f6fb97
+ 009ba950 bytes 57f6fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3479c73e38dda865e49772ef9db0e297"></a>

### [`009ba6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009ba6e4.md) → [`009baa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009baa4c.md) FUN_009baa4c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 2件 [`009aeb68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aeb68.md) [`00accf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00acc/00accf90.md)
- 新版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 2件 [`009aeed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aeed0.md) [`00acd214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd214.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ba708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009ba6e4.md#insn-009ba708) · [`009ba71c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009ba6e4.md#insn-009ba71c)
- 新版 [`009baa70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009baa4c.md#insn-009baa70) · [`009baa84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009baa4c.md#insn-009baa84)

~~~diff
- 009ba708 ["INT_ADD", "register:40f0:8", ["const:9ba708:8", "const:4:8"]]
- 009ba708 ["CALL", null, ["callee:009aeed0:8"]]
+ 009baa70 ["INT_ADD", "register:40f0:8", ["const:9baa70:8", "const:4:8"]]
+ 009baa70 ["CALL", null, ["callee:009aeed0:8"]]
- 009ba708 bytes 18d1ff97
+ 009baa70 bytes 18d1ff97
- 009ba71c ["INT_ADD", "register:40f0:8", ["const:9ba71c:8", "const:4:8"]]
- 009ba71c ["CALL", null, ["callee:00acd214:8"]]
+ 009baa84 ["INT_ADD", "register:40f0:8", ["const:9baa84:8", "const:4:8"]]
+ 009baa84 ["CALL", null, ["callee:00acd214:8"]]
- 009ba71c bytes 1d4a0494
+ 009baa84 bytes e4490494
~~~


<a id="compare-46e7161bf6cf30809fab484f4dc34787"></a>

### [`009bae00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009bae00.md) → [`009bb168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb168.md) FUN_009bb168

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ba740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009ba740.md) · 呼出先 6件 [`004692ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004692ac.md) [`004692e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004692e8.md) [`0046b26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046b/0046b26c.md) [`0046ddbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046ddbc.md) [`0048a2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048a2ac.md)
- 新版 呼出元 1件 [`009baaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009baaa8.md) · 呼出先 6件 [`004692bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692bc.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`0046b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046b/0046b27c.md) [`0046ddcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046ddcc.md) [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009bae58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009bae00.md#insn-009bae58) · [`009baea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009bae00.md#insn-009baea4) · [`009baeb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ba/009bae00.md#insn-009baeb4)
- 新版 [`009bb1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb168.md#insn-009bb1c0) · [`009bb20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb168.md#insn-009bb20c) · [`009bb21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb168.md#insn-009bb21c)

~~~diff
- 009bae58 ["INT_ADD", "register:40f0:8", ["const:9bae58:8", "const:4:8"]]
- 009bae58 ["CALL", null, ["callee:004692f8:8"]]
+ 009bb1c0 ["INT_ADD", "register:40f0:8", ["const:9bb1c0:8", "const:4:8"]]
+ 009bb1c0 ["CALL", null, ["callee:004692f8:8"]]
- 009bae58 bytes 24b9ea97
+ 009bb1c0 bytes 4eb8ea97
- 009baea4 ["INT_ADD", "register:40f0:8", ["const:9baea4:8", "const:4:8"]]
- 009baea4 ["CALL", null, ["callee:0048a2bc:8"]]
+ 009bb20c ["INT_ADD", "register:40f0:8", ["const:9bb20c:8", "const:4:8"]]
+ 009bb20c ["CALL", null, ["callee:0048a2bc:8"]]
- 009baea4 bytes 023deb97
+ 009bb20c bytes 2c3ceb97
- 009baeb4 ["INT_ADD", "register:40f0:8", ["const:9baeb4:8", "const:4:8"]]
- 009baeb4 ["CALL", null, ["callee:0048a2bc:8"]]
+ 009bb21c ["INT_ADD", "register:40f0:8", ["const:9bb21c:8", "const:4:8"]]
+ 009bb21c ["CALL", null, ["callee:0048a2bc:8"]]
- 009baeb4 bytes fe3ceb97
+ 009bb21c bytes 283ceb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bac5207928a792a5c10cf8a9d81cb1eb"></a>

### [`009bb03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bb/009bb03c.md) → [`009bb3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb3a4.md) FUN_009bb3a4

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 1件 [`009aeb68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aeb68.md)
- 新版 呼出元 2件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 1件 [`009aeed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aeed0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009bb050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bb/009bb03c.md#insn-009bb050)
- 新版 [`009bb3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb3a4.md#insn-009bb3b8)

~~~diff
- 009bb050 ["INT_ADD", "register:40f0:8", ["const:9bb050:8", "const:4:8"]]
- 009bb050 ["CALL", null, ["callee:009aeed0:8"]]
+ 009bb3b8 ["INT_ADD", "register:40f0:8", ["const:9bb3b8:8", "const:4:8"]]
+ 009bb3b8 ["CALL", null, ["callee:009aeed0:8"]]
- 009bb050 bytes c6ceff97
+ 009bb3b8 bytes c6ceff97
~~~


<a id="compare-2cdc4b2c502f840e3a57107e095b3acc"></a>

### [`009bb1c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bb/009bb1c4.md) → [`009bb52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb52c.md) FUN_009bb52c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`009b9b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b9b50.md) [`00aa0a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aa0/00aa0a88.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00636b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636b3c.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`009b9eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9eb8.md) [`00aa0d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0d0c.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00636b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636b4c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009bb230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bb/009bb1c4.md#insn-009bb230) · [`009bb25c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bb/009bb1c4.md#insn-009bb25c) · [`009bb2bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bb/009bb1c4.md#insn-009bb2bc)
- 新版 [`009bb598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb52c.md#insn-009bb598) · [`009bb5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb52c.md#insn-009bb5c4) · [`009bb624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bb52c.md#insn-009bb624)

~~~diff
- 009bb230 ["INT_ADD", "register:40f0:8", ["const:9bb230:8", "const:4:8"]]
- 009bb230 ["CALL", null, ["callee:00c591c0:8"]]
+ 009bb598 ["INT_ADD", "register:40f0:8", ["const:9bb598:8", "const:4:8"]]
+ 009bb598 ["CALL", null, ["callee:00c591c0:8"]]
- 009bb230 bytes 40770a94
+ 009bb598 bytes 0a770a94
- 009bb25c ["INT_ADD", "register:40f0:8", ["const:9bb25c:8", "const:4:8"]]
- 009bb25c ["CALL", null, ["callee:00c54ff0:8"]]
+ 009bb5c4 ["INT_ADD", "register:40f0:8", ["const:9bb5c4:8", "const:4:8"]]
+ 009bb5c4 ["CALL", null, ["callee:00c54ff0:8"]]
- 009bb25c bytes c1660a94
+ 009bb5c4 bytes 8b660a94
- 009bb2bc ["INT_ADD", "register:40f0:8", ["const:9bb2bc:8", "const:4:8"]]
- 009bb2bc ["CALL", null, ["callee:00c55020:8"]]
+ 009bb624 ["INT_ADD", "register:40f0:8", ["const:9bb624:8", "const:4:8"]]
+ 009bb624 ["CALL", null, ["callee:00c55020:8"]]
- 009bb2bc bytes b5660a94
+ 009bb624 bytes 7f660a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e34517eae34009978b32f25144e482bf"></a>

### [`009bdd58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bd/009bdd58.md) → [`009be0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009be0c0.md) FUN_009be0c0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`009beb38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009be/009beb38.md) [`009bec80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009be/009bec80.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`009beea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009beea0.md) [`009befe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009befe8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009bdd7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bd/009bdd58.md#insn-009bdd7c) · [`009bdd90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bd/009bdd58.md#insn-009bdd90) · [`009bdd98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bd/009bdd58.md#insn-009bdd98)
- 新版 [`009be0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009be0c0.md#insn-009be0e4) · [`009be0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009be0c0.md#insn-009be0f8) · [`009be100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009be0c0.md#insn-009be100)

~~~diff
- 009bdd7c ["INT_ADD", "register:40f0:8", ["const:9bdd7c:8", "const:4:8"]]
- 009bdd7c ["CALL", null, ["callee:00c55020:8"]]
+ 009be0e4 ["INT_ADD", "register:40f0:8", ["const:9be0e4:8", "const:4:8"]]
+ 009be0e4 ["CALL", null, ["callee:00c55020:8"]]
- 009bdd7c bytes 055c0a94
+ 009be0e4 bytes cf5b0a94
- 009bdd90 ["COPY", "register:0:8", ["register:4040:8"]]
- 009bdd90 ["INT_ADD", "register:40f0:8", ["const:9bdd90:8", "const:4:8"]]
- 009bdd90 ["CALLIND", null, ["register:0:8"]]
+ 009be0f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009be0f8 ["INT_ADD", "register:40f0:8", ["const:9be0f8:8", "const:4:8"]]
+ 009be0f8 ["CALLIND", null, ["register:0:8"]]
- 009bdd90 bytes 00013fd6
+ 009be0f8 bytes 00013fd6
- 009bdd98 ["INT_ADD", "register:40f0:8", ["const:9bdd98:8", "const:4:8"]]
- 009bdd98 ["CALL", null, ["callee:00c591b0:8"]]
+ 009be100 ["INT_ADD", "register:40f0:8", ["const:9be100:8", "const:4:8"]]
+ 009be100 ["CALL", null, ["callee:00c591b0:8"]]
- 009bdd98 bytes 626c0a94
+ 009be100 bytes 2c6c0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b76ed0b5309645061fe28c059fc5614"></a>

### [`009bec80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009be/009bec80.md) → [`009befe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009befe8.md) FUN_009befe8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009bf7fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bf/009bf7fc.md) · 呼出先 5件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`009bdd58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bd/009bdd58.md) [`00a842c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a84/00a842c4.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`009bfb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bf/009bfb64.md) · 呼出先 5件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`009be0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009be0c0.md) [`00a84548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a84/00a84548.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009becc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009be/009bec80.md#insn-009becc0) · [`009becf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009be/009bec80.md#insn-009becf8) · [`009bed0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009be/009bec80.md#insn-009bed0c)
- 新版 [`009bf028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009befe8.md#insn-009bf028) · [`009bf060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009befe8.md#insn-009bf060) · [`009bf074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009befe8.md#insn-009bf074)

~~~diff
- 009becc0 ["INT_ADD", "register:40f0:8", ["const:9becc0:8", "const:4:8"]]
- 009becc0 ["CALL", null, ["callee:009be0c0:8"]]
+ 009bf028 ["INT_ADD", "register:40f0:8", ["const:9bf028:8", "const:4:8"]]
+ 009bf028 ["CALL", null, ["callee:009be0c0:8"]]
- 009becc0 bytes 26fcff97
+ 009bf028 bytes 26fcff97
- 009becf8 ["INT_ADD", "register:40f0:8", ["const:9becf8:8", "const:4:8"]]
- 009becf8 ["CALL", null, ["callee:00c55020:8"]]
+ 009bf060 ["INT_ADD", "register:40f0:8", ["const:9bf060:8", "const:4:8"]]
+ 009bf060 ["CALL", null, ["callee:00c55020:8"]]
- 009becf8 bytes 26580a94
+ 009bf060 bytes f0570a94
- 009bed0c ["COPY", "register:0:8", ["register:4040:8"]]
- 009bed0c ["INT_ADD", "register:40f0:8", ["const:9bed0c:8", "const:4:8"]]
- 009bed0c ["CALLIND", null, ["register:0:8"]]
+ 009bf074 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009bf074 ["INT_ADD", "register:40f0:8", ["const:9bf074:8", "const:4:8"]]
+ 009bf074 ["CALLIND", null, ["register:0:8"]]
- 009bed0c bytes 00013fd6
+ 009bf074 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6173ceca426203295108a549f9787b9f"></a>

### [`009bf2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bf/009bf2e0.md) → [`009bf648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bf/009bf648.md) FUN_009bf648

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009bfdcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bf/009bfdcc.md) · 呼出先 7件 [`00467bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467bc0.md) [`00467e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e8c.md) [`00468b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/00468b64.md) [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`0048ae90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048ae90.md)
- 新版 呼出元 1件 [`009c0134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c0/009c0134.md) · 呼出先 7件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`00468b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468b74.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0048aea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aea0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009bf328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bf/009bf2e0.md#insn-009bf328) · [`009bf37c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bf/009bf2e0.md#insn-009bf37c) · [`009bf390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bf/009bf2e0.md#insn-009bf390)
- 新版 [`009bf690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bf/009bf648.md#insn-009bf690) · [`009bf6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bf/009bf648.md#insn-009bf6e4) · [`009bf6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bf/009bf648.md#insn-009bf6f8)

~~~diff
- 009bf328 ["INT_ADD", "register:40f0:8", ["const:9bf328:8", "const:4:8"]]
- 009bf328 ["CALL", null, ["callee:009be5c8:8"]]
+ 009bf690 ["INT_ADD", "register:40f0:8", ["const:9bf690:8", "const:4:8"]]
+ 009bf690 ["CALL", null, ["callee:009be5c8:8"]]
- 009bf328 bytes cefbff97
+ 009bf690 bytes cefbff97
- 009bf37c ["INT_ADD", "register:40f0:8", ["const:9bf37c:8", "const:4:8"]]
- 009bf37c ["CALL", null, ["callee:00467bd0:8"]]
+ 009bf6e4 ["INT_ADD", "register:40f0:8", ["const:9bf6e4:8", "const:4:8"]]
+ 009bf6e4 ["CALL", null, ["callee:00467bd0:8"]]
- 009bf37c bytes 11a2ea97
+ 009bf6e4 bytes 3ba1ea97
- 009bf390 ["INT_ADD", "register:40f0:8", ["const:9bf390:8", "const:4:8"]]
- 009bf390 ["CALL", null, ["callee:00467e9c:8"]]
+ 009bf6f8 ["INT_ADD", "register:40f0:8", ["const:9bf6f8:8", "const:4:8"]]
+ 009bf6f8 ["CALL", null, ["callee:00467e9c:8"]]
- 009bf390 bytes bfa2ea97
+ 009bf6f8 bytes e9a1ea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-daddb2009e82d9559d1e6c38f85aa8ef"></a>

### [`009c0214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c0/009c0214.md) → [`009c057c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c0/009c057c.md) FUN_009c057c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009bde80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009bd/009bde80.md) · 呼出先 8件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00461d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461d78.md) [`00461d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461d8c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009be1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009be1e8.md) · 呼出先 8件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00461d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461d88.md) [`00461d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461d9c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c02a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c0/009c0214.md#insn-009c02a4) · [`009c02e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c0/009c0214.md#insn-009c02e8) · [`009c0374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c0/009c0214.md#insn-009c0374)
- 新版 [`009c060c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c0/009c057c.md#insn-009c060c) · [`009c0650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c0/009c057c.md#insn-009c0650) · [`009c06dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c0/009c057c.md#insn-009c06dc)

~~~diff
- 009c02a4 ["INT_ADD", "register:40f0:8", ["const:9c02a4:8", "const:4:8"]]
- 009c02a4 ["CALL", null, ["callee:00c591e0:8"]]
+ 009c060c ["INT_ADD", "register:40f0:8", ["const:9c060c:8", "const:4:8"]]
+ 009c060c ["CALL", null, ["callee:00c591e0:8"]]
- 009c02a4 bytes 2b630a94
+ 009c060c bytes f5620a94
- 009c02e8 ["INT_ADD", "register:40f0:8", ["const:9c02e8:8", "const:4:8"]]
- 009c02e8 ["CALL", null, ["callee:00c59760:8"]]
+ 009c0650 ["INT_ADD", "register:40f0:8", ["const:9c0650:8", "const:4:8"]]
+ 009c0650 ["CALL", null, ["callee:00c59760:8"]]
- 009c02e8 bytes 7a640a94
+ 009c0650 bytes 44640a94
- 009c0374 ["INT_ADD", "register:40f0:8", ["const:9c0374:8", "const:4:8"]]
- 009c0374 ["CALL", null, ["callee:0043be90:8"]]
+ 009c06dc ["INT_ADD", "register:40f0:8", ["const:9c06dc:8", "const:4:8"]]
+ 009c06dc ["CALL", null, ["callee:0043be90:8"]]
- 009c0374 bytes c3eee997
+ 009c06dc bytes edede997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdb0b96db5139cc910a051fc7d9be02d"></a>

### [`009c1d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1d78.md) → [`009c20e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c20e0.md) FUN_009c20e0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009c158c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c158c.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009c1f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1f00.md) [`009c2038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c2/009c2038.md) [`009c204c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c2/009c204c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009c18f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c1/009c18f4.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009c2268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c2268.md) [`009c23a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c23a0.md) [`009c23b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c23b4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c1e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1d78.md#insn-009c1e18) · [`009c1e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1d78.md#insn-009c1e40) · [`009c1e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1d78.md#insn-009c1e64)
- 新版 [`009c2180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c20e0.md#insn-009c2180) · [`009c21a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c20e0.md#insn-009c21a8) · [`009c21cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c20e0.md#insn-009c21cc)

~~~diff
- 009c1e18 ["INT_ADD", "register:40f0:8", ["const:9c1e18:8", "const:4:8"]]
- 009c1e18 ["CALL", null, ["callee:00c591c0:8"]]
+ 009c2180 ["INT_ADD", "register:40f0:8", ["const:9c2180:8", "const:4:8"]]
+ 009c2180 ["CALL", null, ["callee:00c591c0:8"]]
- 009c1e18 bytes 465c0a94
+ 009c2180 bytes 105c0a94
- 009c1e40 ["INT_ADD", "register:40f0:8", ["const:9c1e40:8", "const:4:8"]]
- 009c1e40 ["CALL", null, ["callee:009c2268:8"]]
+ 009c21a8 ["INT_ADD", "register:40f0:8", ["const:9c21a8:8", "const:4:8"]]
+ 009c21a8 ["CALL", null, ["callee:009c2268:8"]]
- 009c1e40 bytes 30000094
+ 009c21a8 bytes 30000094
- 009c1e64 ["INT_ADD", "register:40f0:8", ["const:9c1e64:8", "const:4:8"]]
- 009c1e64 ["CALL", null, ["callee:009c23b4:8"]]
+ 009c21cc ["INT_ADD", "register:40f0:8", ["const:9c21cc:8", "const:4:8"]]
+ 009c21cc ["CALL", null, ["callee:009c23b4:8"]]
- 009c1e64 bytes 7a000094
+ 009c21cc bytes 7a000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b36387c468d0133b4ae7451f60e47e0d"></a>

### [`009c1f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1f00.md) → [`009c2268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c2268.md) FUN_009c2268

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009c158c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c158c.md) [`009c1d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1d78.md) · 呼出先 3件 [`00461a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461a30.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 2件 [`009c18f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c1/009c18f4.md) [`009c20e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c20e0.md) · 呼出先 3件 [`00461a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461a40.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c1f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1f00.md#insn-009c1f28) · [`009c1f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1f00.md#insn-009c1f40) · [`009c1f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1f00.md#insn-009c1f58)
- 新版 [`009c2290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c2268.md#insn-009c2290) · [`009c22a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c2268.md#insn-009c22a8) · [`009c22c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c2268.md#insn-009c22c0)

~~~diff
- 009c1f28 ["INT_ADD", "register:40f0:8", ["const:9c1f28:8", "const:4:8"]]
- 009c1f28 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009c2290 ["INT_ADD", "register:40f0:8", ["const:9c2290:8", "const:4:8"]]
+ 009c2290 ["CALL", null, ["callee:00c54ff0:8"]]
- 009c1f28 bytes 8e4b0a94
+ 009c2290 bytes 584b0a94
- 009c1f40 ["INT_ADD", "register:40f0:8", ["const:9c1f40:8", "const:4:8"]]
- 009c1f40 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009c22a8 ["INT_ADD", "register:40f0:8", ["const:9c22a8:8", "const:4:8"]]
+ 009c22a8 ["CALL", null, ["callee:00c54ff0:8"]]
- 009c1f40 bytes 884b0a94
+ 009c22a8 bytes 524b0a94
- 009c1f58 ["INT_ADD", "register:40f0:8", ["const:9c1f58:8", "const:4:8"]]
- 009c1f58 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009c22c0 ["INT_ADD", "register:40f0:8", ["const:9c22c0:8", "const:4:8"]]
+ 009c22c0 ["CALL", null, ["callee:00c54ff0:8"]]
- 009c1f58 bytes 824b0a94
+ 009c22c0 bytes 4c4b0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e65663cf7bb85542df74d49755a74aed"></a>

### [`009c1fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1fe4.md) → [`009c234c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c234c.md) FUN_009c234c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086a7cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086a7cc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086ab34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086ab34.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c2008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1fe4.md#insn-009c2008)
- 新版 [`009c2370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c234c.md#insn-009c2370)

~~~diff
- 009c2008 ["INT_ADD", "register:40f0:8", ["const:9c2008:8", "const:4:8"]]
- 009c2008 ["CALL", null, ["callee:0086ab34:8"]]
+ 009c2370 ["INT_ADD", "register:40f0:8", ["const:9c2370:8", "const:4:8"]]
+ 009c2370 ["CALL", null, ["callee:0086ab34:8"]]
- 009c2008 bytes f1a1fa97
+ 009c2370 bytes f1a1fa97
~~~


<a id="compare-30447401b8f33b20e749f980263cc029"></a>

### [`009c204c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c2/009c204c.md) → [`009c23b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c23b4.md) FUN_009c23b4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009c1d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c1/009c1d78.md) · 呼出先 2件 [`0086a7cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086a7cc.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`009c20e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c20e0.md) · 呼出先 2件 [`0086ab34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086ab34.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c2134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c2/009c204c.md#insn-009c2134) · [`009c2150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c2/009c204c.md#insn-009c2150)
- 新版 [`009c249c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c23b4.md#insn-009c249c) · [`009c24b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c23b4.md#insn-009c24b8)

~~~diff
- 009c2134 ["INT_ADD", "register:40f0:8", ["const:9c2134:8", "const:4:8"]]
- 009c2134 ["CALL", null, ["callee:00c59330:8"]]
+ 009c249c ["INT_ADD", "register:40f0:8", ["const:9c249c:8", "const:4:8"]]
+ 009c249c ["CALL", null, ["callee:00c59330:8"]]
- 009c2134 bytes db5b0a94
+ 009c249c bytes a55b0a94
- 009c2150 ["INT_ADD", "register:40f0:8", ["const:9c2150:8", "const:4:8"]]
- 009c2150 ["CALL", null, ["callee:0086ab34:8"]]
+ 009c24b8 ["INT_ADD", "register:40f0:8", ["const:9c24b8:8", "const:4:8"]]
+ 009c24b8 ["CALL", null, ["callee:0086ab34:8"]]
- 009c2150 bytes 9fa1fa97
+ 009c24b8 bytes 9fa1fa97
~~~


<a id="compare-53d796e287905950538ac9c33cda9c5b"></a>

### [`009c2518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c2/009c2518.md) → [`009c2880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c2880.md) FUN_009c2880

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008ba294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba294.md) [`008ba29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba29c.md) [`00a845ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a84/00a845ec.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba5fc.md) [`008ba604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba604.md) [`00a84870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a84/00a84870.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c252c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c2/009c2518.md#insn-009c252c) · [`009c2534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c2/009c2518.md#insn-009c2534) · [`009c257c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c2/009c2518.md#insn-009c257c)
- 新版 [`009c2894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c2880.md#insn-009c2894) · [`009c289c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c2880.md#insn-009c289c) · [`009c28e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c2/009c2880.md#insn-009c28e4)

~~~diff
- 009c252c ["INT_ADD", "register:40f0:8", ["const:9c252c:8", "const:4:8"]]
- 009c252c ["CALL", null, ["callee:008ba5fc:8"]]
+ 009c2894 ["INT_ADD", "register:40f0:8", ["const:9c2894:8", "const:4:8"]]
+ 009c2894 ["CALL", null, ["callee:008ba5fc:8"]]
- 009c252c bytes 5adffb97
+ 009c2894 bytes 5adffb97
- 009c2534 ["INT_ADD", "register:40f0:8", ["const:9c2534:8", "const:4:8"]]
- 009c2534 ["CALL", null, ["callee:00852654:8"]]
+ 009c289c ["INT_ADD", "register:40f0:8", ["const:9c289c:8", "const:4:8"]]
+ 009c289c ["CALL", null, ["callee:00852654:8"]]
- 009c2534 bytes f23ffa97
+ 009c289c bytes 6e3ffa97
- 009c257c ["INT_ADD", "register:40f0:8", ["const:9c257c:8", "const:4:8"]]
- 009c257c ["CALL", null, ["callee:00852654:8"]]
+ 009c28e4 ["INT_ADD", "register:40f0:8", ["const:9c28e4:8", "const:4:8"]]
+ 009c28e4 ["CALL", null, ["callee:00852654:8"]]
- 009c257c bytes e03ffa97
+ 009c28e4 bytes 5c3ffa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c933afe9b35eed06c04319e95253581"></a>

### [`009c371c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c3/009c371c.md) → [`009c3a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c3/009c3a84.md) FUN_009c3a84

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`009c3628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c3/009c3628.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`009c3990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c3/009c3990.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c372c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c3/009c371c.md#insn-009c372c)
- 新版 [`009c3a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c3/009c3a84.md#insn-009c3a94)

~~~diff
- 009c372c ["INT_ADD", "register:40f0:8", ["const:9c372c:8", "const:4:8"]]
- 009c372c ["CALL", null, ["callee:009c3990:8"]]
+ 009c3a94 ["INT_ADD", "register:40f0:8", ["const:9c3a94:8", "const:4:8"]]
+ 009c3a94 ["CALL", null, ["callee:009c3990:8"]]
- 009c372c bytes bfffff97
+ 009c3a94 bytes bfffff97
~~~


<a id="compare-eb2f972fb402ab9b1b7f40ca7d6383d7"></a>

### [`009c4350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c4/009c4350.md) → [`009c46b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c46b8.md) FUN_009c46b8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) · 呼出先 3件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`0086b88c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086b/0086b88c.md) [`0086cb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086c/0086cb58.md)
- 新版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`0086bbf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bbf4.md) [`0086cec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c4388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c4/009c4350.md#insn-009c4388) · [`009c43a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c4/009c4350.md#insn-009c43a4) · [`009c43bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c4/009c4350.md#insn-009c43bc)
- 新版 [`009c46f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c46b8.md#insn-009c46f0) · [`009c470c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c46b8.md#insn-009c470c) · [`009c4724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c46b8.md#insn-009c4724)

~~~diff
- 009c4388 ["INT_ADD", "register:40f0:8", ["const:9c4388:8", "const:4:8"]]
- 009c4388 ["CALL", null, ["callee:005c1b9c:8"]]
+ 009c46f0 ["INT_ADD", "register:40f0:8", ["const:9c46f0:8", "const:4:8"]]
+ 009c46f0 ["CALL", null, ["callee:005c1b9c:8"]]
- 009c4388 bytes 01f6ef97
+ 009c46f0 bytes 2bf5ef97
- 009c43a4 ["INT_ADD", "register:40f0:8", ["const:9c43a4:8", "const:4:8"]]
- 009c43a4 ["CALL", null, ["callee:0086cec0:8"]]
+ 009c470c ["INT_ADD", "register:40f0:8", ["const:9c470c:8", "const:4:8"]]
+ 009c470c ["CALL", null, ["callee:0086cec0:8"]]
- 009c43a4 bytes eda1fa97
+ 009c470c bytes eda1fa97
- 009c43bc ["INT_ADD", "register:40f0:8", ["const:9c43bc:8", "const:4:8"]]
- 009c43bc ["CALL", null, ["callee:0086bbf4:8"]]
+ 009c4724 ["INT_ADD", "register:40f0:8", ["const:9c4724:8", "const:4:8"]]
+ 009c4724 ["CALL", null, ["callee:0086bbf4:8"]]
- 009c43bc bytes 349dfa97
+ 009c4724 bytes 349dfa97
~~~


<a id="compare-b803c09a0aa1e0ed4aa9c6f335e8c3d5"></a>

### [`009c8784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8784.md) → [`009c8aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c8/009c8aec.md) FUN_009c8aec

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00986418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00986/00986418.md) [`009a4200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4200.md) · 呼出先 1件 [`009c87cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c87cc.md)
- 新版 呼出元 2件 [`00986780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00986/00986780.md) [`009a4568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4568.md) · 呼出先 1件 [`009c8b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c8/009c8b34.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c879c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8784.md#insn-009c879c)
- 新版 [`009c8b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c8/009c8aec.md#insn-009c8b04)

~~~diff
- 009c879c ["INT_ADD", "register:40f0:8", ["const:9c879c:8", "const:4:8"]]
- 009c879c ["CALL", null, ["callee:009c8b34:8"]]
+ 009c8b04 ["INT_ADD", "register:40f0:8", ["const:9c8b04:8", "const:4:8"]]
+ 009c8b04 ["CALL", null, ["callee:009c8b34:8"]]
- 009c879c bytes 0c000094
+ 009c8b04 bytes 0c000094
~~~


<a id="compare-67f3230b50464b32c60ff7c45697a50b"></a>

### [`009c8ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8ba8.md) → [`009c8f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c8/009c8f10.md) FUN_009c8f10

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0099791c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00997/0099791c.md) [`0099803c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00998/0099803c.md) [`0099ca70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0099c/0099ca70.md) [`009c87cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c87cc.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 4件 [`00997c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00997/00997c84.md) [`009983a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00998/009983a4.md) [`0099cdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0099c/0099cdd8.md) [`009c8b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c8/009c8b34.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c8c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8ba8.md#insn-009c8c54) · [`009c8c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8ba8.md#insn-009c8c90)
- 新版 [`009c8fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c8/009c8f10.md#insn-009c8fbc) · [`009c8ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c8/009c8f10.md#insn-009c8ff8)

~~~diff
- 009c8c54 ["INT_ADD", "register:40f0:8", ["const:9c8c54:8", "const:4:8"]]
- 009c8c54 ["CALL", null, ["callee:00c591c0:8"]]
+ 009c8fbc ["INT_ADD", "register:40f0:8", ["const:9c8fbc:8", "const:4:8"]]
+ 009c8fbc ["CALL", null, ["callee:00c591c0:8"]]
- 009c8c54 bytes b7400a94
+ 009c8fbc bytes 81400a94
- 009c8c90 ["INT_ADD", "register:40f0:8", ["const:9c8c90:8", "const:4:8"]]
- 009c8c90 ["CALL", null, ["callee:0043bf14:8"]]
+ 009c8ff8 ["INT_ADD", "register:40f0:8", ["const:9c8ff8:8", "const:4:8"]]
+ 009c8ff8 ["CALL", null, ["callee:0043bf14:8"]]
- 009c8c90 bytes 9dcce997
+ 009c8ff8 bytes c7cbe997
~~~


<a id="compare-9888dcbf74e0b00831b523aa0e527700"></a>

### [`009c8cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8cb0.md) → [`009c9018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9018.md) FUN_009c9018

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00986418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00986/00986418.md) [`009a3e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a3/009a3e0c.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`00986780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00986/00986780.md) [`009a4174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4174.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c8d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8cb0.md#insn-009c8d5c) · [`009c8d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8cb0.md#insn-009c8d9c)
- 新版 [`009c90c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9018.md#insn-009c90c4) · [`009c9104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9018.md#insn-009c9104)

~~~diff
- 009c8d5c ["INT_ADD", "register:40f0:8", ["const:9c8d5c:8", "const:4:8"]]
- 009c8d5c ["CALL", null, ["callee:00c591c0:8"]]
+ 009c90c4 ["INT_ADD", "register:40f0:8", ["const:9c90c4:8", "const:4:8"]]
+ 009c90c4 ["CALL", null, ["callee:00c591c0:8"]]
- 009c8d5c bytes 75400a94
+ 009c90c4 bytes 3f400a94
- 009c8d9c ["INT_ADD", "register:40f0:8", ["const:9c8d9c:8", "const:4:8"]]
- 009c8d9c ["CALL", null, ["callee:0043bf14:8"]]
+ 009c9104 ["INT_ADD", "register:40f0:8", ["const:9c9104:8", "const:4:8"]]
+ 009c9104 ["CALL", null, ["callee:0043bf14:8"]]
- 009c8d9c bytes 5acce997
+ 009c9104 bytes 84cbe997
~~~


<a id="compare-c6875843d333ca2765c7eb9db748ef8b"></a>

### [`009c8dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8dbc.md) → [`009c9124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9124.md) FUN_009c9124

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 13件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00480478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480478.md) [`004804d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/004804d8.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 13件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c8df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8dbc.md#insn-009c8df0) · [`009c8e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8dbc.md#insn-009c8e20) · [`009c8e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8dbc.md#insn-009c8e74)
- 新版 [`009c9158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9124.md#insn-009c9158) · [`009c9188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9124.md#insn-009c9188) · [`009c91dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9124.md#insn-009c91dc)

~~~diff
- 009c8df0 ["INT_ADD", "register:40f0:8", ["const:9c8df0:8", "const:4:8"]]
- 009c8df0 ["CALL", null, ["callee:004804e8:8"]]
+ 009c9158 ["INT_ADD", "register:40f0:8", ["const:9c9158:8", "const:4:8"]]
+ 009c9158 ["CALL", null, ["callee:004804e8:8"]]
- 009c8df0 bytes baddea97
+ 009c9158 bytes e4dcea97
- 009c8e20 ["INT_ADD", "register:40f0:8", ["const:9c8e20:8", "const:4:8"]]
- 009c8e20 ["CALL", null, ["callee:004804e8:8"]]
+ 009c9188 ["INT_ADD", "register:40f0:8", ["const:9c9188:8", "const:4:8"]]
+ 009c9188 ["CALL", null, ["callee:004804e8:8"]]
- 009c8e20 bytes aeddea97
+ 009c9188 bytes d8dcea97
- 009c8e74 ["INT_ADD", "register:40f0:8", ["const:9c8e74:8", "const:4:8"]]
- 009c8e74 ["CALL", null, ["callee:00c591c0:8"]]
+ 009c91dc ["INT_ADD", "register:40f0:8", ["const:9c91dc:8", "const:4:8"]]
+ 009c91dc ["CALL", null, ["callee:00c591c0:8"]]
- 009c8e74 bytes 2f400a94
+ 009c91dc bytes f93f0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07de43b9bf3b26f279f99d37667acb07"></a>

### [`009c9860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c9/009c9860.md) → [`009c9bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9bc8.md) FUN_009c9bc8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 3件 [`00480e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480e98.md) [`00480ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480ef0.md) [`00480f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480f48.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 3件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c9890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c9/009c9860.md#insn-009c9890) · [`009c98a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c9/009c9860.md#insn-009c98a8) · [`009c98c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c9/009c9860.md#insn-009c98c4)
- 新版 [`009c9bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9bc8.md#insn-009c9bf8) · [`009c9c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9bc8.md#insn-009c9c10) · [`009c9c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9bc8.md#insn-009c9c2c)

~~~diff
- 009c9890 ["INT_ADD", "register:40f0:8", ["const:9c9890:8", "const:4:8"]]
- 009c9890 ["CALL", null, ["callee:00480f00:8"]]
+ 009c9bf8 ["INT_ADD", "register:40f0:8", ["const:9c9bf8:8", "const:4:8"]]
+ 009c9bf8 ["CALL", null, ["callee:00480f00:8"]]
- 009c9890 bytes 98ddea97
+ 009c9bf8 bytes c2dcea97
- 009c98a8 ["INT_ADD", "register:40f0:8", ["const:9c98a8:8", "const:4:8"]]
- 009c98a8 ["CALL", null, ["callee:00480f00:8"]]
+ 009c9c10 ["INT_ADD", "register:40f0:8", ["const:9c9c10:8", "const:4:8"]]
+ 009c9c10 ["CALL", null, ["callee:00480f00:8"]]
- 009c98a8 bytes 92ddea97
+ 009c9c10 bytes bcdcea97
- 009c98c4 ["INT_ADD", "register:40f0:8", ["const:9c98c4:8", "const:4:8"]]
- 009c98c4 ["CALL", null, ["callee:00480f00:8"]]
+ 009c9c2c ["INT_ADD", "register:40f0:8", ["const:9c9c2c:8", "const:4:8"]]
+ 009c9c2c ["CALL", null, ["callee:00480f00:8"]]
- 009c98c4 bytes 8bddea97
+ 009c9c2c bytes b5dcea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-579b93a1ce3097dd2e58c37cc67e2fd9"></a>

### [`009c9adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c9/009c9adc.md) → [`009c9e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9e44.md) FUN_009c9e44

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009c4a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c4/009c4a10.md) · 呼出先 2件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009c4d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c4d78.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009c9b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c9/009c9adc.md#insn-009c9b8c) · [`009c9b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c9/009c9adc.md#insn-009c9b9c) · [`009c9ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c9/009c9adc.md#insn-009c9ba4)
- 新版 [`009c9ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9e44.md#insn-009c9ef4) · [`009c9f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9e44.md#insn-009c9f04) · [`009c9f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9e44.md#insn-009c9f0c)

~~~diff
- 009c9b8c ["INT_ADD", "register:40f0:8", ["const:9c9b8c:8", "const:4:8"]]
- 009c9b8c ["CALL", null, ["callee:00494980:8"]]
+ 009c9ef4 ["INT_ADD", "register:40f0:8", ["const:9c9ef4:8", "const:4:8"]]
+ 009c9ef4 ["CALL", null, ["callee:00494980:8"]]
- 009c9b8c bytes 792beb97
+ 009c9ef4 bytes a32aeb97
- 009c9b9c ["INT_ADD", "register:40f0:8", ["const:9c9b9c:8", "const:4:8"]]
- 009c9b9c ["CALL", null, ["callee:00c591e0:8"]]
+ 009c9f04 ["INT_ADD", "register:40f0:8", ["const:9c9f04:8", "const:4:8"]]
+ 009c9f04 ["CALL", null, ["callee:00c591e0:8"]]
- 009c9b9c bytes ed3c0a94
+ 009c9f04 bytes b73c0a94
- 009c9ba4 ["INT_ADD", "register:40f0:8", ["const:9c9ba4:8", "const:4:8"]]
- 009c9ba4 ["CALL", null, ["callee:00c591e0:8"]]
+ 009c9f0c ["INT_ADD", "register:40f0:8", ["const:9c9f0c:8", "const:4:8"]]
+ 009c9f0c ["CALL", null, ["callee:00c591e0:8"]]
- 009c9ba4 bytes eb3c0a94
+ 009c9f0c bytes b53c0a94
~~~


<a id="compare-9d25ffb15ad493ff1dc75e419850c08f"></a>

### [`009cabb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009cabb8.md) → [`009caf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ca/009caf20.md) FUN_009caf20

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009c4a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c4/009c4a10.md) [`009cabb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009cabb8.md) [`009cb054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb054.md) · 呼出先 4件 [`009cabb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009cabb8.md) [`009caee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009caee0.md) [`009cb054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb054.md) [`009cb338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb338.md)
- 新版 呼出元 3件 [`009c4d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c4d78.md) [`009caf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ca/009caf20.md) [`009cb3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb3bc.md) · 呼出先 4件 [`009caf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ca/009caf20.md) [`009cb248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb248.md) [`009cb3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb3bc.md) [`009cb6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb6a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009cac0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009cabb8.md#insn-009cac0c) · [`009cac7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009cabb8.md#insn-009cac7c) · [`009caca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009cabb8.md#insn-009caca8)
- 新版 [`009caf74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ca/009caf20.md#insn-009caf74) · [`009cafe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ca/009caf20.md#insn-009cafe4) · [`009cb010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ca/009caf20.md#insn-009cb010)

~~~diff
- 009cac0c ["INT_ADD", "register:40f0:8", ["const:9cac0c:8", "const:4:8"]]
- 009cac0c ["CALL", null, ["callee:009cb248:8"]]
+ 009caf74 ["INT_ADD", "register:40f0:8", ["const:9caf74:8", "const:4:8"]]
+ 009caf74 ["CALL", null, ["callee:009cb248:8"]]
- 009cac0c bytes b5000094
+ 009caf74 bytes b5000094
- 009cac7c ["INT_ADD", "register:40f0:8", ["const:9cac7c:8", "const:4:8"]]
- 009cac7c ["CALL", null, ["callee:009cb248:8"]]
+ 009cafe4 ["INT_ADD", "register:40f0:8", ["const:9cafe4:8", "const:4:8"]]
+ 009cafe4 ["CALL", null, ["callee:009cb248:8"]]
- 009cac7c bytes 99000094
+ 009cafe4 bytes 99000094
- 009caca8 ["INT_ADD", "register:40f0:8", ["const:9caca8:8", "const:4:8"]]
- 009caca8 ["CALL", null, ["callee:009cb248:8"]]
+ 009cb010 ["INT_ADD", "register:40f0:8", ["const:9cb010:8", "const:4:8"]]
+ 009cb010 ["CALL", null, ["callee:009cb248:8"]]
- 009caca8 bytes 8e000094
+ 009cb010 bytes 8e000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c327c9058296dd2686535d70edeac430"></a>

### [`009caee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009caee0.md) → [`009cb248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb248.md) FUN_009cb248

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009cabb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009cabb8.md) [`009cb054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb054.md) [`009cb338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb338.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`009caf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ca/009caf20.md) [`009cb3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb3bc.md) [`009cb6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb6a0.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009caf54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009caee0.md#insn-009caf54) · [`009caf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009caee0.md#insn-009caf90) · [`009cafe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009caee0.md#insn-009cafe4)
- 新版 [`009cb2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb248.md#insn-009cb2bc) · [`009cb2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb248.md#insn-009cb2f8) · [`009cb34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb248.md#insn-009cb34c)

~~~diff
- 009caf54 ["INT_ADD", "register:40f0:8", ["const:9caf54:8", "const:4:8"]]
- 009caf54 ["CALL", null, ["callee:00c591c0:8"]]
+ 009cb2bc ["INT_ADD", "register:40f0:8", ["const:9cb2bc:8", "const:4:8"]]
+ 009cb2bc ["CALL", null, ["callee:00c591c0:8"]]
- 009caf54 bytes f7370a94
+ 009cb2bc bytes c1370a94
- 009caf90 ["INT_ADD", "register:40f0:8", ["const:9caf90:8", "const:4:8"]]
- 009caf90 ["CALL", null, ["callee:0043bf14:8"]]
+ 009cb2f8 ["INT_ADD", "register:40f0:8", ["const:9cb2f8:8", "const:4:8"]]
+ 009cb2f8 ["CALL", null, ["callee:0043bf14:8"]]
- 009caf90 bytes ddc3e997
+ 009cb2f8 bytes 07c3e997
- 009cafe4 ["INT_ADD", "register:40f0:8", ["const:9cafe4:8", "const:4:8"]]
- 009cafe4 ["CALL", null, ["callee:00c591c0:8"]]
+ 009cb34c ["INT_ADD", "register:40f0:8", ["const:9cb34c:8", "const:4:8"]]
+ 009cb34c ["CALL", null, ["callee:00c591c0:8"]]
- 009cafe4 bytes d3370a94
+ 009cb34c bytes 9d370a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77be54cab29ace5fa4180394bfa0350e"></a>

### [`009cb054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb054.md) → [`009cb3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb3bc.md) FUN_009cb3bc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009cabb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009cabb8.md) · 呼出先 2件 [`009cabb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009cabb8.md) [`009caee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009caee0.md)
- 新版 呼出元 1件 [`009caf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ca/009caf20.md) · 呼出先 2件 [`009caf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ca/009caf20.md) [`009cb248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb248.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009cb0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb054.md#insn-009cb0a0) · [`009cb130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb054.md#insn-009cb130) · [`009cb164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb054.md#insn-009cb164)
- 新版 [`009cb408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb3bc.md#insn-009cb408) · [`009cb498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb3bc.md#insn-009cb498) · [`009cb4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb3bc.md#insn-009cb4cc)

~~~diff
- 009cb0a0 ["INT_ADD", "register:40f0:8", ["const:9cb0a0:8", "const:4:8"]]
- 009cb0a0 ["CALL", null, ["callee:009cb248:8"]]
+ 009cb408 ["INT_ADD", "register:40f0:8", ["const:9cb408:8", "const:4:8"]]
+ 009cb408 ["CALL", null, ["callee:009cb248:8"]]
- 009cb0a0 bytes 90ffff97
+ 009cb408 bytes 90ffff97
- 009cb130 ["INT_ADD", "register:40f0:8", ["const:9cb130:8", "const:4:8"]]
- 009cb130 ["CALL", null, ["callee:009cb248:8"]]
+ 009cb498 ["INT_ADD", "register:40f0:8", ["const:9cb498:8", "const:4:8"]]
+ 009cb498 ["CALL", null, ["callee:009cb248:8"]]
- 009cb130 bytes 6cffff97
+ 009cb498 bytes 6cffff97
- 009cb164 ["INT_ADD", "register:40f0:8", ["const:9cb164:8", "const:4:8"]]
- 009cb164 ["CALL", null, ["callee:009cb248:8"]]
+ 009cb4cc ["INT_ADD", "register:40f0:8", ["const:9cb4cc:8", "const:4:8"]]
+ 009cb4cc ["CALL", null, ["callee:009cb248:8"]]
- 009cb164 bytes 5fffff97
+ 009cb4cc bytes 5fffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71a37e9c58294c86eefc5020259e45eb"></a>

### [`009cb338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb338.md) → [`009cb6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb6a0.md) FUN_009cb6a0

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009cabb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009cabb8.md) [`009cb338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb338.md) · 呼出先 4件 [`009caee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ca/009caee0.md) [`009cb338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb338.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 2件 [`009caf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ca/009caf20.md) [`009cb6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb6a0.md) · 呼出先 4件 [`009cb248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb248.md) [`009cb6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb6a0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009cb3b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb338.md#insn-009cb3b0) · [`009cb428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb338.md#insn-009cb428) · [`009cb520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb338.md#insn-009cb520)
- 新版 [`009cb718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb6a0.md#insn-009cb718) · [`009cb790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb6a0.md#insn-009cb790) · [`009cb888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cb6a0.md#insn-009cb888)

~~~diff
- 009cb3b0 ["INT_ADD", "register:40f0:8", ["const:9cb3b0:8", "const:4:8"]]
- 009cb3b0 ["CALL", null, ["callee:009cb248:8"]]
+ 009cb718 ["INT_ADD", "register:40f0:8", ["const:9cb718:8", "const:4:8"]]
+ 009cb718 ["CALL", null, ["callee:009cb248:8"]]
- 009cb3b0 bytes ccfeff97
+ 009cb718 bytes ccfeff97
- 009cb428 ["INT_ADD", "register:40f0:8", ["const:9cb428:8", "const:4:8"]]
- 009cb428 ["CALL", null, ["callee:009cb248:8"]]
+ 009cb790 ["INT_ADD", "register:40f0:8", ["const:9cb790:8", "const:4:8"]]
+ 009cb790 ["CALL", null, ["callee:009cb248:8"]]
- 009cb428 bytes aefeff97
+ 009cb790 bytes aefeff97
- 009cb520 ["INT_ADD", "register:40f0:8", ["const:9cb520:8", "const:4:8"]]
- 009cb520 ["CALL", null, ["callee:009cb248:8"]]
+ 009cb888 ["INT_ADD", "register:40f0:8", ["const:9cb888:8", "const:4:8"]]
+ 009cb888 ["CALL", null, ["callee:009cb248:8"]]
- 009cb520 bytes 70feff97
+ 009cb888 bytes 70feff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-697d745aa7cea5e79a99372fa0b5f84e"></a>

### [`009cb9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb9d0.md) → [`009cbd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cbd38.md) FUN_009cbd38

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009c7074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c7/009c7074.md) [`009cb9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb9d0.md) · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`009cb9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb9d0.md) [`009cc98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cc98c.md) [`009ccbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009ccbc0.md) [`009cce28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cce28.md)
- 新版 呼出元 2件 [`009c73dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c7/009c73dc.md) [`009cbd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cbd38.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`009cbd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cbd38.md) [`009cccf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cc/009cccf4.md) [`009ccf28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cc/009ccf28.md) [`009cd190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd190.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009cba84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb9d0.md#insn-009cba84) · [`009cbaac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb9d0.md#insn-009cbaac) · [`009cbac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb9d0.md#insn-009cbac0)
- 新版 [`009cbdec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cbd38.md#insn-009cbdec) · [`009cbe14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cbd38.md#insn-009cbe14) · [`009cbe28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cbd38.md#insn-009cbe28)

~~~diff
- 009cba84 ["INT_ADD", "register:40f0:8", ["const:9cba84:8", "const:4:8"]]
- 009cba84 ["CALL", null, ["callee:009ccf28:8"]]
+ 009cbdec ["INT_ADD", "register:40f0:8", ["const:9cbdec:8", "const:4:8"]]
+ 009cbdec ["CALL", null, ["callee:009ccf28:8"]]
- 009cba84 bytes 4f040094
+ 009cbdec bytes 4f040094
- 009cbaac ["INT_ADD", "register:40f0:8", ["const:9cbaac:8", "const:4:8"]]
- 009cbaac ["CALL", null, ["callee:009ccf28:8"]]
+ 009cbe14 ["INT_ADD", "register:40f0:8", ["const:9cbe14:8", "const:4:8"]]
+ 009cbe14 ["CALL", null, ["callee:009ccf28:8"]]
- 009cbaac bytes 45040094
+ 009cbe14 bytes 45040094
- 009cbac0 ["INT_ADD", "register:40f0:8", ["const:9cbac0:8", "const:4:8"]]
- 009cbac0 ["CALL", null, ["callee:009ccf28:8"]]
+ 009cbe28 ["INT_ADD", "register:40f0:8", ["const:9cbe28:8", "const:4:8"]]
+ 009cbe28 ["CALL", null, ["callee:009ccf28:8"]]
- 009cbac0 bytes 40040094
+ 009cbe28 bytes 40040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03fc7795b1b9326c71485df6d3d26b8b"></a>

### [`009cc98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cc98c.md) → [`009cccf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cc/009cccf4.md) FUN_009cccf4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009cb9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb9d0.md) [`009cce28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cce28.md) · 呼出先 2件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`009cd0c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cd/009cd0c4.md)
- 新版 呼出元 2件 [`009cbd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cbd38.md) [`009cd190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd190.md) · 呼出先 2件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`009cd42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd42c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009cc9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cc98c.md#insn-009cc9bc) · [`009ccb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cc98c.md#insn-009ccb94)
- 新版 [`009ccd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cc/009cccf4.md#insn-009ccd24) · [`009ccefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cc/009cccf4.md#insn-009ccefc)

~~~diff
- 009cc9bc ["INT_ADD", "register:40f0:8", ["const:9cc9bc:8", "const:4:8"]]
- 009cc9bc ["CALL", null, ["callee:009cd42c:8"]]
+ 009ccd24 ["INT_ADD", "register:40f0:8", ["const:9ccd24:8", "const:4:8"]]
+ 009ccd24 ["CALL", null, ["callee:009cd42c:8"]]
- 009cc9bc bytes c2010094
+ 009ccd24 bytes c2010094
- 009ccb94 ["INT_ADD", "register:40f0:8", ["const:9ccb94:8", "const:4:8"]]
- 009ccb94 ["CALL", null, ["callee:00442ca0:8"]]
+ 009ccefc ["INT_ADD", "register:40f0:8", ["const:9ccefc:8", "const:4:8"]]
+ 009ccefc ["CALL", null, ["callee:00442ca0:8"]]
- 009ccb94 bytes 3fd8e997
+ 009ccefc bytes 69d7e997
~~~


<a id="compare-df5e4a27c0e9b7a005f1b5576562f56d"></a>

### [`009ccbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009ccbc0.md) → [`009ccf28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cc/009ccf28.md) FUN_009ccf28

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009cb9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb9d0.md) [`009cce28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cce28.md) [`009cd0c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cd/009cd0c4.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 3件 [`009cbd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cbd38.md) [`009cd190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd190.md) [`009cd42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd42c.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ccdec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009ccbc0.md#insn-009ccdec)
- 新版 [`009cd154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cc/009ccf28.md#insn-009cd154)

~~~diff
- 009ccdec ["INT_ADD", "register:40f0:8", ["const:9ccdec:8", "const:4:8"]]
- 009ccdec ["CALL", null, ["callee:00442ca0:8"]]
+ 009cd154 ["INT_ADD", "register:40f0:8", ["const:9cd154:8", "const:4:8"]]
+ 009cd154 ["CALL", null, ["callee:00442ca0:8"]]
- 009ccdec bytes a9d7e997
+ 009cd154 bytes d3d6e997
~~~


<a id="compare-d3094e03345e8e63f49c0d5780f4503c"></a>

### [`009cce28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cce28.md) → [`009cd190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd190.md) FUN_009cd190

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009cb9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb9d0.md) · 呼出先 4件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`009cc98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cc98c.md) [`009ccbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009ccbc0.md) [`009cd0c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cd/009cd0c4.md)
- 新版 呼出元 1件 [`009cbd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cbd38.md) · 呼出先 4件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`009cccf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cc/009cccf4.md) [`009ccf28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cc/009ccf28.md) [`009cd42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd42c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ccec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cce28.md#insn-009ccec0) · [`009cced4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cce28.md#insn-009cced4) · [`009ccef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cce28.md#insn-009ccef4)
- 新版 [`009cd228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd190.md#insn-009cd228) · [`009cd23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd190.md#insn-009cd23c) · [`009cd25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd190.md#insn-009cd25c)

~~~diff
- 009ccec0 ["INT_ADD", "register:40f0:8", ["const:9ccec0:8", "const:4:8"]]
- 009ccec0 ["CALL", null, ["callee:009cccf4:8"]]
+ 009cd228 ["INT_ADD", "register:40f0:8", ["const:9cd228:8", "const:4:8"]]
+ 009cd228 ["CALL", null, ["callee:009cccf4:8"]]
- 009ccec0 bytes b3feff97
+ 009cd228 bytes b3feff97
- 009cced4 ["INT_ADD", "register:40f0:8", ["const:9cced4:8", "const:4:8"]]
- 009cced4 ["CALL", null, ["callee:009ccf28:8"]]
+ 009cd23c ["INT_ADD", "register:40f0:8", ["const:9cd23c:8", "const:4:8"]]
+ 009cd23c ["CALL", null, ["callee:009ccf28:8"]]
- 009cced4 bytes 3bffff97
+ 009cd23c bytes 3bffff97
- 009ccef4 ["INT_ADD", "register:40f0:8", ["const:9ccef4:8", "const:4:8"]]
- 009ccef4 ["CALL", null, ["callee:009ccf28:8"]]
+ 009cd25c ["INT_ADD", "register:40f0:8", ["const:9cd25c:8", "const:4:8"]]
+ 009cd25c ["CALL", null, ["callee:009ccf28:8"]]
- 009ccef4 bytes 33ffff97
+ 009cd25c bytes 33ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-acf5812d4f660b5b8f05068891b129b6"></a>

### [`009cd0c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cd/009cd0c4.md) → [`009cd42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd42c.md) FUN_009cd42c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009cb9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cb/009cb9d0.md) [`009cc98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cc98c.md) [`009cce28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009cce28.md) · 呼出先 2件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`009ccbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cc/009ccbc0.md)
- 新版 呼出元 3件 [`009cbd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cb/009cbd38.md) [`009cccf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cc/009cccf4.md) [`009cd190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd190.md) · 呼出先 2件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`009ccf28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cc/009ccf28.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009cd0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cd/009cd0c4.md#insn-009cd0f0) · [`009cd250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cd/009cd0c4.md#insn-009cd250)
- 新版 [`009cd458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd42c.md#insn-009cd458) · [`009cd5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd42c.md#insn-009cd5b8)

~~~diff
- 009cd0f0 ["INT_ADD", "register:40f0:8", ["const:9cd0f0:8", "const:4:8"]]
- 009cd0f0 ["CALL", null, ["callee:009ccf28:8"]]
+ 009cd458 ["INT_ADD", "register:40f0:8", ["const:9cd458:8", "const:4:8"]]
+ 009cd458 ["CALL", null, ["callee:009ccf28:8"]]
- 009cd0f0 bytes b4feff97
+ 009cd458 bytes b4feff97
- 009cd250 ["INT_ADD", "register:40f0:8", ["const:9cd250:8", "const:4:8"]]
- 009cd250 ["CALL", null, ["callee:00442ca0:8"]]
+ 009cd5b8 ["INT_ADD", "register:40f0:8", ["const:9cd5b8:8", "const:4:8"]]
+ 009cd5b8 ["CALL", null, ["callee:00442ca0:8"]]
- 009cd250 bytes 90d6e997
+ 009cd5b8 bytes bad5e997
~~~


<a id="compare-f05d265397e7daf4ad76db783babe15b"></a>

### [`009cd648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cd/009cd648.md) → [`009cd9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd9b0.md) FUN_009cd9b0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`00803ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803ef8.md) · 呼出先 6件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0087fb24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087f/0087fb24.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00804038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00804/00804038.md) · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0087fe8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087f/0087fe8c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009cd67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cd/009cd648.md#insn-009cd67c) · [`009cd694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cd/009cd648.md#insn-009cd694) · [`009cd6a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009cd/009cd648.md#insn-009cd6a8)
- 新版 [`009cd9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd9b0.md#insn-009cd9e4) · [`009cd9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd9b0.md#insn-009cd9fc) · [`009cda10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009cd/009cd9b0.md#insn-009cda10)

~~~diff
- 009cd67c ["INT_ADD", "register:40f0:8", ["const:9cd67c:8", "const:4:8"]]
- 009cd67c ["CALL", null, ["callee:0087fe8c:8"]]
+ 009cd9e4 ["INT_ADD", "register:40f0:8", ["const:9cd9e4:8", "const:4:8"]]
+ 009cd9e4 ["CALL", null, ["callee:0087fe8c:8"]]
- 009cd67c bytes 2ac9fa97
+ 009cd9e4 bytes 2ac9fa97
- 009cd694 ["INT_ADD", "register:40f0:8", ["const:9cd694:8", "const:4:8"]]
- 009cd694 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009cd9fc ["INT_ADD", "register:40f0:8", ["const:9cd9fc:8", "const:4:8"]]
+ 009cd9fc ["CALL", null, ["callee:00c54ff0:8"]]
- 009cd694 bytes b31d0a94
+ 009cd9fc bytes 7d1d0a94
- 009cd6a8 ["INT_ADD", "register:40f0:8", ["const:9cd6a8:8", "const:4:8"]]
- 009cd6a8 ["CALL", null, ["callee:00c55020:8"]]
+ 009cda10 ["INT_ADD", "register:40f0:8", ["const:9cda10:8", "const:4:8"]]
+ 009cda10 ["CALL", null, ["callee:00c55020:8"]]
- 009cd6a8 bytes ba1d0a94
+ 009cda10 bytes 841d0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8f4311f362f47b8bcd97b987d3a1fc3"></a>

### [`009d45a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d45a4.md) → [`009d490c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d490c.md) FUN_009d490c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d460c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d45a4.md#insn-009d460c) · [`009d4644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d45a4.md#insn-009d4644)
- 新版 [`009d4974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d490c.md#insn-009d4974) · [`009d49ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d490c.md#insn-009d49ac)

~~~diff
- 009d460c ["INT_ADD", "register:40f0:8", ["const:9d460c:8", "const:4:8"]]
- 009d460c ["CALL", null, ["callee:00c591c0:8"]]
+ 009d4974 ["INT_ADD", "register:40f0:8", ["const:9d4974:8", "const:4:8"]]
+ 009d4974 ["CALL", null, ["callee:00c591c0:8"]]
- 009d460c bytes 49120a94
+ 009d4974 bytes 13120a94
- 009d4644 ["INT_ADD", "register:40f0:8", ["const:9d4644:8", "const:4:8"]]
- 009d4644 ["CALL", null, ["callee:0043bf14:8"]]
+ 009d49ac ["INT_ADD", "register:40f0:8", ["const:9d49ac:8", "const:4:8"]]
+ 009d49ac ["CALL", null, ["callee:0043bf14:8"]]
- 009d4644 bytes 309ee997
+ 009d49ac bytes 5a9de997
~~~


<a id="compare-75aabbe3cd3668b0142ee22f4c87b917"></a>

### [`009d466c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d466c.md) → [`009d49d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d49d4.md) FUN_009d49d4

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d46d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d466c.md#insn-009d46d4) · [`009d470c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d466c.md#insn-009d470c)
- 新版 [`009d4a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d49d4.md#insn-009d4a3c) · [`009d4a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d49d4.md#insn-009d4a74)

~~~diff
- 009d46d4 ["INT_ADD", "register:40f0:8", ["const:9d46d4:8", "const:4:8"]]
- 009d46d4 ["CALL", null, ["callee:00c591c0:8"]]
+ 009d4a3c ["INT_ADD", "register:40f0:8", ["const:9d4a3c:8", "const:4:8"]]
+ 009d4a3c ["CALL", null, ["callee:00c591c0:8"]]
- 009d46d4 bytes 17120a94
+ 009d4a3c bytes e1110a94
- 009d470c ["INT_ADD", "register:40f0:8", ["const:9d470c:8", "const:4:8"]]
- 009d470c ["CALL", null, ["callee:0043bf14:8"]]
+ 009d4a74 ["INT_ADD", "register:40f0:8", ["const:9d4a74:8", "const:4:8"]]
+ 009d4a74 ["CALL", null, ["callee:0043bf14:8"]]
- 009d470c bytes fe9de997
+ 009d4a74 bytes 289de997
~~~


<a id="compare-56bcdff48ba79022e4f4311c3a48ded3"></a>

### [`009d4734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4734.md) → [`009d4a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4a9c.md) FUN_009d4a9c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d4778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4734.md#insn-009d4778)
- 新版 [`009d4ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4a9c.md#insn-009d4ae0)

~~~diff
- 009d4778 ["INT_ADD", "register:40f0:8", ["const:9d4778:8", "const:4:8"]]
- 009d4778 ["CALL", null, ["callee:00c59380:8"]]
+ 009d4ae0 ["INT_ADD", "register:40f0:8", ["const:9d4ae0:8", "const:4:8"]]
+ 009d4ae0 ["CALL", null, ["callee:00c59380:8"]]
- 009d4778 bytes 5e120a94
+ 009d4ae0 bytes 28120a94
~~~


<a id="compare-4e00c71873dcaf539e98cd5ea632a6ce"></a>

### [`009d479c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d479c.md) → [`009d4b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4b04.md) FUN_009d4b04

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d4804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d479c.md#insn-009d4804) · [`009d4840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d479c.md#insn-009d4840)
- 新版 [`009d4b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4b04.md#insn-009d4b6c) · [`009d4ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4b04.md#insn-009d4ba8)

~~~diff
- 009d4804 ["INT_ADD", "register:40f0:8", ["const:9d4804:8", "const:4:8"]]
- 009d4804 ["CALL", null, ["callee:00c591c0:8"]]
+ 009d4b6c ["INT_ADD", "register:40f0:8", ["const:9d4b6c:8", "const:4:8"]]
+ 009d4b6c ["CALL", null, ["callee:00c591c0:8"]]
- 009d4804 bytes cb110a94
+ 009d4b6c bytes 95110a94
- 009d4840 ["INT_ADD", "register:40f0:8", ["const:9d4840:8", "const:4:8"]]
- 009d4840 ["CALL", null, ["callee:0043bf14:8"]]
+ 009d4ba8 ["INT_ADD", "register:40f0:8", ["const:9d4ba8:8", "const:4:8"]]
+ 009d4ba8 ["CALL", null, ["callee:0043bf14:8"]]
- 009d4840 bytes b19de997
+ 009d4ba8 bytes db9ce997
~~~


<a id="compare-e300b9f26ac1fef6744ba764152c0c07"></a>

### [`009d4868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4868.md) → [`009d4bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4bd0.md) FUN_009d4bd0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 2件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d4914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4868.md#insn-009d4914) · [`009d491c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4868.md#insn-009d491c)
- 新版 [`009d4c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4bd0.md#insn-009d4c7c) · [`009d4c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4bd0.md#insn-009d4c84)

~~~diff
- 009d4914 ["INT_ADD", "register:40f0:8", ["const:9d4914:8", "const:4:8"]]
- 009d4914 ["CALL", null, ["callee:00494980:8"]]
+ 009d4c7c ["INT_ADD", "register:40f0:8", ["const:9d4c7c:8", "const:4:8"]]
+ 009d4c7c ["CALL", null, ["callee:00494980:8"]]
- 009d4914 bytes 1700eb97
+ 009d4c7c bytes 41ffea97
- 009d491c ["INT_ADD", "register:40f0:8", ["const:9d491c:8", "const:4:8"]]
- 009d491c ["CALL", null, ["callee:00c591e0:8"]]
+ 009d4c84 ["INT_ADD", "register:40f0:8", ["const:9d4c84:8", "const:4:8"]]
+ 009d4c84 ["CALL", null, ["callee:00c591e0:8"]]
- 009d491c bytes 8d110a94
+ 009d4c84 bytes 57110a94
~~~


<a id="compare-4c070adfd006874b491427979cb4b41e"></a>

### [`009d4930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4930.md) → [`009d4c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4c98.md) FUN_009d4c98

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 8件 [`00801334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00801/00801334.md) [`00a35260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a35260.md) [`00a35798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a35798.md) [`00a36718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a36/00a36718.md) [`00a36728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a36/00a36728.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 8件 [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`00a355c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a355c8.md) [`00a35b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35b00.md) [`00a36a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36a80.md) [`00a36a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36a90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d4974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4930.md#insn-009d4974) · [`009d497c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4930.md#insn-009d497c) · [`009d4980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4930.md#insn-009d4980)
- 新版 [`009d4cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4c98.md#insn-009d4cdc) · [`009d4ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4c98.md#insn-009d4ce4) · [`009d4ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4c98.md#insn-009d4ce8)

~~~diff
- 009d4974 ["INT_ADD", "register:40f0:8", ["const:9d4974:8", "const:4:8"]]
- 009d4974 ["CALL", null, ["callee:00801474:8"]]
+ 009d4cdc ["INT_ADD", "register:40f0:8", ["const:9d4cdc:8", "const:4:8"]]
+ 009d4cdc ["CALL", null, ["callee:00801474:8"]]
- 009d4974 bytes 70b2f897
+ 009d4cdc bytes e6b1f897
- 009d497c ["INT_ADD", "register:40f0:8", ["const:9d497c:8", "const:4:8"]]
- 009d497c ["CALL", null, ["callee:00a36f48:8"]]
+ 009d4ce4 ["INT_ADD", "register:40f0:8", ["const:9d4ce4:8", "const:4:8"]]
+ 009d4ce4 ["CALL", null, ["callee:00a36f48:8"]]
- 009d497c bytes 99880194
+ 009d4ce4 bytes 99880194
- 009d4980 ["INT_ADD", "register:40f0:8", ["const:9d4980:8", "const:4:8"]]
- 009d4980 ["CALL", null, ["callee:00a39f1c:8"]]
+ 009d4ce8 ["INT_ADD", "register:40f0:8", ["const:9d4ce8:8", "const:4:8"]]
+ 009d4ce8 ["CALL", null, ["callee:00a39f1c:8"]]
- 009d4980 bytes 8d940194
+ 009d4ce8 bytes 8d940194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b91939497904df6be2776eb9135f8d3"></a>

### [`009d6aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d6/009d6aa8.md) → [`009d6e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d6/009d6e10.md) FUN_009d6e10

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 22件 [`0066da90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0066d/0066da90.md) [`00677e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00677/00677e30.md) [`0067ebe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0067e/0067ebe8.md) [`006b3c14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b3/006b3c14.md) [`006bc0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bc/006bc0a0.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 22件 [`0066daa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066d/0066daa0.md) [`00677e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00677/00677e40.md) [`0067ebf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067e/0067ebf8.md) [`006b3c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3c24.md) [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d6ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d6/009d6aa8.md#insn-009d6ad4) · [`009d6aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d6/009d6aa8.md#insn-009d6aec) · [`009d6af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d6/009d6aa8.md#insn-009d6af4)
- 新版 [`009d6e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d6/009d6e10.md#insn-009d6e3c) · [`009d6e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d6/009d6e10.md#insn-009d6e54) · [`009d6e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d6/009d6e10.md#insn-009d6e5c)

~~~diff
- 009d6ad4 ["INT_ADD", "register:40f0:8", ["const:9d6ad4:8", "const:4:8"]]
- 009d6ad4 ["CALL", null, ["callee:00c55020:8"]]
+ 009d6e3c ["INT_ADD", "register:40f0:8", ["const:9d6e3c:8", "const:4:8"]]
+ 009d6e3c ["CALL", null, ["callee:00c55020:8"]]
- 009d6ad4 bytes aff80994
+ 009d6e3c bytes 79f80994
- 009d6aec ["COPY", "register:0:8", ["register:4040:8"]]
- 009d6aec ["INT_ADD", "register:40f0:8", ["const:9d6aec:8", "const:4:8"]]
- 009d6aec ["CALLIND", null, ["register:0:8"]]
+ 009d6e54 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009d6e54 ["INT_ADD", "register:40f0:8", ["const:9d6e54:8", "const:4:8"]]
+ 009d6e54 ["CALLIND", null, ["register:0:8"]]
- 009d6aec bytes 00013fd6
+ 009d6e54 bytes 00013fd6
- 009d6af4 ["INT_ADD", "register:40f0:8", ["const:9d6af4:8", "const:4:8"]]
- 009d6af4 ["CALL", null, ["callee:00c591b0:8"]]
+ 009d6e5c ["INT_ADD", "register:40f0:8", ["const:9d6e5c:8", "const:4:8"]]
+ 009d6e5c ["CALL", null, ["callee:00c591b0:8"]]
- 009d6af4 bytes 0b090a94
+ 009d6e5c bytes d5080a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

