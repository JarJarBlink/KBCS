# v16.0.3 → v16.0.4 · 要調査の変更候補 (37)

[一覧の目次](README.md)

<a id="compare-5eec710d5949e538c11a0c7b0ff327b0"></a>

### [`00b5d584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d584.md) → [`00b5d808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d808.md) _ZNSt6__ndk120__shared_ptr_emplaceIN8firebase8callback13CallbackEntryENS_9allocatorIS3_EEE16__on_zero_sharedEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b5cd3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cd3c.md) · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00b5cfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cfc0.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5d5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d584.md#insn-00b5d5a0) · [`00b5d5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d584.md#insn-00b5d5d0)
- 新版 [`00b5d824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d808.md#insn-00b5d824) · [`00b5d854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d808.md#insn-00b5d854)

~~~diff
- 00b5d5a0 ["INT_ADD", "register:40f0:8", ["const:b5d5a0:8", "const:4:8"]]
- 00b5d5a0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5d824 ["INT_ADD", "register:40f0:8", ["const:b5d824:8", "const:4:8"]]
+ 00b5d824 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5d5a0 bytes 40f90394
+ 00b5d824 bytes 43f90394
- 00b5d5d0 ["INT_ADD", "register:40f0:8", ["const:b5d5d0:8", "const:4:8"]]
- 00b5d5d0 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b5d854 ["INT_ADD", "register:40f0:8", ["const:b5d854:8", "const:4:8"]]
+ 00b5d854 ["CALL", null, ["callee:00c5bd40:8"]]
- 00b5d5d0 bytes 38f90394
+ 00b5d854 bytes 3bf90394
~~~


<a id="compare-2dda4d57d727585c5ec2df59f9ba1c13"></a>

### [`00b5d6a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d6a8.md) → [`00b5d92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d92c.md) _ZN8firebase8callback13CallbackEntry7ExecuteEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cba0.md) · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5ce30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce30.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5d6c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d6a8.md#insn-00b5d6c4) · [`00b5d6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d6a8.md#insn-00b5d6dc) · [`00b5d6ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d6a8.md#insn-00b5d6ec)
- 新版 [`00b5d948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d92c.md#insn-00b5d948) · [`00b5d960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d92c.md#insn-00b5d960) · [`00b5d970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d92c.md#insn-00b5d970)

~~~diff
- 00b5d6c4 ["INT_ADD", "register:40f0:8", ["const:b5d6c4:8", "const:4:8"]]
- 00b5d6c4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5d948 ["INT_ADD", "register:40f0:8", ["const:b5d948:8", "const:4:8"]]
+ 00b5d948 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5d6c4 bytes f7f80394
+ 00b5d948 bytes faf80394
- 00b5d6dc ["INT_ADD", "register:40f0:8", ["const:b5d6dc:8", "const:4:8"]]
- 00b5d6dc ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b5d960 ["INT_ADD", "register:40f0:8", ["const:b5d960:8", "const:4:8"]]
+ 00b5d960 ["CALL", null, ["callee:00c5bd40:8"]]
- 00b5d6dc bytes f5f80394
+ 00b5d960 bytes f8f80394
- 00b5d6ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5d6ec ["INT_ADD", "register:40f0:8", ["const:b5d6ec:8", "const:4:8"]]
- 00b5d6ec ["CALLIND", null, ["register:0:8"]]
+ 00b5d970 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5d970 ["INT_ADD", "register:40f0:8", ["const:b5d970:8", "const:4:8"]]
+ 00b5d970 ["CALLIND", null, ["register:0:8"]]
- 00b5d6ec bytes 00013fd6
+ 00b5d970 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59f04b53e4cfc4892a55a73a088e1665"></a>

### [`00b5d914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d914.md) → [`00b5db98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5db98.md) _ZN8firebase15CleanupNotifier10CleanupAllEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c830.md) · 呼出先 3件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcb0.md)
- 新版 呼出元 1件 [`00c5cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cac0.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5d928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d914.md#insn-00b5d928) · [`00b5d94c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d914.md#insn-00b5d94c) · [`00b5d958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d914.md#insn-00b5d958)
- 新版 [`00b5dbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5db98.md#insn-00b5dbac) · [`00b5dbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5db98.md#insn-00b5dbd0) · [`00b5dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5db98.md#insn-00b5dbdc)

~~~diff
- 00b5d928 ["INT_ADD", "register:40f0:8", ["const:b5d928:8", "const:4:8"]]
- 00b5d928 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5dbac ["INT_ADD", "register:40f0:8", ["const:b5dbac:8", "const:4:8"]]
+ 00b5dbac ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5d928 bytes 5ef80394
+ 00b5dbac bytes 61f80394
- 00b5d94c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5d94c ["INT_ADD", "register:40f0:8", ["const:b5d94c:8", "const:4:8"]]
- 00b5d94c ["CALLIND", null, ["register:0:8"]]
+ 00b5dbd0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5dbd0 ["INT_ADD", "register:40f0:8", ["const:b5dbd0:8", "const:4:8"]]
+ 00b5dbd0 ["CALLIND", null, ["register:0:8"]]
- 00b5d94c bytes 00013fd6
+ 00b5dbd0 bytes 00013fd6
- 00b5d958 ["INT_ADD", "register:40f0:8", ["const:b5d958:8", "const:4:8"]]
- 00b5d958 ["CALL", null, ["callee:00c5bf40:8"]]
+ 00b5dbdc ["INT_ADD", "register:40f0:8", ["const:b5dbdc:8", "const:4:8"]]
+ 00b5dbdc ["CALL", null, ["callee:00c5bf40:8"]]
- 00b5d958 bytes d6f80394
+ 00b5dbdc bytes d9f80394
~~~


<a id="compare-6f7603d35d02e54e099c903e148a7a54"></a>

### [`00b5da48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5da48.md) → [`00b5dccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dccc.md) _ZN8firebase15CleanupNotifier14RegisterObjectEPvPFvS1_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5bca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bca0.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md)
- 新版 呼出元 1件 [`00c5bf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf30.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5da68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5da48.md#insn-00b5da68) · [`00b5db1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5da48.md#insn-00b5db1c) · [`00b5db50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5da48.md#insn-00b5db50)
- 新版 [`00b5dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dccc.md#insn-00b5dcec) · [`00b5dda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dccc.md#insn-00b5dda0) · [`00b5ddd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dccc.md#insn-00b5ddd4)

~~~diff
- 00b5da68 ["INT_ADD", "register:40f0:8", ["const:b5da68:8", "const:4:8"]]
- 00b5da68 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5dcec ["INT_ADD", "register:40f0:8", ["const:b5dcec:8", "const:4:8"]]
+ 00b5dcec ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5da68 bytes 0ef80394
+ 00b5dcec bytes 11f80394
- 00b5db1c ["INT_ADD", "register:40f0:8", ["const:b5db1c:8", "const:4:8"]]
- 00b5db1c ["CALL", null, ["callee:00c591c0:8"]]
+ 00b5dda0 ["INT_ADD", "register:40f0:8", ["const:b5dda0:8", "const:4:8"]]
+ 00b5dda0 ["CALL", null, ["callee:00c591c0:8"]]
- 00b5db1c bytes 05ed0394
+ 00b5dda0 bytes 08ed0394
- 00b5db50 ["INT_ADD", "register:40f0:8", ["const:b5db50:8", "const:4:8"]]
- 00b5db50 ["CALL", null, ["callee:00c5c910:8"]]
+ 00b5ddd4 ["INT_ADD", "register:40f0:8", ["const:b5ddd4:8", "const:4:8"]]
+ 00b5ddd4 ["CALL", null, ["callee:00c5c910:8"]]
- 00b5db50 bytes ccfa0394
+ 00b5ddd4 bytes cffa0394
~~~


<a id="compare-6ff6e8a7a6c16506262477183bdc24f7"></a>

### [`00b5db78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5db78.md) → [`00b5ddfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5ddfc.md) _ZN8firebase15CleanupNotifier16UnregisterObjectEPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5bcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcb0.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c670.md)
- 新版 呼出元 1件 [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c900.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5db90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5db78.md#insn-00b5db90) · [`00b5dc38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5db78.md#insn-00b5dc38) · [`00b5dc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5db78.md#insn-00b5dc40)
- 新版 [`00b5de14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5ddfc.md#insn-00b5de14) · [`00b5debc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5ddfc.md#insn-00b5debc) · [`00b5dec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5ddfc.md#insn-00b5dec4)

~~~diff
- 00b5db90 ["INT_ADD", "register:40f0:8", ["const:b5db90:8", "const:4:8"]]
- 00b5db90 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5de14 ["INT_ADD", "register:40f0:8", ["const:b5de14:8", "const:4:8"]]
+ 00b5de14 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5db90 bytes c4f70394
+ 00b5de14 bytes c7f70394
- 00b5dc38 ["INT_ADD", "register:40f0:8", ["const:b5dc38:8", "const:4:8"]]
- 00b5dc38 ["CALL", null, ["callee:00c5c900:8"]]
+ 00b5debc ["INT_ADD", "register:40f0:8", ["const:b5debc:8", "const:4:8"]]
+ 00b5debc ["CALL", null, ["callee:00c5c900:8"]]
- 00b5dc38 bytes 8efa0394
+ 00b5debc bytes 91fa0394
- 00b5dc40 ["INT_ADD", "register:40f0:8", ["const:b5dc40:8", "const:4:8"]]
- 00b5dc40 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b5dec4 ["INT_ADD", "register:40f0:8", ["const:b5dec4:8", "const:4:8"]]
+ 00b5dec4 ["CALL", null, ["callee:00c591e0:8"]]
- 00b5dc40 bytes c4ec0394
+ 00b5dec4 bytes c7ec0394
~~~


<a id="compare-ad585283903107d918fa3851596aade1"></a>

### [`00b5e080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e080.md) → [`00b5e304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e304.md) _ZNSt6__ndk16__treeINS_12__value_typeIPvPFvS2_EEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tre

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc60.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc60.md)
- 新版 呼出元 1件 [`00c5cef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cef0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cef0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5e09c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e080.md#insn-00b5e09c) · [`00b5e0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e080.md#insn-00b5e0a8)
- 新版 [`00b5e320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e304.md#insn-00b5e320) · [`00b5e32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e304.md#insn-00b5e32c)

~~~diff
- 00b5e09c ["INT_ADD", "register:40f0:8", ["const:b5e09c:8", "const:4:8"]]
- 00b5e09c ["CALL", null, ["callee:00c5cef0:8"]]
+ 00b5e320 ["INT_ADD", "register:40f0:8", ["const:b5e320:8", "const:4:8"]]
+ 00b5e320 ["CALL", null, ["callee:00c5cef0:8"]]
- 00b5e09c bytes f1fa0394
+ 00b5e320 bytes f4fa0394
- 00b5e0a8 ["INT_ADD", "register:40f0:8", ["const:b5e0a8:8", "const:4:8"]]
- 00b5e0a8 ["CALL", null, ["callee:00c5cef0:8"]]
+ 00b5e32c ["INT_ADD", "register:40f0:8", ["const:b5e32c:8", "const:4:8"]]
+ 00b5e32c ["CALL", null, ["callee:00c5cef0:8"]]
- 00b5e0a8 bytes eefa0394
+ 00b5e32c bytes f1fa0394
~~~


<a id="compare-b82701055ecf6d80a8d90002d825fd1e"></a>

### [`00b5e0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e0c0.md) → [`00b5e344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e344.md) _ZNSt6__ndk16__treeINS_12__value_typeIPvPN8firebase15CleanupNotifierEEENS_19__map_value_compareIS2_S6_NS_4lessIS2_EELb1EEENS_9allocatorIS6_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cc70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc70.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cc70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc70.md)
- 新版 呼出元 1件 [`00c5cf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf00.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5e0dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e0c0.md#insn-00b5e0dc) · [`00b5e0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e0c0.md#insn-00b5e0e8)
- 新版 [`00b5e360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e344.md#insn-00b5e360) · [`00b5e36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e344.md#insn-00b5e36c)

~~~diff
- 00b5e0dc ["INT_ADD", "register:40f0:8", ["const:b5e0dc:8", "const:4:8"]]
- 00b5e0dc ["CALL", null, ["callee:00c5cf00:8"]]
+ 00b5e360 ["INT_ADD", "register:40f0:8", ["const:b5e360:8", "const:4:8"]]
+ 00b5e360 ["CALL", null, ["callee:00c5cf00:8"]]
- 00b5e0dc bytes e5fa0394
+ 00b5e360 bytes e8fa0394
- 00b5e0e8 ["INT_ADD", "register:40f0:8", ["const:b5e0e8:8", "const:4:8"]]
- 00b5e0e8 ["CALL", null, ["callee:00c5cf00:8"]]
+ 00b5e36c ["INT_ADD", "register:40f0:8", ["const:b5e36c:8", "const:4:8"]]
+ 00b5e36c ["CALL", null, ["callee:00c5cf00:8"]]
- 00b5e0e8 bytes e2fa0394
+ 00b5e36c bytes e5fa0394
~~~


<a id="compare-ac3166af28da4466fd056efb4c386e99"></a>

### [`00b5e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e138.md) → [`00b5e3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e3bc.md) _ZN8firebase4PathC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5e148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e138.md#insn-00b5e148)
- 新版 [`00b5e3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e3bc.md#insn-00b5e3cc)

~~~diff
- 00b5e148 ["INT_ADD", "register:40f0:8", ["const:b5e148:8", "const:4:8"]]
- 00b5e148 ["CALL", null, ["callee:00c5cf20:8"]]
+ 00b5e3cc ["INT_ADD", "register:40f0:8", ["const:b5e3cc:8", "const:4:8"]]
+ 00b5e3cc ["CALL", null, ["callee:00c5cf20:8"]]
- 00b5e148 bytes d2fa0394
+ 00b5e3cc bytes d5fa0394
~~~


<a id="compare-e413c2fe9283225cad1c693b0bd1b68d"></a>

### [`00b5e344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e344.md) → [`00b5e5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e5c8.md) _ZN8firebase4PathC2ERKNSt6__ndk16vectorINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEENS6_IS8_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 7件 [`00b5e4e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e4e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00b5e76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e76c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5e3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e344.md#insn-00b5e3a0) · [`00b5e3bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e344.md#insn-00b5e3bc) · [`00b5e3e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e344.md#insn-00b5e3e8)
- 新版 [`00b5e624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e5c8.md#insn-00b5e624) · [`00b5e640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e5c8.md#insn-00b5e640) · [`00b5e66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e5c8.md#insn-00b5e66c)

~~~diff
- 00b5e3a0 ["INT_ADD", "register:40f0:8", ["const:b5e3a0:8", "const:4:8"]]
- 00b5e3a0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b5e624 ["INT_ADD", "register:40f0:8", ["const:b5e624:8", "const:4:8"]]
+ 00b5e624 ["CALL", null, ["callee:00c591c0:8"]]
- 00b5e3a0 bytes e4ea0394
+ 00b5e624 bytes e7ea0394
- 00b5e3bc ["INT_ADD", "register:40f0:8", ["const:b5e3bc:8", "const:4:8"]]
- 00b5e3bc ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00b5e640 ["INT_ADD", "register:40f0:8", ["const:b5e640:8", "const:4:8"]]
+ 00b5e640 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00b5e3bc bytes a5f80394
+ 00b5e640 bytes a8f80394
- 00b5e3e8 ["INT_ADD", "register:40f0:8", ["const:b5e3e8:8", "const:4:8"]]
- 00b5e3e8 ["CALL", null, ["callee:00b5e76c:8"]]
+ 00b5e66c ["INT_ADD", "register:40f0:8", ["const:b5e66c:8", "const:4:8"]]
+ 00b5e66c ["CALL", null, ["callee:00b5e76c:8"]]
- 00b5e3e8 bytes 40000094
+ 00b5e66c bytes 40000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb08de26a2ea3ef3bfd94ab72fd4bb64"></a>

### [`00b5e478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e478.md) → [`00b5e6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e6fc.md) _ZN8firebase4PathC1ENSt6__ndk111__wrap_iterIPNS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEESA_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00b5e4e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e4e8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc90.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00b5e76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e76c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5e4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e478.md#insn-00b5e4a4) · [`00b5e4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e478.md#insn-00b5e4b0) · [`00b5e4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e478.md#insn-00b5e4c0)
- 新版 [`00b5e728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e6fc.md#insn-00b5e728) · [`00b5e734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e6fc.md#insn-00b5e734) · [`00b5e744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e6fc.md#insn-00b5e744)

~~~diff
- 00b5e4a4 ["INT_ADD", "register:40f0:8", ["const:b5e4a4:8", "const:4:8"]]
- 00b5e4a4 ["CALL", null, ["callee:00b5e76c:8"]]
+ 00b5e728 ["INT_ADD", "register:40f0:8", ["const:b5e728:8", "const:4:8"]]
+ 00b5e728 ["CALL", null, ["callee:00b5e76c:8"]]
- 00b5e4a4 bytes 11000094
+ 00b5e728 bytes 11000094
- 00b5e4b0 ["INT_ADD", "register:40f0:8", ["const:b5e4b0:8", "const:4:8"]]
- 00b5e4b0 ["CALL", null, ["callee:00c5cf20:8"]]
+ 00b5e734 ["INT_ADD", "register:40f0:8", ["const:b5e734:8", "const:4:8"]]
+ 00b5e734 ["CALL", null, ["callee:00c5cf20:8"]]
- 00b5e4b0 bytes f8f90394
+ 00b5e734 bytes fbf90394
- 00b5e4c0 ["INT_ADD", "register:40f0:8", ["const:b5e4c0:8", "const:4:8"]]
- 00b5e4c0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b5e744 ["INT_ADD", "register:40f0:8", ["const:b5e744:8", "const:4:8"]]
+ 00b5e744 ["CALL", null, ["callee:00c591e0:8"]]
- 00b5e4c0 bytes a4ea0394
+ 00b5e744 bytes a7ea0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1dc676f61d16835ee8010b120f932444"></a>

### [`00b5e850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e850.md) → [`00b5ead4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ead4.md) _ZNK8firebase4Path9GetParentEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md) [`00c5c890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c890.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5cb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5e8c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e850.md#insn-00b5e8c4) · [`00b5e8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e850.md#insn-00b5e8f8) · [`00b5e908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e850.md#insn-00b5e908)
- 新版 [`00b5eb48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ead4.md#insn-00b5eb48) · [`00b5eb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ead4.md#insn-00b5eb7c) · [`00b5eb8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ead4.md#insn-00b5eb8c)

~~~diff
- 00b5e8c4 ["INT_ADD", "register:40f0:8", ["const:b5e8c4:8", "const:4:8"]]
- 00b5e8c4 ["CALL", null, ["callee:00c5cb20:8"]]
+ 00b5eb48 ["INT_ADD", "register:40f0:8", ["const:b5eb48:8", "const:4:8"]]
+ 00b5eb48 ["CALL", null, ["callee:00c5cb20:8"]]
- 00b5e8c4 bytes f3f70394
+ 00b5eb48 bytes f6f70394
- 00b5e8f8 ["INT_ADD", "register:40f0:8", ["const:b5e8f8:8", "const:4:8"]]
- 00b5e8f8 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00b5eb7c ["INT_ADD", "register:40f0:8", ["const:b5eb7c:8", "const:4:8"]]
+ 00b5eb7c ["CALL", null, ["callee:00c5c3e0:8"]]
- 00b5e8f8 bytes 16f60394
+ 00b5eb7c bytes 19f60394
- 00b5e908 ["INT_ADD", "register:40f0:8", ["const:b5e908:8", "const:4:8"]]
- 00b5e908 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b5eb8c ["INT_ADD", "register:40f0:8", ["const:b5eb8c:8", "const:4:8"]]
+ 00b5eb8c ["CALL", null, ["callee:00c591e0:8"]]
- 00b5e908 bytes 92e90394
+ 00b5eb8c bytes 95e90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95a48d0c12f1f87857985d7c58792774"></a>

### [`00b5e940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e940.md) → [`00b5ebc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ebc4.md) _ZN8firebase4Path8MakePathERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5e974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e940.md#insn-00b5e974)
- 新版 [`00b5ebf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ebc4.md#insn-00b5ebf8)

~~~diff
- 00b5e974 ["INT_ADD", "register:40f0:8", ["const:b5e974:8", "const:4:8"]]
- 00b5e974 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00b5ebf8 ["INT_ADD", "register:40f0:8", ["const:b5ebf8:8", "const:4:8"]]
+ 00b5ebf8 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00b5e974 bytes f7f50394
+ 00b5ebf8 bytes faf50394
~~~


<a id="compare-9ec14600537d36b8f86ed76e22837987"></a>

### [`00b5edac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5edac.md) → [`00b5f030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f030.md) _ZNK8firebase4Path14FrontDirectoryEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc90.md) [`00c5cca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cca0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf20.md) [`00c5cf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5ede4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5edac.md#insn-00b5ede4) · [`00b5edf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5edac.md#insn-00b5edf0) · [`00b5ee2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5edac.md#insn-00b5ee2c)
- 新版 [`00b5f068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f030.md#insn-00b5f068) · [`00b5f074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f030.md#insn-00b5f074) · [`00b5f0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f030.md#insn-00b5f0b0)

~~~diff
- 00b5ede4 ["INT_ADD", "register:40f0:8", ["const:b5ede4:8", "const:4:8"]]
- 00b5ede4 ["CALL", null, ["callee:00c5cf30:8"]]
+ 00b5f068 ["INT_ADD", "register:40f0:8", ["const:b5f068:8", "const:4:8"]]
+ 00b5f068 ["CALL", null, ["callee:00c5cf30:8"]]
- 00b5ede4 bytes aff70394
+ 00b5f068 bytes b2f70394
- 00b5edf0 ["INT_ADD", "register:40f0:8", ["const:b5edf0:8", "const:4:8"]]
- 00b5edf0 ["CALL", null, ["callee:00c5cf20:8"]]
+ 00b5f074 ["INT_ADD", "register:40f0:8", ["const:b5f074:8", "const:4:8"]]
+ 00b5f074 ["CALL", null, ["callee:00c5cf20:8"]]
- 00b5edf0 bytes a8f70394
+ 00b5f074 bytes abf70394
- 00b5ee2c ["INT_ADD", "register:40f0:8", ["const:b5ee2c:8", "const:4:8"]]
- 00b5ee2c ["CALL", null, ["callee:00c591e0:8"]]
+ 00b5f0b0 ["INT_ADD", "register:40f0:8", ["const:b5f0b0:8", "const:4:8"]]
+ 00b5f0b0 ["CALL", null, ["callee:00c591e0:8"]]
- 00b5ee2c bytes 49e80394
+ 00b5f0b0 bytes 4ce80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-069391a8814246a863591cfe4750476e"></a>

### [`00b5ee84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5ee84.md) → [`00b5f108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f108.md) _ZNK8firebase4Path17PopFrontDirectoryEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00b5e4e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e4e8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc90.md) [`00c5cca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cca0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00b5e76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e76c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf20.md) [`00c5cf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5eebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5ee84.md#insn-00b5eebc) · [`00b5eecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5ee84.md#insn-00b5eecc) · [`00b5eed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5ee84.md#insn-00b5eed8)
- 新版 [`00b5f140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f108.md#insn-00b5f140) · [`00b5f150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f108.md#insn-00b5f150) · [`00b5f15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f108.md#insn-00b5f15c)

~~~diff
- 00b5eebc ["INT_ADD", "register:40f0:8", ["const:b5eebc:8", "const:4:8"]]
- 00b5eebc ["CALL", null, ["callee:00c5cf30:8"]]
+ 00b5f140 ["INT_ADD", "register:40f0:8", ["const:b5f140:8", "const:4:8"]]
+ 00b5f140 ["CALL", null, ["callee:00c5cf30:8"]]
- 00b5eebc bytes 79f70394
+ 00b5f140 bytes 7cf70394
- 00b5eecc ["INT_ADD", "register:40f0:8", ["const:b5eecc:8", "const:4:8"]]
- 00b5eecc ["CALL", null, ["callee:00b5e76c:8"]]
+ 00b5f150 ["INT_ADD", "register:40f0:8", ["const:b5f150:8", "const:4:8"]]
+ 00b5f150 ["CALL", null, ["callee:00b5e76c:8"]]
- 00b5eecc bytes 87fdff97
+ 00b5f150 bytes 87fdff97
- 00b5eed8 ["INT_ADD", "register:40f0:8", ["const:b5eed8:8", "const:4:8"]]
- 00b5eed8 ["CALL", null, ["callee:00c5cf20:8"]]
+ 00b5f15c ["INT_ADD", "register:40f0:8", ["const:b5f15c:8", "const:4:8"]]
+ 00b5f15c ["CALL", null, ["callee:00c5cf20:8"]]
- 00b5eed8 bytes 6ef70394
+ 00b5f15c bytes 71f70394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74ac550ee80432ee160cad4ab05dc265"></a>

### [`00b5ef7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5ef7c.md) → [`00b5f200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f200.md) _ZN8firebase4Path11GetRelativeERKS0_S2_PS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md) [`00c5cc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5cf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5efa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5ef7c.md#insn-00b5efa8) · [`00b5efe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5ef7c.md#insn-00b5efe0) · [`00b5eff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5ef7c.md#insn-00b5eff8)
- 新版 [`00b5f22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f200.md#insn-00b5f22c) · [`00b5f264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f200.md#insn-00b5f264) · [`00b5f27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f200.md#insn-00b5f27c)

~~~diff
- 00b5efa8 ["INT_ADD", "register:40f0:8", ["const:b5efa8:8", "const:4:8"]]
- 00b5efa8 ["CALL", null, ["callee:00c5cf10:8"]]
+ 00b5f22c ["INT_ADD", "register:40f0:8", ["const:b5f22c:8", "const:4:8"]]
+ 00b5f22c ["CALL", null, ["callee:00c5cf10:8"]]
- 00b5efa8 bytes 36f70394
+ 00b5f22c bytes 39f70394
- 00b5efe0 ["INT_ADD", "register:40f0:8", ["const:b5efe0:8", "const:4:8"]]
- 00b5efe0 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00b5f264 ["INT_ADD", "register:40f0:8", ["const:b5f264:8", "const:4:8"]]
+ 00b5f264 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00b5efe0 bytes 5cf40394
+ 00b5f264 bytes 5ff40394
- 00b5eff8 ["INT_ADD", "register:40f0:8", ["const:b5eff8:8", "const:4:8"]]
- 00b5eff8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b5f27c ["INT_ADD", "register:40f0:8", ["const:b5f27c:8", "const:4:8"]]
+ 00b5f27c ["CALL", null, ["callee:00c591e0:8"]]
- 00b5eff8 bytes d6e70394
+ 00b5f27c bytes d9e70394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ca1ec004a9e816a68526fdda9849498"></a>

### [`00b5f034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f034.md) → [`00b5f2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f2b8.md) _ZN8firebase4Path11GetRelativeERKS0_S2_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc80.md) · 呼出先 6件 [`00b5e4e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e4e8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5cf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf10.md) · 呼出先 6件 [`00b5e76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e76c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5f068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f034.md#insn-00b5f068) · [`00b5f074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f034.md#insn-00b5f074) · [`00b5f130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f034.md#insn-00b5f130)
- 新版 [`00b5f2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f2b8.md#insn-00b5f2ec) · [`00b5f2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f2b8.md#insn-00b5f2f8) · [`00b5f3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f2b8.md#insn-00b5f3b4)

~~~diff
- 00b5f068 ["INT_ADD", "register:40f0:8", ["const:b5f068:8", "const:4:8"]]
- 00b5f068 ["CALL", null, ["callee:00c5cf30:8"]]
+ 00b5f2ec ["INT_ADD", "register:40f0:8", ["const:b5f2ec:8", "const:4:8"]]
+ 00b5f2ec ["CALL", null, ["callee:00c5cf30:8"]]
- 00b5f068 bytes 0ef70394
+ 00b5f2ec bytes 11f70394
- 00b5f074 ["INT_ADD", "register:40f0:8", ["const:b5f074:8", "const:4:8"]]
- 00b5f074 ["CALL", null, ["callee:00c5cf30:8"]]
+ 00b5f2f8 ["INT_ADD", "register:40f0:8", ["const:b5f2f8:8", "const:4:8"]]
+ 00b5f2f8 ["CALL", null, ["callee:00c5cf30:8"]]
- 00b5f074 bytes 0bf70394
+ 00b5f2f8 bytes 0ef70394
- 00b5f130 ["INT_ADD", "register:40f0:8", ["const:b5f130:8", "const:4:8"]]
- 00b5f130 ["CALL", null, ["callee:00c59380:8"]]
+ 00b5f3b4 ["INT_ADD", "register:40f0:8", ["const:b5f3b4:8", "const:4:8"]]
+ 00b5f3b4 ["CALL", null, ["callee:00c59380:8"]]
- 00b5f130 bytes f0e70394
+ 00b5f3b4 bytes f3e70394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aebcd247bdb30c7bd391d0756b9066c2"></a>

### [`00b5f298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f298.md) → [`00b5f51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f51c.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertINS_11__wrap_iterIPKcEEEENS_9enable_ifIXaasr21__is_forward_iterator

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ccb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ccb0.md) · 呼出先 7件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md)
- 新版 呼出元 1件 [`00c5cf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf40.md) · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5f3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f298.md#insn-00b5f3a8) · [`00b5f3d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f298.md#insn-00b5f3d4) · [`00b5f424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f298.md#insn-00b5f424)
- 新版 [`00b5f62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f51c.md#insn-00b5f62c) · [`00b5f658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f51c.md#insn-00b5f658) · [`00b5f6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f51c.md#insn-00b5f6a8)

~~~diff
- 00b5f3a8 ["INT_ADD", "register:40f0:8", ["const:b5f3a8:8", "const:4:8"]]
- 00b5f3a8 ["CALL", null, ["callee:00c5bc10:8"]]
+ 00b5f62c ["INT_ADD", "register:40f0:8", ["const:b5f62c:8", "const:4:8"]]
+ 00b5f62c ["CALL", null, ["callee:00c5bc10:8"]]
- 00b5f3a8 bytes 76f10394
+ 00b5f62c bytes 79f10394
- 00b5f3d4 ["INT_ADD", "register:40f0:8", ["const:b5f3d4:8", "const:4:8"]]
- 00b5f3d4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b5f658 ["INT_ADD", "register:40f0:8", ["const:b5f658:8", "const:4:8"]]
+ 00b5f658 ["CALL", null, ["callee:00c591c0:8"]]
- 00b5f3d4 bytes d7e60394
+ 00b5f658 bytes dae60394
- 00b5f424 ["INT_ADD", "register:40f0:8", ["const:b5f424:8", "const:4:8"]]
- 00b5f424 ["CALL", null, ["callee:00c59270:8"]]
+ 00b5f6a8 ["INT_ADD", "register:40f0:8", ["const:b5f6a8:8", "const:4:8"]]
+ 00b5f6a8 ["CALL", null, ["callee:00c59270:8"]]
- 00b5f424 bytes efe60394
+ 00b5f6a8 bytes f2e60394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3af73ba52482c807c38ba8261327b113"></a>

### [`00b5f5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f5b8.md) → [`00b5f83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f83c.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7reserveEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59690.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c59920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59920.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5f654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f5b8.md#insn-00b5f654) · [`00b5f69c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f5b8.md#insn-00b5f69c) · [`00b5f6c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f5b8.md#insn-00b5f6c0)
- 新版 [`00b5f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f83c.md#insn-00b5f8d8) · [`00b5f920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f83c.md#insn-00b5f920) · [`00b5f944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f83c.md#insn-00b5f944)

~~~diff
- 00b5f654 ["INT_ADD", "register:40f0:8", ["const:b5f654:8", "const:4:8"]]
- 00b5f654 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b5f8d8 ["INT_ADD", "register:40f0:8", ["const:b5f8d8:8", "const:4:8"]]
+ 00b5f8d8 ["CALL", null, ["callee:00c591c0:8"]]
- 00b5f654 bytes 37e60394
+ 00b5f8d8 bytes 3ae60394
- 00b5f69c ["INT_ADD", "register:40f0:8", ["const:b5f69c:8", "const:4:8"]]
- 00b5f69c ["CALL", null, ["callee:00c59330:8"]]
+ 00b5f920 ["INT_ADD", "register:40f0:8", ["const:b5f920:8", "const:4:8"]]
+ 00b5f920 ["CALL", null, ["callee:00c59330:8"]]
- 00b5f69c bytes 81e60394
+ 00b5f920 bytes 84e60394
- 00b5f6c0 ["INT_ADD", "register:40f0:8", ["const:b5f6c0:8", "const:4:8"]]
- 00b5f6c0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b5f944 ["INT_ADD", "register:40f0:8", ["const:b5f944:8", "const:4:8"]]
+ 00b5f944 ["CALL", null, ["callee:00c591e0:8"]]
- 00b5f6c0 bytes 24e60394
+ 00b5f944 bytes 27e60394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fad118eceef5d8197966e0085d83b394"></a>

### [`00b5f6ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f6ec.md) → [`00b5f970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f970.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertIPKcEENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr38__li

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ccc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ccc0.md) · 呼出先 7件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md)
- 新版 呼出元 1件 [`00c5cf50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf50.md) · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5f7fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f6ec.md#insn-00b5f7fc) · [`00b5f828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f6ec.md#insn-00b5f828) · [`00b5f8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f6ec.md#insn-00b5f8b8)
- 新版 [`00b5fa80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f970.md#insn-00b5fa80) · [`00b5faac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f970.md#insn-00b5faac) · [`00b5fb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f970.md#insn-00b5fb3c)

~~~diff
- 00b5f7fc ["INT_ADD", "register:40f0:8", ["const:b5f7fc:8", "const:4:8"]]
- 00b5f7fc ["CALL", null, ["callee:00c5bc10:8"]]
+ 00b5fa80 ["INT_ADD", "register:40f0:8", ["const:b5fa80:8", "const:4:8"]]
+ 00b5fa80 ["CALL", null, ["callee:00c5bc10:8"]]
- 00b5f7fc bytes 61f00394
+ 00b5fa80 bytes 64f00394
- 00b5f828 ["INT_ADD", "register:40f0:8", ["const:b5f828:8", "const:4:8"]]
- 00b5f828 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b5faac ["INT_ADD", "register:40f0:8", ["const:b5faac:8", "const:4:8"]]
+ 00b5faac ["CALL", null, ["callee:00c591c0:8"]]
- 00b5f828 bytes c2e50394
+ 00b5faac bytes c5e50394
- 00b5f8b8 ["INT_ADD", "register:40f0:8", ["const:b5f8b8:8", "const:4:8"]]
- 00b5f8b8 ["CALL", null, ["callee:00c5cf50:8"]]
+ 00b5fb3c ["INT_ADD", "register:40f0:8", ["const:b5fb3c:8", "const:4:8"]]
+ 00b5fb3c ["CALL", null, ["callee:00c5cf50:8"]]
- 00b5f8b8 bytes 02f50394
+ 00b5fb3c bytes 05f50394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07286ad2dba499179be1c43ecbcc8771"></a>

### [`00b5fc64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5fc64.md) → [`00b5fee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fee8.md) _ZN8firebase17FutureBackingData22ClearExistingCallbacksEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cd20.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5cfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cfb0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5fc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5fc64.md#insn-00b5fc90) · [`00b5fcac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5fc64.md#insn-00b5fcac) · [`00b5fd08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5fc64.md#insn-00b5fd08)
- 新版 [`00b5ff14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fee8.md#insn-00b5ff14) · [`00b5ff30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fee8.md#insn-00b5ff30) · [`00b5ff8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fee8.md#insn-00b5ff8c)

~~~diff
- 00b5fc90 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5fc90 ["INT_ADD", "register:40f0:8", ["const:b5fc90:8", "const:4:8"]]
- 00b5fc90 ["CALLIND", null, ["register:0:8"]]
+ 00b5ff14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5ff14 ["INT_ADD", "register:40f0:8", ["const:b5ff14:8", "const:4:8"]]
+ 00b5ff14 ["CALLIND", null, ["register:0:8"]]
- 00b5fc90 bytes 00013fd6
+ 00b5ff14 bytes 00013fd6
- 00b5fcac ["INT_ADD", "register:40f0:8", ["const:b5fcac:8", "const:4:8"]]
- 00b5fcac ["CALL", null, ["callee:00c591e0:8"]]
+ 00b5ff30 ["INT_ADD", "register:40f0:8", ["const:b5ff30:8", "const:4:8"]]
+ 00b5ff30 ["CALL", null, ["callee:00c591e0:8"]]
- 00b5fcac bytes a9e40394
+ 00b5ff30 bytes ace40394
- 00b5fd08 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5fd08 ["INT_ADD", "register:40f0:8", ["const:b5fd08:8", "const:4:8"]]
- 00b5fd08 ["CALLIND", null, ["register:0:8"]]
+ 00b5ff8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5ff8c ["INT_ADD", "register:40f0:8", ["const:b5ff8c:8", "const:4:8"]]
+ 00b5ff8c ["CALLIND", null, ["register:0:8"]]
- 00b5fd08 bytes 00013fd6
+ 00b5ff8c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6125e1b63da4343cd1e1f85e269b056"></a>

### [`00b5ff58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5ff58.md) → [`00b601dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b601dc.md) _ZN8firebase26ReferenceCountedFutureImplD0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cd70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cd70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d000.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5ff68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5ff58.md#insn-00b5ff68)
- 新版 [`00b601ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b601dc.md#insn-00b601ec)

~~~diff
- 00b5ff68 ["INT_ADD", "register:40f0:8", ["const:b5ff68:8", "const:4:8"]]
- 00b5ff68 ["CALL", null, ["callee:00c5d000:8"]]
+ 00b601ec ["INT_ADD", "register:40f0:8", ["const:b601ec:8", "const:4:8"]]
+ 00b601ec ["CALL", null, ["callee:00c5d000:8"]]
- 00b5ff68 bytes 82f30394
+ 00b601ec bytes 85f30394
~~~


<a id="compare-6103ed6741e6394fc60e5a1828b4ce77"></a>

### [`00b6062c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b6062c.md) → [`00b608b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b608b0.md) _ZN8firebase26ReferenceCountedFutureImpl17BackingFromHandleEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5bf20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf20.md) · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5c1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c1b0.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6064c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b6062c.md#insn-00b6064c) · [`00b60698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b6062c.md#insn-00b60698)
- 新版 [`00b608d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b608b0.md#insn-00b608d0) · [`00b6091c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b608b0.md#insn-00b6091c)

~~~diff
- 00b6064c ["INT_ADD", "register:40f0:8", ["const:b6064c:8", "const:4:8"]]
- 00b6064c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b608d0 ["INT_ADD", "register:40f0:8", ["const:b608d0:8", "const:4:8"]]
+ 00b608d0 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b6064c bytes 15ed0394
+ 00b608d0 bytes 18ed0394
- 00b60698 ["INT_ADD", "register:40f0:8", ["const:b60698:8", "const:4:8"]]
- 00b60698 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b6091c ["INT_ADD", "register:40f0:8", ["const:b6091c:8", "const:4:8"]]
+ 00b6091c ["CALL", null, ["callee:00c5bd40:8"]]
- 00b60698 bytes 06ed0394
+ 00b6091c bytes 09ed0394
~~~


<a id="compare-09ad14ba12b0459ce80909c27dd241f9"></a>

### [`00b609e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b609e4.md) → [`00b60c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60c68.md) _ZN8firebase26ReferenceCountedFutureImpl11RunCallbackEPNS_10FutureBaseEPFvRKS1_PvES5_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b60a18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b609e4.md#insn-00b60a18) · [`00b60a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b609e4.md#insn-00b60a24) · [`00b60a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b609e4.md#insn-00b60a2c)
- 新版 [`00b60c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60c68.md#insn-00b60c9c) · [`00b60ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60c68.md#insn-00b60ca8) · [`00b60cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60c68.md#insn-00b60cb0)

~~~diff
- 00b60a18 ["INT_ADD", "register:40f0:8", ["const:b60a18:8", "const:4:8"]]
- 00b60a18 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b60c9c ["INT_ADD", "register:40f0:8", ["const:b60c9c:8", "const:4:8"]]
+ 00b60c9c ["CALL", null, ["callee:00c5bd40:8"]]
- 00b60a18 bytes 26ec0394
+ 00b60c9c bytes 29ec0394
- 00b60a24 ["COPY", "register:0:8", ["register:40a0:8"]]
- 00b60a24 ["INT_ADD", "register:40f0:8", ["const:b60a24:8", "const:4:8"]]
- 00b60a24 ["CALLIND", null, ["register:0:8"]]
+ 00b60ca8 ["COPY", "register:0:8", ["register:40a0:8"]]
+ 00b60ca8 ["INT_ADD", "register:40f0:8", ["const:b60ca8:8", "const:4:8"]]
+ 00b60ca8 ["CALLIND", null, ["register:0:8"]]
- 00b60a24 bytes 80023fd6
+ 00b60ca8 bytes 80023fd6
- 00b60a2c ["INT_ADD", "register:40f0:8", ["const:b60a2c:8", "const:4:8"]]
- 00b60a2c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b60cb0 ["INT_ADD", "register:40f0:8", ["const:b60cb0:8", "const:4:8"]]
+ 00b60cb0 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60a2c bytes 1dec0394
+ 00b60cb0 bytes 20ec0394
~~~


<a id="compare-e7a64f798203618f62a7e70d810d1d8a"></a>

### [`00b60a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60a48.md) → [`00b60ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60ccc.md) _ZNK8firebase26ReferenceCountedFutureImpl11is_orphanedEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c110.md) · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5c3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3a0.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b60a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60a48.md#insn-00b60a60) · [`00b60a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60a48.md#insn-00b60a6c)
- 新版 [`00b60ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60ccc.md#insn-00b60ce4) · [`00b60cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60ccc.md#insn-00b60cf0)

~~~diff
- 00b60a60 ["INT_ADD", "register:40f0:8", ["const:b60a60:8", "const:4:8"]]
- 00b60a60 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b60ce4 ["INT_ADD", "register:40f0:8", ["const:b60ce4:8", "const:4:8"]]
+ 00b60ce4 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60a60 bytes 10ec0394
+ 00b60ce4 bytes 13ec0394
- 00b60a6c ["INT_ADD", "register:40f0:8", ["const:b60a6c:8", "const:4:8"]]
- 00b60a6c ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b60cf0 ["INT_ADD", "register:40f0:8", ["const:b60cf0:8", "const:4:8"]]
+ 00b60cf0 ["CALL", null, ["callee:00c5bd40:8"]]
- 00b60a6c bytes 11ec0394
+ 00b60cf0 bytes 14ec0394
~~~


<a id="compare-8326d43d0694fa1908a8340ebed03e70"></a>

### [`00b60a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60a90.md) → [`00b60d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d14.md) FUN_00b60d14

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b60a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60a80.md) · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00b60d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d04.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b60aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60a90.md#insn-00b60aa0) · [`00b60ab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60a90.md#insn-00b60ab8) · [`00b60acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60a90.md#insn-00b60acc)
- 新版 [`00b60d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d14.md#insn-00b60d24) · [`00b60d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d14.md#insn-00b60d3c) · [`00b60d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d14.md#insn-00b60d50)

~~~diff
- 00b60aa0 ["INT_ADD", "register:40f0:8", ["const:b60aa0:8", "const:4:8"]]
- 00b60aa0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b60d24 ["INT_ADD", "register:40f0:8", ["const:b60d24:8", "const:4:8"]]
+ 00b60d24 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60aa0 bytes 00ec0394
+ 00b60d24 bytes 03ec0394
- 00b60ab8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b60ab8 ["INT_ADD", "register:40f0:8", ["const:b60ab8:8", "const:4:8"]]
- 00b60ab8 ["CALLIND", null, ["register:0:8"]]
+ 00b60d3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b60d3c ["INT_ADD", "register:40f0:8", ["const:b60d3c:8", "const:4:8"]]
+ 00b60d3c ["CALLIND", null, ["register:0:8"]]
- 00b60ab8 bytes 00013fd6
+ 00b60d3c bytes 00013fd6
- 00b60acc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b60acc ["INT_ADD", "register:40f0:8", ["const:b60acc:8", "const:4:8"]]
- 00b60acc ["CALLIND", null, ["register:0:8"]]
+ 00b60d50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b60d50 ["INT_ADD", "register:40f0:8", ["const:b60d50:8", "const:4:8"]]
+ 00b60d50 ["CALLIND", null, ["register:0:8"]]
- 00b60acc bytes 00013fd6
+ 00b60d50 bytes 00013fd6
~~~


<a id="compare-1735f0240da00f2b9e9689aca0c2e5a9"></a>

### [`00b60aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60aec.md) → [`00b60d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d70.md) _ZN8firebase26ReferenceCountedFutureImpl15ReferenceFutureERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b60b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60aec.md#insn-00b60b0c) · [`00b60b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60aec.md#insn-00b60b18) · [`00b60b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60aec.md#insn-00b60b64)
- 新版 [`00b60d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d70.md#insn-00b60d90) · [`00b60d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d70.md#insn-00b60d9c) · [`00b60de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60d70.md#insn-00b60de8)

~~~diff
- 00b60b0c ["INT_ADD", "register:40f0:8", ["const:b60b0c:8", "const:4:8"]]
- 00b60b0c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b60d90 ["INT_ADD", "register:40f0:8", ["const:b60d90:8", "const:4:8"]]
+ 00b60d90 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60b0c bytes e5eb0394
+ 00b60d90 bytes e8eb0394
- 00b60b18 ["INT_ADD", "register:40f0:8", ["const:b60b18:8", "const:4:8"]]
- 00b60b18 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b60d9c ["INT_ADD", "register:40f0:8", ["const:b60d9c:8", "const:4:8"]]
+ 00b60d9c ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60b18 bytes e2eb0394
+ 00b60d9c bytes e5eb0394
- 00b60b64 ["INT_ADD", "register:40f0:8", ["const:b60b64:8", "const:4:8"]]
- 00b60b64 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b60de8 ["INT_ADD", "register:40f0:8", ["const:b60de8:8", "const:4:8"]]
+ 00b60de8 ["CALL", null, ["callee:00c5bd40:8"]]
- 00b60b64 bytes d3eb0394
+ 00b60de8 bytes d6eb0394
~~~


<a id="compare-3582799366df9e08f6869e1313648707"></a>

### [`00b60b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60b88.md) → [`00b60e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60e0c.md) _ZN8firebase26ReferenceCountedFutureImpl13ReleaseFutureERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c670.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c900.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b60ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60b88.md#insn-00b60ba8) · [`00b60c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60b88.md#insn-00b60c00) · [`00b60c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60b88.md#insn-00b60c78)
- 新版 [`00b60e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60e0c.md#insn-00b60e2c) · [`00b60e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60e0c.md#insn-00b60e84) · [`00b60efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60e0c.md#insn-00b60efc)

~~~diff
- 00b60ba8 ["INT_ADD", "register:40f0:8", ["const:b60ba8:8", "const:4:8"]]
- 00b60ba8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b60e2c ["INT_ADD", "register:40f0:8", ["const:b60e2c:8", "const:4:8"]]
+ 00b60e2c ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60ba8 bytes beeb0394
+ 00b60e2c bytes c1eb0394
- 00b60c00 ["INT_ADD", "register:40f0:8", ["const:b60c00:8", "const:4:8"]]
- 00b60c00 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b60e84 ["INT_ADD", "register:40f0:8", ["const:b60e84:8", "const:4:8"]]
+ 00b60e84 ["CALL", null, ["callee:00c5c330:8"]]
- 00b60c00 bytes 28ed0394
+ 00b60e84 bytes 2bed0394
- 00b60c78 ["INT_ADD", "register:40f0:8", ["const:b60c78:8", "const:4:8"]]
- 00b60c78 ["CALL", null, ["callee:00c5c900:8"]]
+ 00b60efc ["INT_ADD", "register:40f0:8", ["const:b60efc:8", "const:4:8"]]
+ 00b60efc ["CALL", null, ["callee:00c5c900:8"]]
- 00b60c78 bytes 7eee0394
+ 00b60efc bytes 81ee0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c119efdd11b0f08f7cbde6f0fad43e2"></a>

### [`00b60cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60cac.md) → [`00b60f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60f30.md) _ZNK8firebase26ReferenceCountedFutureImpl15GetFutureStatusERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b60ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60cac.md#insn-00b60ccc) · [`00b60cd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60cac.md#insn-00b60cd8) · [`00b60d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60cac.md#insn-00b60d18)
- 新版 [`00b60f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60f30.md#insn-00b60f50) · [`00b60f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60f30.md#insn-00b60f5c) · [`00b60f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60f30.md#insn-00b60f9c)

~~~diff
- 00b60ccc ["INT_ADD", "register:40f0:8", ["const:b60ccc:8", "const:4:8"]]
- 00b60ccc ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b60f50 ["INT_ADD", "register:40f0:8", ["const:b60f50:8", "const:4:8"]]
+ 00b60f50 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60ccc bytes 75eb0394
+ 00b60f50 bytes 78eb0394
- 00b60cd8 ["INT_ADD", "register:40f0:8", ["const:b60cd8:8", "const:4:8"]]
- 00b60cd8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b60f5c ["INT_ADD", "register:40f0:8", ["const:b60f5c:8", "const:4:8"]]
+ 00b60f5c ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60cd8 bytes 72eb0394
+ 00b60f5c bytes 75eb0394
- 00b60d18 ["INT_ADD", "register:40f0:8", ["const:b60d18:8", "const:4:8"]]
- 00b60d18 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b60f9c ["INT_ADD", "register:40f0:8", ["const:b60f9c:8", "const:4:8"]]
+ 00b60f9c ["CALL", null, ["callee:00c5bd40:8"]]
- 00b60d18 bytes 66eb0394
+ 00b60f9c bytes 69eb0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af4bd2b70dfdfe4c1747477a55ed69d5"></a>

### [`00b60d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60d54.md) → [`00b60fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60fd8.md) _ZNK8firebase26ReferenceCountedFutureImpl14GetFutureErrorERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b60d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60d54.md#insn-00b60d74) · [`00b60d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60d54.md#insn-00b60d80) · [`00b60dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60d54.md#insn-00b60dc0)
- 新版 [`00b60ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60fd8.md#insn-00b60ff8) · [`00b61004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60fd8.md#insn-00b61004) · [`00b61044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60fd8.md#insn-00b61044)

~~~diff
- 00b60d74 ["INT_ADD", "register:40f0:8", ["const:b60d74:8", "const:4:8"]]
- 00b60d74 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b60ff8 ["INT_ADD", "register:40f0:8", ["const:b60ff8:8", "const:4:8"]]
+ 00b60ff8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60d74 bytes 4beb0394
+ 00b60ff8 bytes 4eeb0394
- 00b60d80 ["INT_ADD", "register:40f0:8", ["const:b60d80:8", "const:4:8"]]
- 00b60d80 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b61004 ["INT_ADD", "register:40f0:8", ["const:b61004:8", "const:4:8"]]
+ 00b61004 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60d80 bytes 48eb0394
+ 00b61004 bytes 4beb0394
- 00b60dc0 ["INT_ADD", "register:40f0:8", ["const:b60dc0:8", "const:4:8"]]
- 00b60dc0 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b61044 ["INT_ADD", "register:40f0:8", ["const:b61044:8", "const:4:8"]]
+ 00b61044 ["CALL", null, ["callee:00c5bd40:8"]]
- 00b60dc0 bytes 3ceb0394
+ 00b61044 bytes 3feb0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e58d238be36221e592822812829f3931"></a>

### [`00b60ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60ebc.md) → [`00b61140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61140.md) _ZNK8firebase26ReferenceCountedFutureImpl15GetFutureResultERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b60edc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60ebc.md#insn-00b60edc) · [`00b60ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60ebc.md#insn-00b60ee8) · [`00b60f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60ebc.md#insn-00b60f28)
- 新版 [`00b61160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61140.md#insn-00b61160) · [`00b6116c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61140.md#insn-00b6116c) · [`00b611ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61140.md#insn-00b611ac)

~~~diff
- 00b60edc ["INT_ADD", "register:40f0:8", ["const:b60edc:8", "const:4:8"]]
- 00b60edc ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b61160 ["INT_ADD", "register:40f0:8", ["const:b61160:8", "const:4:8"]]
+ 00b61160 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60edc bytes f1ea0394
+ 00b61160 bytes f4ea0394
- 00b60ee8 ["INT_ADD", "register:40f0:8", ["const:b60ee8:8", "const:4:8"]]
- 00b60ee8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b6116c ["INT_ADD", "register:40f0:8", ["const:b6116c:8", "const:4:8"]]
+ 00b6116c ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60ee8 bytes eeea0394
+ 00b6116c bytes f1ea0394
- 00b60f28 ["INT_ADD", "register:40f0:8", ["const:b60f28:8", "const:4:8"]]
- 00b60f28 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b611ac ["INT_ADD", "register:40f0:8", ["const:b611ac:8", "const:4:8"]]
+ 00b611ac ["CALL", null, ["callee:00c5bd40:8"]]
- 00b60f28 bytes e2ea0394
+ 00b611ac bytes e5ea0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a10533cf084e997cad209fb9fe25fa70"></a>

### [`00b60f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60f6c.md) → [`00b611f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b611f0.md) _ZN8firebase26ReferenceCountedFutureImpl21AddCompletionCallbackERKNS_12FutureHandleEPFvRKNS_10FutureBaseEPvES7_PFvS7_Eb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bf30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf30.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c1c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b60fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60f6c.md#insn-00b60fa8) · [`00b60fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60f6c.md#insn-00b60fc4) · [`00b60fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b60f6c.md#insn-00b60fd0)
- 新版 [`00b6122c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b611f0.md#insn-00b6122c) · [`00b61248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b611f0.md#insn-00b61248) · [`00b61254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b611f0.md#insn-00b61254)

~~~diff
- 00b60fa8 ["INT_ADD", "register:40f0:8", ["const:b60fa8:8", "const:4:8"]]
- 00b60fa8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b6122c ["INT_ADD", "register:40f0:8", ["const:b6122c:8", "const:4:8"]]
+ 00b6122c ["CALL", null, ["callee:00c591c0:8"]]
- 00b60fa8 bytes e2df0394
+ 00b6122c bytes e5df0394
- 00b60fc4 ["INT_ADD", "register:40f0:8", ["const:b60fc4:8", "const:4:8"]]
- 00b60fc4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b61248 ["INT_ADD", "register:40f0:8", ["const:b61248:8", "const:4:8"]]
+ 00b61248 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60fc4 bytes b7ea0394
+ 00b61248 bytes baea0394
- 00b60fd0 ["INT_ADD", "register:40f0:8", ["const:b60fd0:8", "const:4:8"]]
- 00b60fd0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b61254 ["INT_ADD", "register:40f0:8", ["const:b61254:8", "const:4:8"]]
+ 00b61254 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b60fd0 bytes b4ea0394
+ 00b61254 bytes b7ea0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-217f8383eeafb73589b41cdd8c5dca7c"></a>

### [`00b61120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61120.md) → [`00b613a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b613a4.md) _ZN8firebase26ReferenceCountedFutureImpl24RemoveCompletionCallbackERKNS_12FutureHandleENS_6detail24CompletionCallbackHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b61158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61120.md#insn-00b61158) · [`00b61164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61120.md#insn-00b61164) · [`00b611a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61120.md#insn-00b611a4)
- 新版 [`00b613dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b613a4.md#insn-00b613dc) · [`00b613e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b613a4.md#insn-00b613e8) · [`00b61428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b613a4.md#insn-00b61428)

~~~diff
- 00b61158 ["INT_ADD", "register:40f0:8", ["const:b61158:8", "const:4:8"]]
- 00b61158 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b613dc ["INT_ADD", "register:40f0:8", ["const:b613dc:8", "const:4:8"]]
+ 00b613dc ["CALL", null, ["callee:00c5bd30:8"]]
- 00b61158 bytes 52ea0394
+ 00b613dc bytes 55ea0394
- 00b61164 ["INT_ADD", "register:40f0:8", ["const:b61164:8", "const:4:8"]]
- 00b61164 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b613e8 ["INT_ADD", "register:40f0:8", ["const:b613e8:8", "const:4:8"]]
+ 00b613e8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b61164 bytes 4fea0394
+ 00b613e8 bytes 52ea0394
- 00b611a4 ["INT_ADD", "register:40f0:8", ["const:b611a4:8", "const:4:8"]]
- 00b611a4 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b61428 ["INT_ADD", "register:40f0:8", ["const:b61428:8", "const:4:8"]]
+ 00b61428 ["CALL", null, ["callee:00c5bd40:8"]]
- 00b611a4 bytes 43ea0394
+ 00b61428 bytes 46ea0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-367ac2e6ee4d0b44d7d8feef15e852fd"></a>

### [`00b61524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61524.md) → [`00b617a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617a8.md) FUN_00b617a8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b61314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61314.md) · 呼出先 1件 [`00b621bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b621bc.md)
- 新版 呼出元 1件 [`00b61598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61598.md) · 呼出先 1件 [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b61558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61524.md#insn-00b61558)
- 新版 [`00b617dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617a8.md#insn-00b617dc)

~~~diff
- 00b61558 ["INT_ADD", "register:40f0:8", ["const:b61558:8", "const:4:8"]]
- 00b61558 ["CALL", null, ["callee:00b62440:8"]]
+ 00b617dc ["INT_ADD", "register:40f0:8", ["const:b617dc:8", "const:4:8"]]
+ 00b617dc ["CALL", null, ["callee:00b62440:8"]]
- 00b61558 bytes 19030094
+ 00b617dc bytes 19030094
~~~


<a id="compare-51cbb00b3495114f784dd989a700c0f7"></a>

### [`00b6155c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b6155c.md) → [`00b617e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617e0.md) FUN_00b617e0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b61314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61314.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00b61598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61598.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b61598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b6155c.md#insn-00b61598)
- 新版 [`00b6181c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617e0.md#insn-00b6181c)

~~~diff
- 00b61598 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b61598 ["INT_ADD", "register:40f0:8", ["const:b61598:8", "const:4:8"]]
- 00b61598 ["CALLIND", null, ["register:0:8"]]
+ 00b6181c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6181c ["INT_ADD", "register:40f0:8", ["const:b6181c:8", "const:4:8"]]
+ 00b6181c ["CALLIND", null, ["register:0:8"]]
- 00b61598 bytes 00013fd6
+ 00b6181c bytes 00013fd6
~~~


<a id="compare-b14d2624c5aaf0b724e46fe96522c0dd"></a>

### [`00b615ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b615ac.md) → [`00b61830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61830.md) _ZNK8firebase26ReferenceCountedFutureImpl14IsSafeToDeleteEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cd80.md) · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5d010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d010.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b615c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b615ac.md#insn-00b615c4) · [`00b61658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b615ac.md#insn-00b61658)
- 新版 [`00b61848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61830.md#insn-00b61848) · [`00b618dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61830.md#insn-00b618dc)

~~~diff
- 00b615c4 ["INT_ADD", "register:40f0:8", ["const:b615c4:8", "const:4:8"]]
- 00b615c4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b61848 ["INT_ADD", "register:40f0:8", ["const:b61848:8", "const:4:8"]]
+ 00b61848 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b615c4 bytes 37e90394
+ 00b61848 bytes 3ae90394
- 00b61658 ["INT_ADD", "register:40f0:8", ["const:b61658:8", "const:4:8"]]
- 00b61658 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b618dc ["INT_ADD", "register:40f0:8", ["const:b618dc:8", "const:4:8"]]
+ 00b618dc ["CALL", null, ["callee:00c5bd40:8"]]
- 00b61658 bytes 16e90394
+ 00b618dc bytes 19e90394
~~~


<a id="compare-0fbe7b34c94436a351e0d9d91e278540"></a>

### [`00b6166c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b6166c.md) → [`00b618f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b618f0.md) _ZNK8firebase26ReferenceCountedFutureImpl17IsRunningCallbackEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b61684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b6166c.md#insn-00b61684) · [`00b61690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b6166c.md#insn-00b61690)
- 新版 [`00b61908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b618f0.md#insn-00b61908) · [`00b61914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b618f0.md#insn-00b61914)

~~~diff
- 00b61684 ["INT_ADD", "register:40f0:8", ["const:b61684:8", "const:4:8"]]
- 00b61684 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b61908 ["INT_ADD", "register:40f0:8", ["const:b61908:8", "const:4:8"]]
+ 00b61908 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b61684 bytes 07e90394
+ 00b61908 bytes 0ae90394
- 00b61690 ["INT_ADD", "register:40f0:8", ["const:b61690:8", "const:4:8"]]
- 00b61690 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b61914 ["INT_ADD", "register:40f0:8", ["const:b61914:8", "const:4:8"]]
+ 00b61914 ["CALL", null, ["callee:00c5bd40:8"]]
- 00b61690 bytes 08e90394
+ 00b61914 bytes 0be90394
~~~


<a id="compare-fa77e123a817fd5bb84f89e83d4b26cc"></a>

### [`00b616a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b616a4.md) → [`00b61928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61928.md) _ZNK8firebase26ReferenceCountedFutureImpl22IsReferencedExternallyEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b616c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b616a4.md#insn-00b616c8) · [`00b61770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b616a4.md#insn-00b61770) · [`00b61794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b616a4.md#insn-00b61794)
- 新版 [`00b6194c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61928.md#insn-00b6194c) · [`00b619f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61928.md#insn-00b619f4) · [`00b61a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61928.md#insn-00b61a18)

~~~diff
- 00b616c8 ["INT_ADD", "register:40f0:8", ["const:b616c8:8", "const:4:8"]]
- 00b616c8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b6194c ["INT_ADD", "register:40f0:8", ["const:b6194c:8", "const:4:8"]]
+ 00b6194c ["CALL", null, ["callee:00c5bd30:8"]]
- 00b616c8 bytes f6e80394
+ 00b6194c bytes f9e80394
- 00b61770 ["INT_ADD", "register:40f0:8", ["const:b61770:8", "const:4:8"]]
- 00b61770 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b619f4 ["INT_ADD", "register:40f0:8", ["const:b619f4:8", "const:4:8"]]
+ 00b619f4 ["CALL", null, ["callee:00c5bd40:8"]]
- 00b61770 bytes d0e80394
+ 00b619f4 bytes d3e80394
- 00b61794 ["INT_ADD", "register:40f0:8", ["const:b61794:8", "const:4:8"]]
- 00b61794 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b61a18 ["INT_ADD", "register:40f0:8", ["const:b61a18:8", "const:4:8"]]
+ 00b61a18 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b61794 bytes c3e80394
+ 00b61a18 bytes c6e80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77e7917799b577d7aa323011d3166b9d"></a>

### [`00b61df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61df0.md) → [`00b62074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62074.md) _ZN8firebase26ReferenceCountedFutureImpl18ForceReleaseFutureERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cd60.md) · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5cff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cff0.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b61e10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61df0.md#insn-00b61e10) · [`00b61e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61df0.md#insn-00b61e1c) · [`00b61e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61df0.md#insn-00b61e60)
- 新版 [`00b62094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62074.md#insn-00b62094) · [`00b620a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62074.md#insn-00b620a0) · [`00b620e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62074.md#insn-00b620e4)

~~~diff
- 00b61e10 ["INT_ADD", "register:40f0:8", ["const:b61e10:8", "const:4:8"]]
- 00b61e10 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b62094 ["INT_ADD", "register:40f0:8", ["const:b62094:8", "const:4:8"]]
+ 00b62094 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b61e10 bytes 24e70394
+ 00b62094 bytes 27e70394
- 00b61e1c ["INT_ADD", "register:40f0:8", ["const:b61e1c:8", "const:4:8"]]
- 00b61e1c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b620a0 ["INT_ADD", "register:40f0:8", ["const:b620a0:8", "const:4:8"]]
+ 00b620a0 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b61e1c bytes 21e70394
+ 00b620a0 bytes 24e70394
- 00b61e60 ["INT_ADD", "register:40f0:8", ["const:b61e60:8", "const:4:8"]]
- 00b61e60 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b620e4 ["INT_ADD", "register:40f0:8", ["const:b620e4:8", "const:4:8"]]
+ 00b620e4 ["CALL", null, ["callee:00c5bd40:8"]]
- 00b61e60 bytes 14e70394
+ 00b620e4 bytes 17e70394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-792a20d5604a70ff50f094e3657daf05"></a>

### [`00b61ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61ea8.md) → [`00b6212c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b6212c.md) _ZN8firebase26ReferenceCountedFutureImpl12MarkOrphanedEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b61ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61ea8.md#insn-00b61ec0)
- 新版 [`00b62144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b6212c.md#insn-00b62144)

~~~diff
- 00b61ec0 ["INT_ADD", "register:40f0:8", ["const:b61ec0:8", "const:4:8"]]
- 00b61ec0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b62144 ["INT_ADD", "register:40f0:8", ["const:b62144:8", "const:4:8"]]
+ 00b62144 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b61ec0 bytes f8e60394
+ 00b62144 bytes fbe60394
~~~


<a id="compare-db9d2f76de1ddd1d52ddeb53e1842bdb"></a>

### [`00b61f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61f44.md) → [`00b621c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c8.md) _ZN8firebase12FutureHandleD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00b62440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62440.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) · 呼出先 1件 [`00c5bcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcb0.md)
- 新版 呼出元 2件 [`00b626c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b626c4.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) · 呼出先 1件 [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b61f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61f44.md#insn-00b61f64)
- 新版 [`00b621e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c8.md#insn-00b621e8)

~~~diff
- 00b61f64 ["INT_ADD", "register:40f0:8", ["const:b61f64:8", "const:4:8"]]
- 00b61f64 ["CALL", null, ["callee:00c5bf40:8"]]
+ 00b621e8 ["INT_ADD", "register:40f0:8", ["const:b621e8:8", "const:4:8"]]
+ 00b621e8 ["CALL", null, ["callee:00c5bf40:8"]]
- 00b61f64 bytes 53e70394
+ 00b621e8 bytes 56e70394
~~~


<a id="compare-6261954013027c6e395aa6939e444707"></a>

### [`00b62174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62174.md) → [`00b623f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b623f8.md) _ZN8firebase12FutureHandle6DetachEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5be90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be90.md) · 呼出先 1件 [`00c5bcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcb0.md)
- 新版 呼出元 1件 [`00c5c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c120.md) · 呼出先 1件 [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b62194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62174.md#insn-00b62194) · [`00b621a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62174.md#insn-00b621a8)
- 新版 [`00b62418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b623f8.md#insn-00b62418) · [`00b6242c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b623f8.md#insn-00b6242c)

~~~diff
- 00b62194 ["INT_ADD", "register:40f0:8", ["const:b62194:8", "const:4:8"]]
- 00b62194 ["CALL", null, ["callee:00c5bf40:8"]]
+ 00b62418 ["INT_ADD", "register:40f0:8", ["const:b62418:8", "const:4:8"]]
+ 00b62418 ["CALL", null, ["callee:00c5bf40:8"]]
- 00b62194 bytes c7e60394
+ 00b62418 bytes cae60394
- 00b621a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b621a8 ["INT_ADD", "register:40f0:8", ["const:b621a8:8", "const:4:8"]]
- 00b621a8 ["CALLIND", null, ["register:0:8"]]
+ 00b6242c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6242c ["INT_ADD", "register:40f0:8", ["const:b6242c:8", "const:4:8"]]
+ 00b6242c ["CALLIND", null, ["register:0:8"]]
- 00b621a8 bytes 00013fd6
+ 00b6242c bytes 00013fd6
~~~


<a id="compare-5599fcfb46fc5fb8254a3e9c4e07344f"></a>

### [`00b621bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b621bc.md) → [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md) FUN_00b62440

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`00b61524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61524.md) [`00b692d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b692d0.md) [`00bb50a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb50a0.md) [`00bca520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca520.md) [`00bca6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca6e4.md) · 呼出先 1件 [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 7件 [`00b617a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617a8.md) [`00b69554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69554.md) [`00bb5324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb5324.md) [`00bca7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca7a4.md) [`00bca968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca968.md) · 呼出先 1件 [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b621c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b621bc.md#insn-00b621c4)
- 新版 [`00b62448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md#insn-00b62448)

~~~diff
- 00b621c4 ["INT_ADD", "register:40f0:8", ["const:b621c4:8", "const:4:8"]]
- 00b621c4 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b62448 ["INT_ADD", "register:40f0:8", ["const:b62448:8", "const:4:8"]]
+ 00b62448 ["CALL", null, ["callee:00c5c470:8"]]
- 00b621c4 bytes 07e80394
+ 00b62448 bytes 0ae80394
~~~


<a id="compare-4ca984e13c8c740c52a045bf433951ed"></a>

### [`00b623b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b623b0.md) → [`00b62634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62634.md) FUN_00b62634

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b5fd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5fd60.md) · 呼出先 4件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb40.md) [`00c5bcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcb0.md)
- 新版 呼出元 1件 [`00b5ffe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5ffe4.md) · 呼出先 4件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b623c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b623b0.md#insn-00b623c4) · [`00b623dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b623b0.md#insn-00b623dc) · [`00b623f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b623b0.md#insn-00b623f0)
- 新版 [`00b62648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62634.md#insn-00b62648) · [`00b62660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62634.md#insn-00b62660) · [`00b62674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62634.md#insn-00b62674)

~~~diff
- 00b623c4 ["INT_ADD", "register:40f0:8", ["const:b623c4:8", "const:4:8"]]
- 00b623c4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b62648 ["INT_ADD", "register:40f0:8", ["const:b62648:8", "const:4:8"]]
+ 00b62648 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b623c4 bytes b7e50394
+ 00b62648 bytes bae50394
- 00b623dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b623dc ["INT_ADD", "register:40f0:8", ["const:b623dc:8", "const:4:8"]]
- 00b623dc ["CALLIND", null, ["register:0:8"]]
+ 00b62660 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b62660 ["INT_ADD", "register:40f0:8", ["const:b62660:8", "const:4:8"]]
+ 00b62660 ["CALLIND", null, ["register:0:8"]]
- 00b623dc bytes 00013fd6
+ 00b62660 bytes 00013fd6
- 00b623f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b623f0 ["INT_ADD", "register:40f0:8", ["const:b623f0:8", "const:4:8"]]
- 00b623f0 ["CALLIND", null, ["register:0:8"]]
+ 00b62674 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b62674 ["INT_ADD", "register:40f0:8", ["const:b62674:8", "const:4:8"]]
+ 00b62674 ["CALLIND", null, ["register:0:8"]]
- 00b623f0 bytes 00013fd6
+ 00b62674 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d53167723a6eb3dee19ab990d8f81fc2"></a>

### [`00b629dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b629dc.md) → [`00b62c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62c60.md) _ZN8firebase17ModuleInitializer20InitializeLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b629fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b629dc.md#insn-00b629fc) · [`00b62a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b629dc.md#insn-00b62a08) · [`00b62a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b629dc.md#insn-00b62a14)
- 新版 [`00b62c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62c60.md#insn-00b62c80) · [`00b62c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62c60.md#insn-00b62c8c) · [`00b62c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62c60.md#insn-00b62c98)

~~~diff
- 00b629fc ["INT_ADD", "register:40f0:8", ["const:b629fc:8", "const:4:8"]]
- 00b629fc ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b62c80 ["INT_ADD", "register:40f0:8", ["const:b62c80:8", "const:4:8"]]
+ 00b62c80 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b629fc bytes 29e40394
+ 00b62c80 bytes 2ce40394
- 00b62a08 ["INT_ADD", "register:40f0:8", ["const:b62a08:8", "const:4:8"]]
- 00b62a08 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b62c8c ["INT_ADD", "register:40f0:8", ["const:b62c8c:8", "const:4:8"]]
+ 00b62c8c ["CALL", null, ["callee:00c5bd40:8"]]
- 00b62a08 bytes 2ae40394
+ 00b62c8c bytes 2de40394
- 00b62a14 ["INT_ADD", "register:40f0:8", ["const:b62a14:8", "const:4:8"]]
- 00b62a14 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00b62c98 ["INT_ADD", "register:40f0:8", ["const:b62c98:8", "const:4:8"]]
+ 00b62c98 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00b62a14 bytes bfe40394
+ 00b62c98 bytes c2e40394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5fc2a9289861121bf8224c97b278a91c"></a>

### [`00b635fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b635fc.md) → [`00b63880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63880.md) _ZN8firebase16StaticFutureData13CreateNewDataEPKvi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5bce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bce0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bf70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b63610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b635fc.md#insn-00b63610) · [`00b6361c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b635fc.md#insn-00b6361c)
- 新版 [`00b63894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63880.md#insn-00b63894) · [`00b638a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63880.md#insn-00b638a0)

~~~diff
- 00b63610 ["INT_ADD", "register:40f0:8", ["const:b63610:8", "const:4:8"]]
- 00b63610 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b63894 ["INT_ADD", "register:40f0:8", ["const:b63894:8", "const:4:8"]]
+ 00b63894 ["CALL", null, ["callee:00c591c0:8"]]
- 00b63610 bytes 48d60394
+ 00b63894 bytes 4bd60394
- 00b6361c ["INT_ADD", "register:40f0:8", ["const:b6361c:8", "const:4:8"]]
- 00b6361c ["CALL", null, ["callee:00c5bf70:8"]]
+ 00b638a0 ["INT_ADD", "register:40f0:8", ["const:b638a0:8", "const:4:8"]]
+ 00b638a0 ["CALL", null, ["callee:00c5bf70:8"]]
- 00b6361c bytes b1e10394
+ 00b638a0 bytes b4e10394
~~~


<a id="compare-33d97bd5175899899efa1a038305733d"></a>

### [`00b63630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63630.md) → [`00b638b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b638b4.md) _ZN8firebase11SplitStringERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md) [`00c5c6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c6f0.md) [`00c5c890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c890.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c5c980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c980.md) [`00c5cb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b636f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63630.md#insn-00b636f4) · [`00b6371c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63630.md#insn-00b6371c) · [`00b63758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63630.md#insn-00b63758)
- 新版 [`00b63978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b638b4.md#insn-00b63978) · [`00b639a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b638b4.md#insn-00b639a0) · [`00b639dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b638b4.md#insn-00b639dc)

~~~diff
- 00b636f4 ["INT_ADD", "register:40f0:8", ["const:b636f4:8", "const:4:8"]]
- 00b636f4 ["CALL", null, ["callee:00c59300:8"]]
+ 00b63978 ["INT_ADD", "register:40f0:8", ["const:b63978:8", "const:4:8"]]
+ 00b63978 ["CALL", null, ["callee:00c59300:8"]]
- 00b636f4 bytes 5fd60394
+ 00b63978 bytes 62d60394
- 00b6371c ["INT_ADD", "register:40f0:8", ["const:b6371c:8", "const:4:8"]]
- 00b6371c ["CALL", null, ["callee:00c5cb20:8"]]
+ 00b639a0 ["INT_ADD", "register:40f0:8", ["const:b639a0:8", "const:4:8"]]
+ 00b639a0 ["CALL", null, ["callee:00c5cb20:8"]]
- 00b6371c bytes 5de40394
+ 00b639a0 bytes 60e40394
- 00b63758 ["INT_ADD", "register:40f0:8", ["const:b63758:8", "const:4:8"]]
- 00b63758 ["CALL", null, ["callee:00c5c980:8"]]
+ 00b639dc ["INT_ADD", "register:40f0:8", ["const:b639dc:8", "const:4:8"]]
+ 00b639dc ["CALL", null, ["callee:00c5c980:8"]]
- 00b63758 bytes e6e30394
+ 00b639dc bytes e9e30394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68c49a134e9a5eff0cfa96e87006beb1"></a>

### [`00b638e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b638e0.md) → [`00b63b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63b64.md) FUN_00b63b64

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b63840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63840.md) · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5ce60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ce60.md)
- 新版 呼出元 1件 [`00b63ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ac4.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5d0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d0f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6395c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b638e0.md#insn-00b6395c) · [`00b63980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b638e0.md#insn-00b63980)
- 新版 [`00b63be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63b64.md#insn-00b63be0) · [`00b63c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63b64.md#insn-00b63c04)

~~~diff
- 00b6395c ["INT_ADD", "register:40f0:8", ["const:b6395c:8", "const:4:8"]]
- 00b6395c ["CALL", null, ["callee:00c5d0f0:8"]]
+ 00b63be0 ["INT_ADD", "register:40f0:8", ["const:b63be0:8", "const:4:8"]]
+ 00b63be0 ["CALL", null, ["callee:00c5d0f0:8"]]
- 00b6395c bytes 41e50394
+ 00b63be0 bytes 44e50394
- 00b63980 ["INT_ADD", "register:40f0:8", ["const:b63980:8", "const:4:8"]]
- 00b63980 ["CALL", null, ["callee:00c59210:8"]]
+ 00b63c04 ["INT_ADD", "register:40f0:8", ["const:b63c04:8", "const:4:8"]]
+ 00b63c04 ["CALL", null, ["callee:00c59210:8"]]
- 00b63980 bytes 80d50394
+ 00b63c04 bytes 83d50394
~~~


<a id="compare-d8b497f3b5860d668366f15dc435b715"></a>

### [`00b63aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63aec.md) → [`00b63d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63d70.md) _ZNSt6__ndk16vectorIPFN8firebase10InitResultEPNS1_3AppEPvENS_9allocatorIS7_EEE21__push_back_slow_pathIRKS7_EEvOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ce50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ce50.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d0e0.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b63b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63aec.md#insn-00b63b50) · [`00b63b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63aec.md#insn-00b63b5c) · [`00b63b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63aec.md#insn-00b63b88)
- 新版 [`00b63dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63d70.md#insn-00b63dd4) · [`00b63de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63d70.md#insn-00b63de0) · [`00b63e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63d70.md#insn-00b63e0c)

~~~diff
- 00b63b50 ["INT_ADD", "register:40f0:8", ["const:b63b50:8", "const:4:8"]]
- 00b63b50 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b63dd4 ["INT_ADD", "register:40f0:8", ["const:b63dd4:8", "const:4:8"]]
+ 00b63dd4 ["CALL", null, ["callee:00c5c470:8"]]
- 00b63b50 bytes a4e10394
+ 00b63dd4 bytes a7e10394
- 00b63b5c ["INT_ADD", "register:40f0:8", ["const:b63b5c:8", "const:4:8"]]
- 00b63b5c ["CALL", null, ["callee:00c591c0:8"]]
+ 00b63de0 ["INT_ADD", "register:40f0:8", ["const:b63de0:8", "const:4:8"]]
+ 00b63de0 ["CALL", null, ["callee:00c591c0:8"]]
- 00b63b5c bytes f5d40394
+ 00b63de0 bytes f8d40394
- 00b63b88 ["INT_ADD", "register:40f0:8", ["const:b63b88:8", "const:4:8"]]
- 00b63b88 ["CALL", null, ["callee:00c59330:8"]]
+ 00b63e0c ["INT_ADD", "register:40f0:8", ["const:b63e0c:8", "const:4:8"]]
+ 00b63e0c ["CALL", null, ["callee:00c59330:8"]]
- 00b63b88 bytes 46d50394
+ 00b63e0c bytes 49d50394
~~~


<a id="compare-51f76eaae5275b280f92fc7ab2d32474"></a>

### [`00b63bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63bd4.md) → [`00b63e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63e58.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase10InitResultEEENS_19__map_value_co

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ce20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ce20.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5ce20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ce20.md)
- 新版 呼出元 1件 [`00c5d0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d0b0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d0b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b63bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63bd4.md#insn-00b63bf0) · [`00b63bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63bd4.md#insn-00b63bfc) · [`00b63c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63bd4.md#insn-00b63c0c)
- 新版 [`00b63e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63e58.md#insn-00b63e74) · [`00b63e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63e58.md#insn-00b63e80) · [`00b63e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63e58.md#insn-00b63e90)

~~~diff
- 00b63bf0 ["INT_ADD", "register:40f0:8", ["const:b63bf0:8", "const:4:8"]]
- 00b63bf0 ["CALL", null, ["callee:00c5d0b0:8"]]
+ 00b63e74 ["INT_ADD", "register:40f0:8", ["const:b63e74:8", "const:4:8"]]
+ 00b63e74 ["CALL", null, ["callee:00c5d0b0:8"]]
- 00b63bf0 bytes 8ce40394
+ 00b63e74 bytes 8fe40394
- 00b63bfc ["INT_ADD", "register:40f0:8", ["const:b63bfc:8", "const:4:8"]]
- 00b63bfc ["CALL", null, ["callee:00c5d0b0:8"]]
+ 00b63e80 ["INT_ADD", "register:40f0:8", ["const:b63e80:8", "const:4:8"]]
+ 00b63e80 ["CALL", null, ["callee:00c5d0b0:8"]]
- 00b63bfc bytes 89e40394
+ 00b63e80 bytes 8ce40394
- 00b63c0c ["INT_ADD", "register:40f0:8", ["const:b63c0c:8", "const:4:8"]]
- 00b63c0c ["CALL", null, ["callee:00c591e0:8"]]
+ 00b63e90 ["INT_ADD", "register:40f0:8", ["const:b63e90:8", "const:4:8"]]
+ 00b63e90 ["CALL", null, ["callee:00c591e0:8"]]
- 00b63c0c bytes d1d40394
+ 00b63e90 bytes d4d40394
~~~


<a id="compare-fb03111f287322c307e7fa1c26f4faf5"></a>

### [`00b63c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63c24.md) → [`00b63ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ea8.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase10InitResultEEENS_19__map_value_co

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ce10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ce10.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5d0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d0a0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b63cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63c24.md#insn-00b63cc0) · [`00b63d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63c24.md#insn-00b63d00)
- 新版 [`00b63f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ea8.md#insn-00b63f44) · [`00b63f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ea8.md#insn-00b63f84)

~~~diff
- 00b63cc0 ["INT_ADD", "register:40f0:8", ["const:b63cc0:8", "const:4:8"]]
- 00b63cc0 ["CALL", null, ["callee:00c59380:8"]]
+ 00b63f44 ["INT_ADD", "register:40f0:8", ["const:b63f44:8", "const:4:8"]]
+ 00b63f44 ["CALL", null, ["callee:00c59380:8"]]
- 00b63cc0 bytes 0cd50394
+ 00b63f44 bytes 0fd50394
- 00b63d00 ["INT_ADD", "register:40f0:8", ["const:b63d00:8", "const:4:8"]]
- 00b63d00 ["CALL", null, ["callee:00c59380:8"]]
+ 00b63f84 ["INT_ADD", "register:40f0:8", ["const:b63f84:8", "const:4:8"]]
+ 00b63f84 ["CALL", null, ["callee:00c59380:8"]]
- 00b63d00 bytes fcd40394
+ 00b63f84 bytes ffd40394
~~~


<a id="compare-c19f08bbded6f6c22ce71f4b5154dbee"></a>

### [`00b63d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63d44.md) → [`00b63fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63fc8.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN8firebase11AppCallbackEEENS_19__map_value_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ce40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ce40.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5d0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d0d0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b63ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63d44.md#insn-00b63ddc) · [`00b63e24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63d44.md#insn-00b63e24)
- 新版 [`00b64060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63fc8.md#insn-00b64060) · [`00b640a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63fc8.md#insn-00b640a8)

~~~diff
- 00b63ddc ["INT_ADD", "register:40f0:8", ["const:b63ddc:8", "const:4:8"]]
- 00b63ddc ["CALL", null, ["callee:00c59380:8"]]
+ 00b64060 ["INT_ADD", "register:40f0:8", ["const:b64060:8", "const:4:8"]]
+ 00b64060 ["CALL", null, ["callee:00c59380:8"]]
- 00b63ddc bytes c5d40394
+ 00b64060 bytes c8d40394
- 00b63e24 ["INT_ADD", "register:40f0:8", ["const:b63e24:8", "const:4:8"]]
- 00b63e24 ["CALL", null, ["callee:00c59380:8"]]
+ 00b640a8 ["INT_ADD", "register:40f0:8", ["const:b640a8:8", "const:4:8"]]
+ 00b640a8 ["CALL", null, ["callee:00c59380:8"]]
- 00b63e24 bytes b3d40394
+ 00b640a8 bytes b6d40394
~~~


<a id="compare-d616705a09e0ffc58c033b97a044567f"></a>

### [`00b63e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63e58.md) → [`00b640dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b640dc.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN8firebase11AppCallbackEEENS_19__map_value_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ce30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ce30.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5d0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d0c0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b63ef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63e58.md#insn-00b63ef4) · [`00b63f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63e58.md#insn-00b63f34)
- 新版 [`00b64178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b640dc.md#insn-00b64178) · [`00b641b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b640dc.md#insn-00b641b8)

~~~diff
- 00b63ef4 ["INT_ADD", "register:40f0:8", ["const:b63ef4:8", "const:4:8"]]
- 00b63ef4 ["CALL", null, ["callee:00c59380:8"]]
+ 00b64178 ["INT_ADD", "register:40f0:8", ["const:b64178:8", "const:4:8"]]
+ 00b64178 ["CALL", null, ["callee:00c59380:8"]]
- 00b63ef4 bytes 7fd40394
+ 00b64178 bytes 82d40394
- 00b63f34 ["INT_ADD", "register:40f0:8", ["const:b63f34:8", "const:4:8"]]
- 00b63f34 ["CALL", null, ["callee:00c59380:8"]]
+ 00b641b8 ["INT_ADD", "register:40f0:8", ["const:b641b8:8", "const:4:8"]]
+ 00b641b8 ["CALL", null, ["callee:00c59380:8"]]
- 00b63f34 bytes 6fd40394
+ 00b641b8 bytes 72d40394
~~~


<a id="compare-5499b7f3e788beda64a982023b6a9e87"></a>

### [`00b65984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65984.md) → [`00b65c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65c08.md) FUN_00b65c08

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b657e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b657e0.md) · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1f0.md)
- 新版 呼出元 1件 [`00b65a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a64.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b659f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65984.md#insn-00b659f4) · [`00b65a18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65984.md#insn-00b65a18)
- 新版 [`00b65c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65c08.md#insn-00b65c78) · [`00b65c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65c08.md#insn-00b65c9c)

~~~diff
- 00b659f4 ["INT_ADD", "register:40f0:8", ["const:b659f4:8", "const:4:8"]]
- 00b659f4 ["CALL", null, ["callee:00c5c480:8"]]
+ 00b65c78 ["INT_ADD", "register:40f0:8", ["const:b65c78:8", "const:4:8"]]
+ 00b65c78 ["CALL", null, ["callee:00c5c480:8"]]
- 00b659f4 bytes ffd90394
+ 00b65c78 bytes 02da0394
- 00b65a18 ["INT_ADD", "register:40f0:8", ["const:b65a18:8", "const:4:8"]]
- 00b65a18 ["CALL", null, ["callee:00c59210:8"]]
+ 00b65c9c ["INT_ADD", "register:40f0:8", ["const:b65c9c:8", "const:4:8"]]
+ 00b65c9c ["CALL", null, ["callee:00c59210:8"]]
- 00b65a18 bytes 5acd0394
+ 00b65c9c bytes 5dcd0394
~~~


<a id="compare-7ed92d76158d9a031719fc7d6c517d79"></a>

### [`00b65ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65ed0.md) → [`00b66154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66154.md) _ZNSt6__ndk16vectorIN8firebase7VariantENS_9allocatorIS2_EEE6assignIPS2_EENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constru

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ced0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ced0.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b990.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d160.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b65f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65ed0.md#insn-00b65f40) · [`00b65f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65ed0.md#insn-00b65f80) · [`00b65fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65ed0.md#insn-00b65fb4)
- 新版 [`00b661c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66154.md#insn-00b661c4) · [`00b66204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66154.md#insn-00b66204) · [`00b66238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66154.md#insn-00b66238)

~~~diff
- 00b65f40 ["INT_ADD", "register:40f0:8", ["const:b65f40:8", "const:4:8"]]
- 00b65f40 ["CALL", null, ["callee:00c5bb60:8"]]
+ 00b661c4 ["INT_ADD", "register:40f0:8", ["const:b661c4:8", "const:4:8"]]
+ 00b661c4 ["CALL", null, ["callee:00c5bb60:8"]]
- 00b65f40 bytes 64d60394
+ 00b661c4 bytes 67d60394
- 00b65f80 ["INT_ADD", "register:40f0:8", ["const:b65f80:8", "const:4:8"]]
- 00b65f80 ["CALL", null, ["callee:00c5bc20:8"]]
+ 00b66204 ["INT_ADD", "register:40f0:8", ["const:b66204:8", "const:4:8"]]
+ 00b66204 ["CALL", null, ["callee:00c5bc20:8"]]
- 00b65f80 bytes 84d60394
+ 00b66204 bytes 87d60394
- 00b65fb4 ["INT_ADD", "register:40f0:8", ["const:b65fb4:8", "const:4:8"]]
- 00b65fb4 ["CALL", null, ["callee:00c5bc20:8"]]
+ 00b66238 ["INT_ADD", "register:40f0:8", ["const:b66238:8", "const:4:8"]]
+ 00b66238 ["CALL", null, ["callee:00c5bc20:8"]]
- 00b65fb4 bytes 77d60394
+ 00b66238 bytes 7ad60394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-033e5ecfd7a7db78ebdc451ad28ad36d"></a>

### [`00b660b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b660b8.md) → [`00b6633c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6633c.md) _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE14__ass

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cea0.md) · 呼出先 5件 [`00c5b990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b990.md) [`00c5c640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c640.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md) [`00c5ceb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ceb0.md) [`00c5cec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cec0.md)
- 新版 呼出元 1件 [`00c5d130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d130.md) · 呼出先 5件 [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md) [`00c5c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8d0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5d140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d140.md) [`00c5d150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d150.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b66194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b660b8.md#insn-00b66194) · [`00b661a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b660b8.md#insn-00b661a0) · [`00b661cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b660b8.md#insn-00b661cc)
- 新版 [`00b66418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6633c.md#insn-00b66418) · [`00b66424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6633c.md#insn-00b66424) · [`00b66450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6633c.md#insn-00b66450)

~~~diff
- 00b66194 ["INT_ADD", "register:40f0:8", ["const:b66194:8", "const:4:8"]]
- 00b66194 ["CALL", null, ["callee:00c5bc20:8"]]
+ 00b66418 ["INT_ADD", "register:40f0:8", ["const:b66418:8", "const:4:8"]]
+ 00b66418 ["CALL", null, ["callee:00c5bc20:8"]]
- 00b66194 bytes ffd50394
+ 00b66418 bytes 02d60394
- 00b661a0 ["INT_ADD", "register:40f0:8", ["const:b661a0:8", "const:4:8"]]
- 00b661a0 ["CALL", null, ["callee:00c5bc20:8"]]
+ 00b66424 ["INT_ADD", "register:40f0:8", ["const:b66424:8", "const:4:8"]]
+ 00b66424 ["CALL", null, ["callee:00c5bc20:8"]]
- 00b661a0 bytes fcd50394
+ 00b66424 bytes ffd50394
- 00b661cc ["INT_ADD", "register:40f0:8", ["const:b661cc:8", "const:4:8"]]
- 00b661cc ["CALL", null, ["callee:00c5c8d0:8"]]
+ 00b66450 ["INT_ADD", "register:40f0:8", ["const:b66450:8", "const:4:8"]]
+ 00b66450 ["CALL", null, ["callee:00c5c8d0:8"]]
- 00b661cc bytes 1dd90394
+ 00b66450 bytes 20d90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b75d78176a1e24d4d291367bc7426b3"></a>

### [`00b663ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b663ac.md) → [`00b66630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66630.md) _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destro

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cec0.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5cec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cec0.md)
- 新版 呼出元 1件 [`00c5d150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d150.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5d150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d150.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b663c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b663ac.md#insn-00b663c8) · [`00b663d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b663ac.md#insn-00b663d4) · [`00b663e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b663ac.md#insn-00b663e4)
- 新版 [`00b6664c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66630.md#insn-00b6664c) · [`00b66658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66630.md#insn-00b66658) · [`00b66668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66630.md#insn-00b66668)

~~~diff
- 00b663c8 ["INT_ADD", "register:40f0:8", ["const:b663c8:8", "const:4:8"]]
- 00b663c8 ["CALL", null, ["callee:00c5d150:8"]]
+ 00b6664c ["INT_ADD", "register:40f0:8", ["const:b6664c:8", "const:4:8"]]
+ 00b6664c ["CALL", null, ["callee:00c5d150:8"]]
- 00b663c8 bytes beda0394
+ 00b6664c bytes c1da0394
- 00b663d4 ["INT_ADD", "register:40f0:8", ["const:b663d4:8", "const:4:8"]]
- 00b663d4 ["CALL", null, ["callee:00c5d150:8"]]
+ 00b66658 ["INT_ADD", "register:40f0:8", ["const:b66658:8", "const:4:8"]]
+ 00b66658 ["CALL", null, ["callee:00c5d150:8"]]
- 00b663d4 bytes bbda0394
+ 00b66658 bytes beda0394
- 00b663e4 ["INT_ADD", "register:40f0:8", ["const:b663e4:8", "const:4:8"]]
- 00b663e4 ["CALL", null, ["callee:00c5bb60:8"]]
+ 00b66668 ["INT_ADD", "register:40f0:8", ["const:b66668:8", "const:4:8"]]
+ 00b66668 ["CALL", null, ["callee:00c5bb60:8"]]
- 00b663e4 bytes 3bd50394
+ 00b66668 bytes 3ed50394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebd782e4fe257dbcaef18c6b94ab47f5"></a>

### [`00b66408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66408.md) → [`00b6668c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6668c.md) _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE15__emp

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ceb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ceb0.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5b990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b990.md) [`00c5c640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c640.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md)
- 新版 呼出元 1件 [`00c5d140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d140.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md) [`00c5c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8d0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b66424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66408.md#insn-00b66424) · [`00b6643c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66408.md#insn-00b6643c) · [`00b6644c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66408.md#insn-00b6644c)
- 新版 [`00b666a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6668c.md#insn-00b666a8) · [`00b666c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6668c.md#insn-00b666c0) · [`00b666d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6668c.md#insn-00b666d0)

~~~diff
- 00b66424 ["INT_ADD", "register:40f0:8", ["const:b66424:8", "const:4:8"]]
- 00b66424 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b666a8 ["INT_ADD", "register:40f0:8", ["const:b666a8:8", "const:4:8"]]
+ 00b666a8 ["CALL", null, ["callee:00c591c0:8"]]
- 00b66424 bytes c3ca0394
+ 00b666a8 bytes c6ca0394
- 00b6643c ["INT_ADD", "register:40f0:8", ["const:b6643c:8", "const:4:8"]]
- 00b6643c ["CALL", null, ["callee:00c5bc20:8"]]
+ 00b666c0 ["INT_ADD", "register:40f0:8", ["const:b666c0:8", "const:4:8"]]
+ 00b666c0 ["CALL", null, ["callee:00c5bc20:8"]]
- 00b6643c bytes 55d50394
+ 00b666c0 bytes 58d50394
- 00b6644c ["INT_ADD", "register:40f0:8", ["const:b6644c:8", "const:4:8"]]
- 00b6644c ["CALL", null, ["callee:00c5bc20:8"]]
+ 00b666d0 ["INT_ADD", "register:40f0:8", ["const:b666d0:8", "const:4:8"]]
+ 00b666d0 ["CALL", null, ["callee:00c5bc20:8"]]
- 00b6644c bytes 51d50394
+ 00b666d0 bytes 54d50394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb54bb12150c91c75d28b9cfa0caa4fe"></a>

### [`00b67c88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67c88.md) → [`00b67f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67f0c.md) _ZN8firebase3AppD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c860.md) · 呼出先 7件 [`0087ac8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087a/0087ac8c.md) [`00b67ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67ad8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c260.md) [`00c5c460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c460.md)
- 新版 呼出元 1件 [`00c5caf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5caf0.md) · 呼出先 7件 [`0087aff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087aff4.md) [`00b67d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4f0.md) [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b67c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67c88.md#insn-00b67c9c) · [`00b67ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67c88.md#insn-00b67ca8) · [`00b67cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67c88.md#insn-00b67cbc)
- 新版 [`00b67f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67f0c.md#insn-00b67f20) · [`00b67f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67f0c.md#insn-00b67f2c) · [`00b67f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67f0c.md#insn-00b67f40)

~~~diff
- 00b67c9c ["INT_ADD", "register:40f0:8", ["const:b67c9c:8", "const:4:8"]]
- 00b67c9c ["CALL", null, ["callee:00c5ca90:8"]]
+ 00b67f20 ["INT_ADD", "register:40f0:8", ["const:b67f20:8", "const:4:8"]]
+ 00b67f20 ["CALL", null, ["callee:00c5ca90:8"]]
- 00b67c9c bytes d9d20394
+ 00b67f20 bytes dcd20394
- 00b67ca8 ["INT_ADD", "register:40f0:8", ["const:b67ca8:8", "const:4:8"]]
- 00b67ca8 ["CALL", null, ["callee:00c5c6f0:8"]]
+ 00b67f2c ["INT_ADD", "register:40f0:8", ["const:b67f2c:8", "const:4:8"]]
+ 00b67f2c ["CALL", null, ["callee:00c5c6f0:8"]]
- 00b67ca8 bytes eed10394
+ 00b67f2c bytes f1d10394
- 00b67cbc ["INT_ADD", "register:40f0:8", ["const:b67cbc:8", "const:4:8"]]
- 00b67cbc ["CALL", null, ["callee:00c5c4f0:8"]]
+ 00b67f40 ["INT_ADD", "register:40f0:8", ["const:b67f40:8", "const:4:8"]]
+ 00b67f40 ["CALL", null, ["callee:00c5c4f0:8"]]
- 00b67cbc bytes 69d10394
+ 00b67f40 bytes 6cd10394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad6be64077732762cb81485adbcd41da"></a>

### [`00b692d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b692d0.md) → [`00b69554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69554.md) _ZN8firebase28CallAfterEnsureMethodsCachedEP7_JNIEnvP8_jobjectNSt6__ndk18functionIFvvEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00b621bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b621bc.md) [`00b674e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b674e4.md) [`00b67ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67ad8.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md) [`00b67768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md) [`00b67d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b692e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b692d0.md#insn-00b692e4) · [`00b692fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b692d0.md#insn-00b692fc) · [`00b6931c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b692d0.md#insn-00b6931c)
- 新版 [`00b69568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69554.md#insn-00b69568) · [`00b69580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69554.md#insn-00b69580) · [`00b695a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69554.md#insn-00b695a0)

~~~diff
- 00b692e4 ["INT_ADD", "register:40f0:8", ["const:b692e4:8", "const:4:8"]]
- 00b692e4 ["CALL", null, ["callee:00b67768:8"]]
+ 00b69568 ["INT_ADD", "register:40f0:8", ["const:b69568:8", "const:4:8"]]
+ 00b69568 ["CALL", null, ["callee:00b67768:8"]]
- 00b692e4 bytes 80f8ff97
+ 00b69568 bytes 80f8ff97
- 00b692fc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b692fc ["INT_ADD", "register:40f0:8", ["const:b692fc:8", "const:4:8"]]
- 00b692fc ["CALLIND", null, ["register:0:8"]]
+ 00b69580 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b69580 ["INT_ADD", "register:40f0:8", ["const:b69580:8", "const:4:8"]]
+ 00b69580 ["CALLIND", null, ["register:0:8"]]
- 00b692fc bytes 00013fd6
+ 00b69580 bytes 00013fd6
- 00b6931c ["INT_ADD", "register:40f0:8", ["const:b6931c:8", "const:4:8"]]
- 00b6931c ["CALL", null, ["callee:00b62440:8"]]
+ 00b695a0 ["INT_ADD", "register:40f0:8", ["const:b695a0:8", "const:4:8"]]
+ 00b695a0 ["CALL", null, ["callee:00b62440:8"]]
- 00b6931c bytes a8e3ff97
+ 00b695a0 bytes a8e3ff97
~~~


<a id="compare-46011fb4b2be1e27a82c8abb88ae1a47"></a>

### [`00b69320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b69320.md) → [`00b695a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b695a4.md) _ZNK8firebase10AppOptionseqERKS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cf80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf80.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5d210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d210.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b693c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b69320.md#insn-00b693c8) · [`00b6946c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b69320.md#insn-00b6946c) · [`00b69510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b69320.md#insn-00b69510)
- 新版 [`00b6964c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b695a4.md#insn-00b6964c) · [`00b696f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b695a4.md#insn-00b696f0) · [`00b69794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b695a4.md#insn-00b69794)

~~~diff
- 00b693c8 ["INT_ADD", "register:40f0:8", ["const:b693c8:8", "const:4:8"]]
- 00b693c8 ["CALL", null, ["callee:00c59380:8"]]
+ 00b6964c ["INT_ADD", "register:40f0:8", ["const:b6964c:8", "const:4:8"]]
+ 00b6964c ["CALL", null, ["callee:00c59380:8"]]
- 00b693c8 bytes 4abf0394
+ 00b6964c bytes 4dbf0394
- 00b6946c ["INT_ADD", "register:40f0:8", ["const:b6946c:8", "const:4:8"]]
- 00b6946c ["CALL", null, ["callee:00c59380:8"]]
+ 00b696f0 ["INT_ADD", "register:40f0:8", ["const:b696f0:8", "const:4:8"]]
+ 00b696f0 ["CALL", null, ["callee:00c59380:8"]]
- 00b6946c bytes 21bf0394
+ 00b696f0 bytes 24bf0394
- 00b69510 ["INT_ADD", "register:40f0:8", ["const:b69510:8", "const:4:8"]]
- 00b69510 ["CALL", null, ["callee:00c59380:8"]]
+ 00b69794 ["INT_ADD", "register:40f0:8", ["const:b69794:8", "const:4:8"]]
+ 00b69794 ["CALL", null, ["callee:00c59380:8"]]
- 00b69510 bytes f8be0394
+ 00b69794 bytes fbbe0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70c05dfe3cf94d904e86d8213e0e9cfb"></a>

### [`00b6b8cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6b/00b6b8cc.md) → [`00b6bb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6b/00b6bb50.md) _ZN11flatbuffers6ParserD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c9b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c9b0.md) · 呼出先 13件 [`00540c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c30.md) [`0073a70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0073a/0073a70c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c940.md) [`00c5c950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c950.md)
- 新版 呼出元 1件 [`00c5cc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc40.md) · 呼出先 13件 [`00540c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c40.md) [`0073a718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a718.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cbd0.md) [`00c5cbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cbe0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6b8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6b/00b6b8cc.md#insn-00b6b8fc) · [`00b6b904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6b/00b6b8cc.md#insn-00b6b904) · [`00b6b958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6b/00b6b8cc.md#insn-00b6b958)
- 新版 [`00b6bb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6b/00b6bb50.md#insn-00b6bb80) · [`00b6bb88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6b/00b6bb50.md#insn-00b6bb88) · [`00b6bbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6b/00b6bb50.md#insn-00b6bbdc)

~~~diff
- 00b6b8fc ["INT_ADD", "register:40f0:8", ["const:b6b8fc:8", "const:4:8"]]
- 00b6b8fc ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6bb80 ["INT_ADD", "register:40f0:8", ["const:b6bb80:8", "const:4:8"]]
+ 00b6bb80 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6b8fc bytes 95b50394
+ 00b6bb80 bytes 98b50394
- 00b6b904 ["INT_ADD", "register:40f0:8", ["const:b6b904:8", "const:4:8"]]
- 00b6b904 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6bb88 ["INT_ADD", "register:40f0:8", ["const:b6bb88:8", "const:4:8"]]
+ 00b6bb88 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6b904 bytes 93b50394
+ 00b6bb88 bytes 96b50394
- 00b6b958 ["INT_ADD", "register:40f0:8", ["const:b6b958:8", "const:4:8"]]
- 00b6b958 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6bbdc ["INT_ADD", "register:40f0:8", ["const:b6bbdc:8", "const:4:8"]]
+ 00b6bbdc ["CALL", null, ["callee:00c591e0:8"]]
- 00b6b958 bytes 7eb50394
+ 00b6bbdc bytes 81b50394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a9d28a6f8db99ab75a4a6b5fc1549f2"></a>

### [`00b6bbc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6b/00b6bbc4.md) → [`00b6be48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6b/00b6be48.md) _ZN11flatbuffers10IDLOptionsD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c940.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5cbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cbd0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6bc10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6b/00b6bbc4.md#insn-00b6bc10) · [`00b6bc28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6b/00b6bbc4.md#insn-00b6bc28) · [`00b6bcd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6b/00b6bbc4.md#insn-00b6bcd8)
- 新版 [`00b6be94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6b/00b6be48.md#insn-00b6be94) · [`00b6beac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6b/00b6be48.md#insn-00b6beac) · [`00b6bf5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6b/00b6be48.md#insn-00b6bf5c)

~~~diff
- 00b6bc10 ["INT_ADD", "register:40f0:8", ["const:b6bc10:8", "const:4:8"]]
- 00b6bc10 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6be94 ["INT_ADD", "register:40f0:8", ["const:b6be94:8", "const:4:8"]]
+ 00b6be94 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6bc10 bytes d0b40394
+ 00b6be94 bytes d3b40394
- 00b6bc28 ["INT_ADD", "register:40f0:8", ["const:b6bc28:8", "const:4:8"]]
- 00b6bc28 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6beac ["INT_ADD", "register:40f0:8", ["const:b6beac:8", "const:4:8"]]
+ 00b6beac ["CALL", null, ["callee:00c591e0:8"]]
- 00b6bc28 bytes cab40394
+ 00b6beac bytes cdb40394
- 00b6bcd8 ["INT_ADD", "register:40f0:8", ["const:b6bcd8:8", "const:4:8"]]
- 00b6bcd8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6bf5c ["INT_ADD", "register:40f0:8", ["const:b6bf5c:8", "const:4:8"]]
+ 00b6bf5c ["CALL", null, ["callee:00c591e0:8"]]
- 00b6bcd8 bytes 9eb40394
+ 00b6bf5c bytes a1b40394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ffcb9259c17958cfe131819fc0873782"></a>

### [`00b6c088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6c088.md) → [`00b6c30c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c30c.md) _ZN11flatbuffers10IDLOptionsC2ERKS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c920.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md)
- 新版 呼出元 1件 [`00c5cbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cbb0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6c0c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6c088.md#insn-00b6c0c4) · [`00b6c0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6c088.md#insn-00b6c0d0) · [`00b6c0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6c088.md#insn-00b6c0ec)
- 新版 [`00b6c348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c30c.md#insn-00b6c348) · [`00b6c354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c30c.md#insn-00b6c354) · [`00b6c370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c30c.md#insn-00b6c370)

~~~diff
- 00b6c0c4 ["INT_ADD", "register:40f0:8", ["const:b6c0c4:8", "const:4:8"]]
- 00b6c0c4 ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00b6c348 ["INT_ADD", "register:40f0:8", ["const:b6c348:8", "const:4:8"]]
+ 00b6c348 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00b6c0c4 bytes 63c10394
+ 00b6c348 bytes 66c10394
- 00b6c0d0 ["INT_ADD", "register:40f0:8", ["const:b6c0d0:8", "const:4:8"]]
- 00b6c0d0 ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00b6c354 ["INT_ADD", "register:40f0:8", ["const:b6c354:8", "const:4:8"]]
+ 00b6c354 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00b6c0d0 bytes 60c10394
+ 00b6c354 bytes 63c10394
- 00b6c0ec ["INT_ADD", "register:40f0:8", ["const:b6c0ec:8", "const:4:8"]]
- 00b6c0ec ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00b6c370 ["INT_ADD", "register:40f0:8", ["const:b6c370:8", "const:4:8"]]
+ 00b6c370 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00b6c0ec bytes 59c10394
+ 00b6c370 bytes 5cc10394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6dadac7c69d266019a36bd1a162cde7d"></a>

### [`00b6c338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6c338.md) → [`00b6c5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c5bc.md) _ZNSt6__ndk16vectorIPN11flatbuffers9NamespaceENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb80.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5ce10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce10.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6c39c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6c338.md#insn-00b6c39c) · [`00b6c3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6c338.md#insn-00b6c3a8) · [`00b6c3d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6c338.md#insn-00b6c3d4)
- 新版 [`00b6c620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c5bc.md#insn-00b6c620) · [`00b6c62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c5bc.md#insn-00b6c62c) · [`00b6c658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c5bc.md#insn-00b6c658)

~~~diff
- 00b6c39c ["INT_ADD", "register:40f0:8", ["const:b6c39c:8", "const:4:8"]]
- 00b6c39c ["CALL", null, ["callee:00c5c470:8"]]
+ 00b6c620 ["INT_ADD", "register:40f0:8", ["const:b6c620:8", "const:4:8"]]
+ 00b6c620 ["CALL", null, ["callee:00c5c470:8"]]
- 00b6c39c bytes 91bf0394
+ 00b6c620 bytes 94bf0394
- 00b6c3a8 ["INT_ADD", "register:40f0:8", ["const:b6c3a8:8", "const:4:8"]]
- 00b6c3a8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b6c62c ["INT_ADD", "register:40f0:8", ["const:b6c62c:8", "const:4:8"]]
+ 00b6c62c ["CALL", null, ["callee:00c591c0:8"]]
- 00b6c3a8 bytes e2b20394
+ 00b6c62c bytes e5b20394
- 00b6c3d4 ["INT_ADD", "register:40f0:8", ["const:b6c3d4:8", "const:4:8"]]
- 00b6c3d4 ["CALL", null, ["callee:00c59330:8"]]
+ 00b6c658 ["INT_ADD", "register:40f0:8", ["const:b6c658:8", "const:4:8"]]
+ 00b6c658 ["CALL", null, ["callee:00c59330:8"]]
- 00b6c3d4 bytes 33b30394
+ 00b6c658 bytes 36b30394
~~~


<a id="compare-81833ed61a525abbded48f411d948216"></a>

### [`00b6c420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6c420.md) → [`00b6c6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c6a4.md) _ZNK8firebase3fbs14GoogleServices6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ca30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca30.md) · 呼出先 2件 [`00c5ca20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca20.md) [`00c5ca80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca80.md)
- 新版 呼出元 1件 [`00c5ccc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ccc0.md) · 呼出先 2件 [`00c5ccb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ccb0.md) [`00c5cd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6c564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6c420.md#insn-00b6c564) · [`00b6c68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6c420.md#insn-00b6c68c)
- 新版 [`00b6c7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c6a4.md#insn-00b6c7e8) · [`00b6c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c6a4.md#insn-00b6c910)

~~~diff
- 00b6c564 ["INT_ADD", "register:40f0:8", ["const:b6c564:8", "const:4:8"]]
- 00b6c564 ["CALL", null, ["callee:00c5ccb0:8"]]
+ 00b6c7e8 ["INT_ADD", "register:40f0:8", ["const:b6c7e8:8", "const:4:8"]]
+ 00b6c7e8 ["CALL", null, ["callee:00c5ccb0:8"]]
- 00b6c564 bytes 2fc10394
+ 00b6c7e8 bytes 32c10394
- 00b6c68c ["INT_ADD", "register:40f0:8", ["const:b6c68c:8", "const:4:8"]]
- 00b6c68c ["CALL", null, ["callee:00c5cd10:8"]]
+ 00b6c910 ["INT_ADD", "register:40f0:8", ["const:b6c910:8", "const:4:8"]]
+ 00b6c910 ["CALL", null, ["callee:00c5cd10:8"]]
- 00b6c68c bytes fdc00394
+ 00b6c910 bytes 00c10394
~~~


<a id="compare-d8d824b6154dc61e1043884beca5becd"></a>

### [`00b6cc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6cc20.md) → [`00b6cea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6cea4.md) _ZNK8firebase3fbs6Client6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ca80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca80.md) · 呼出先 4件 [`00c5c9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c9f0.md) [`00c5ca10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca10.md) [`00c5ca70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca70.md) [`00c5ca90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca90.md)
- 新版 呼出元 1件 [`00c5cd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd10.md) · 呼出先 4件 [`00c5cc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc80.md) [`00c5cca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cca0.md) [`00c5cd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd00.md) [`00c5cd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6cd64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6cc20.md#insn-00b6cd64) · [`00b6ce8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6cc20.md#insn-00b6ce8c) · [`00b6cfc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6c/00b6cc20.md#insn-00b6cfc8)
- 新版 [`00b6cfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6cea4.md#insn-00b6cfe8) · [`00b6d110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6cea4.md#insn-00b6d110) · [`00b6d24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6cea4.md#insn-00b6d24c)

~~~diff
- 00b6cd64 ["INT_ADD", "register:40f0:8", ["const:b6cd64:8", "const:4:8"]]
- 00b6cd64 ["CALL", null, ["callee:00c5cc80:8"]]
+ 00b6cfe8 ["INT_ADD", "register:40f0:8", ["const:b6cfe8:8", "const:4:8"]]
+ 00b6cfe8 ["CALL", null, ["callee:00c5cc80:8"]]
- 00b6cd64 bytes 23bf0394
+ 00b6cfe8 bytes 26bf0394
- 00b6ce8c ["INT_ADD", "register:40f0:8", ["const:b6ce8c:8", "const:4:8"]]
- 00b6ce8c ["CALL", null, ["callee:00c5cca0:8"]]
+ 00b6d110 ["INT_ADD", "register:40f0:8", ["const:b6d110:8", "const:4:8"]]
+ 00b6d110 ["CALL", null, ["callee:00c5cca0:8"]]
- 00b6ce8c bytes e1be0394
+ 00b6d110 bytes e4be0394
- 00b6cfc8 ["INT_ADD", "register:40f0:8", ["const:b6cfc8:8", "const:4:8"]]
- 00b6cfc8 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00b6d24c ["INT_ADD", "register:40f0:8", ["const:b6d24c:8", "const:4:8"]]
+ 00b6d24c ["CALL", null, ["callee:00c5cd00:8"]]
- 00b6cfc8 bytes aabe0394
+ 00b6d24c bytes adbe0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad8a4902122f4fa52afa79f389de81c0"></a>

### [`00b6d0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6d/00b6d0a8.md) → [`00b6d32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6d/00b6d32c.md) _ZNK8firebase3fbs10ClientInfo6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c9f0.md) · 呼出先 1件 [`00c5ca60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca60.md)
- 新版 呼出元 1件 [`00c5cc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc80.md) · 呼出先 1件 [`00c5ccf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ccf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6d2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6d/00b6d0a8.md#insn-00b6d2b8)
- 新版 [`00b6d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6d/00b6d32c.md#insn-00b6d53c)

~~~diff
- 00b6d2b8 ["INT_ADD", "register:40f0:8", ["const:b6d2b8:8", "const:4:8"]]
- 00b6d2b8 ["CALL", null, ["callee:00c5ccf0:8"]]
+ 00b6d53c ["INT_ADD", "register:40f0:8", ["const:b6d53c:8", "const:4:8"]]
+ 00b6d53c ["CALL", null, ["callee:00c5ccf0:8"]]
- 00b6d2b8 bytes eabd0394
+ 00b6d53c bytes edbd0394
~~~


<a id="compare-e6a046d87f9b735619cd66615b496975"></a>

### [`00b6d494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6d/00b6d494.md) → [`00b6d718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6d/00b6d718.md) _ZNK8firebase3fbs11OAuthClient6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ca10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca10.md) · 呼出先 1件 [`00c5ca00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca00.md)
- 新版 呼出元 1件 [`00c5cca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cca0.md) · 呼出先 1件 [`00c5cc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6d6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6d/00b6d494.md#insn-00b6d6e4)
- 新版 [`00b6d968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6d/00b6d718.md#insn-00b6d968)

~~~diff
- 00b6d6e4 ["INT_ADD", "register:40f0:8", ["const:b6d6e4:8", "const:4:8"]]
- 00b6d6e4 ["CALL", null, ["callee:00c5cc90:8"]]
+ 00b6d968 ["INT_ADD", "register:40f0:8", ["const:b6d968:8", "const:4:8"]]
+ 00b6d968 ["CALL", null, ["callee:00c5cc90:8"]]
- 00b6d6e4 bytes c7bc0394
+ 00b6d968 bytes cabc0394
~~~


<a id="compare-27da9310db3f060160b1cc59de9ecae4"></a>

### [`00b6db44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6d/00b6db44.md) → [`00b6ddc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6d/00b6ddc8.md) _ZNK8firebase3fbs8Services6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ca90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca90.md) · 呼出先 2件 [`00c5c9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c9e0.md) [`00c5ca40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca40.md)
- 新版 呼出元 1件 [`00c5cd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd20.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc70.md) [`00c5ccd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ccd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6dc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6d/00b6db44.md#insn-00b6dc80) · [`00b6de98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6d/00b6db44.md#insn-00b6de98)
- 新版 [`00b6df04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6d/00b6ddc8.md#insn-00b6df04) · [`00b6e11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6d/00b6ddc8.md#insn-00b6e11c)

~~~diff
- 00b6dc80 ["INT_ADD", "register:40f0:8", ["const:b6dc80:8", "const:4:8"]]
- 00b6dc80 ["CALL", null, ["callee:00c5ccd0:8"]]
+ 00b6df04 ["INT_ADD", "register:40f0:8", ["const:b6df04:8", "const:4:8"]]
+ 00b6df04 ["CALL", null, ["callee:00c5ccd0:8"]]
- 00b6dc80 bytes 70bb0394
+ 00b6df04 bytes 73bb0394
- 00b6de98 ["INT_ADD", "register:40f0:8", ["const:b6de98:8", "const:4:8"]]
- 00b6de98 ["CALL", null, ["callee:00c5cc70:8"]]
+ 00b6e11c ["INT_ADD", "register:40f0:8", ["const:b6e11c:8", "const:4:8"]]
+ 00b6e11c ["CALL", null, ["callee:00c5cc70:8"]]
- 00b6de98 bytes d2ba0394
+ 00b6e11c bytes d5ba0394
~~~


<a id="compare-02ed826ad9ee540a1f45e760b888878f"></a>

### [`00b6dec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6d/00b6dec4.md) → [`00b6e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e148.md) _ZNK8firebase3fbs16AnalyticsService6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ca40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca40.md) · 呼出先 1件 [`00c5ca50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca50.md)
- 新版 呼出元 1件 [`00c5ccd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ccd0.md) · 呼出先 1件 [`00c5cce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6e030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6d/00b6dec4.md#insn-00b6e030)
- 新版 [`00b6e2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e148.md#insn-00b6e2b4)

~~~diff
- 00b6e030 ["INT_ADD", "register:40f0:8", ["const:b6e030:8", "const:4:8"]]
- 00b6e030 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b6e2b4 ["INT_ADD", "register:40f0:8", ["const:b6e2b4:8", "const:4:8"]]
+ 00b6e2b4 ["CALL", null, ["callee:00c5cce0:8"]]
- 00b6e030 bytes 88ba0394
+ 00b6e2b4 bytes 8bba0394
~~~


<a id="compare-3114ce7f14295c14d0ce5e98e7d95ace"></a>

### [`00b6e20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e20c.md) → [`00b6e490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e490.md) _ZNK8firebase3fbs10AdsService6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c9e0.md) · 呼出先 1件 [`00c5ca40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ca40.md)
- 新版 呼出元 1件 [`00c5cc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc70.md) · 呼出先 1件 [`00c5ccd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ccd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6e53c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e20c.md#insn-00b6e53c)
- 新版 [`00b6e7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e490.md#insn-00b6e7c0)

~~~diff
- 00b6e53c ["INT_ADD", "register:40f0:8", ["const:b6e53c:8", "const:4:8"]]
- 00b6e53c ["CALL", null, ["callee:00c5ccd0:8"]]
+ 00b6e7c0 ["INT_ADD", "register:40f0:8", ["const:b6e7c0:8", "const:4:8"]]
+ 00b6e7c0 ["CALL", null, ["callee:00c5ccd0:8"]]
- 00b6e53c bytes 41b90394
+ 00b6e7c0 bytes 44b90394
~~~


<a id="compare-6cbd9e8cc67f6f3250bdc8eb3b562c99"></a>

### [`00b6e56c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e56c.md) → [`00b6e7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e7f0.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EED2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c990.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cab0.md) [`00c5cee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cee0.md)
- 新版 呼出元 1件 [`00c5cc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc20.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd40.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6e58c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e56c.md#insn-00b6e58c) · [`00b6e594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e56c.md#insn-00b6e594) · [`00b6e5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e56c.md#insn-00b6e5b4)
- 新版 [`00b6e810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e7f0.md#insn-00b6e810) · [`00b6e818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e7f0.md#insn-00b6e818) · [`00b6e838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e7f0.md#insn-00b6e838)

~~~diff
- 00b6e58c ["INT_ADD", "register:40f0:8", ["const:b6e58c:8", "const:4:8"]]
- 00b6e58c ["CALL", null, ["callee:00c5cd40:8"]]
+ 00b6e810 ["INT_ADD", "register:40f0:8", ["const:b6e810:8", "const:4:8"]]
+ 00b6e810 ["CALL", null, ["callee:00c5cd40:8"]]
- 00b6e58c bytes 49b90394
+ 00b6e810 bytes 4cb90394
- 00b6e594 ["INT_ADD", "register:40f0:8", ["const:b6e594:8", "const:4:8"]]
- 00b6e594 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6e818 ["INT_ADD", "register:40f0:8", ["const:b6e818:8", "const:4:8"]]
+ 00b6e818 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6e594 bytes 6faa0394
+ 00b6e818 bytes 72aa0394
- 00b6e5b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b6e5b4 ["INT_ADD", "register:40f0:8", ["const:b6e5b4:8", "const:4:8"]]
- 00b6e5b4 ["CALLIND", null, ["register:0:8"]]
+ 00b6e838 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6e838 ["INT_ADD", "register:40f0:8", ["const:b6e838:8", "const:4:8"]]
+ 00b6e838 ["CALLIND", null, ["register:0:8"]]
- 00b6e5b4 bytes 00013fd6
+ 00b6e838 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1605c1aad06b23d11ac562c62b5c7f1d"></a>

### [`00b6e5f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e5f8.md) → [`00b6e87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e87c.md) _ZN11flatbuffers11SymbolTableINS_10ServiceDefEED2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c950.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c910.md) [`00c5cad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cad0.md) [`00c5cb20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb20.md)
- 新版 呼出元 1件 [`00c5cbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cbe0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cba0.md) [`00c5cd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd60.md) [`00c5cdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6e628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e5f8.md#insn-00b6e628) · [`00b6e650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e5f8.md#insn-00b6e650) · [`00b6e658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e5f8.md#insn-00b6e658)
- 新版 [`00b6e8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e87c.md#insn-00b6e8ac) · [`00b6e8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e87c.md#insn-00b6e8d4) · [`00b6e8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e87c.md#insn-00b6e8dc)

~~~diff
- 00b6e628 ["INT_ADD", "register:40f0:8", ["const:b6e628:8", "const:4:8"]]
- 00b6e628 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6e8ac ["INT_ADD", "register:40f0:8", ["const:b6e8ac:8", "const:4:8"]]
+ 00b6e8ac ["CALL", null, ["callee:00c591e0:8"]]
- 00b6e628 bytes 4aaa0394
+ 00b6e8ac bytes 4daa0394
- 00b6e650 ["INT_ADD", "register:40f0:8", ["const:b6e650:8", "const:4:8"]]
- 00b6e650 ["CALL", null, ["callee:00c5cdb0:8"]]
+ 00b6e8d4 ["INT_ADD", "register:40f0:8", ["const:b6e8d4:8", "const:4:8"]]
+ 00b6e8d4 ["CALL", null, ["callee:00c5cdb0:8"]]
- 00b6e650 bytes 34b90394
+ 00b6e8d4 bytes 37b90394
- 00b6e658 ["INT_ADD", "register:40f0:8", ["const:b6e658:8", "const:4:8"]]
- 00b6e658 ["CALL", null, ["callee:00c5cba0:8"]]
+ 00b6e8dc ["INT_ADD", "register:40f0:8", ["const:b6e8dc:8", "const:4:8"]]
+ 00b6e8dc ["CALL", null, ["callee:00c5cba0:8"]]
- 00b6e658 bytes aeb80394
+ 00b6e8dc bytes b1b80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d5323225da165de5626d3024027f0e1"></a>

### [`00b6e6e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e6e0.md) → [`00b6e964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e964.md) _ZN11flatbuffers11SymbolTableINS_7EnumDefEED2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c960.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c910.md) [`00c5c9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c9c0.md) [`00c5cb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb00.md) [`00c5cb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb10.md)
- 新版 呼出元 1件 [`00c5cbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cbf0.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cba0.md) [`00c5cc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc50.md) [`00c5cd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd90.md) [`00c5cda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6e710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e6e0.md#insn-00b6e710) · [`00b6e738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e6e0.md#insn-00b6e738) · [`00b6e740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e6e0.md#insn-00b6e740)
- 新版 [`00b6e994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e964.md#insn-00b6e994) · [`00b6e9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e964.md#insn-00b6e9bc) · [`00b6e9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6e964.md#insn-00b6e9c4)

~~~diff
- 00b6e710 ["INT_ADD", "register:40f0:8", ["const:b6e710:8", "const:4:8"]]
- 00b6e710 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6e994 ["INT_ADD", "register:40f0:8", ["const:b6e994:8", "const:4:8"]]
+ 00b6e994 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6e710 bytes 10aa0394
+ 00b6e994 bytes 13aa0394
- 00b6e738 ["INT_ADD", "register:40f0:8", ["const:b6e738:8", "const:4:8"]]
- 00b6e738 ["CALL", null, ["callee:00c5cda0:8"]]
+ 00b6e9bc ["INT_ADD", "register:40f0:8", ["const:b6e9bc:8", "const:4:8"]]
+ 00b6e9bc ["CALL", null, ["callee:00c5cda0:8"]]
- 00b6e738 bytes f6b80394
+ 00b6e9bc bytes f9b80394
- 00b6e740 ["INT_ADD", "register:40f0:8", ["const:b6e740:8", "const:4:8"]]
- 00b6e740 ["CALL", null, ["callee:00c5cba0:8"]]
+ 00b6e9c4 ["INT_ADD", "register:40f0:8", ["const:b6e9c4:8", "const:4:8"]]
+ 00b6e9c4 ["CALL", null, ["callee:00c5cba0:8"]]
- 00b6e740 bytes 74b80394
+ 00b6e9c4 bytes 77b80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa15fd906224d6e187299695438fc9c0"></a>

### [`00b6e7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e7c8.md) → [`00b6ea4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ea4c.md) _ZN11flatbuffers11SymbolTableINS_9StructDefEED2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c980.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c910.md) [`00c5c970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c970.md) [`00c5cb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb40.md)
- 新版 呼出元 1件 [`00c5cc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc10.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cba0.md) [`00c5cc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc00.md) [`00c5cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6e7f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e7c8.md#insn-00b6e7f4) · [`00b6e814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e7c8.md#insn-00b6e814) · [`00b6e81c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e7c8.md#insn-00b6e81c)
- 新版 [`00b6ea78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ea4c.md#insn-00b6ea78) · [`00b6ea98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ea4c.md#insn-00b6ea98) · [`00b6eaa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ea4c.md#insn-00b6eaa0)

~~~diff
- 00b6e7f4 ["INT_ADD", "register:40f0:8", ["const:b6e7f4:8", "const:4:8"]]
- 00b6e7f4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6ea78 ["INT_ADD", "register:40f0:8", ["const:b6ea78:8", "const:4:8"]]
+ 00b6ea78 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6e7f4 bytes d7a90394
+ 00b6ea78 bytes daa90394
- 00b6e814 ["INT_ADD", "register:40f0:8", ["const:b6e814:8", "const:4:8"]]
- 00b6e814 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6ea98 ["INT_ADD", "register:40f0:8", ["const:b6ea98:8", "const:4:8"]]
+ 00b6ea98 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6e814 bytes cfa90394
+ 00b6ea98 bytes d2a90394
- 00b6e81c ["INT_ADD", "register:40f0:8", ["const:b6e81c:8", "const:4:8"]]
- 00b6e81c ["CALL", null, ["callee:00c5cc00:8"]]
+ 00b6eaa0 ["INT_ADD", "register:40f0:8", ["const:b6eaa0:8", "const:4:8"]]
+ 00b6eaa0 ["CALL", null, ["callee:00c5cc00:8"]]
- 00b6e81c bytes 55b80394
+ 00b6eaa0 bytes 58b80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43140438af24bb30cde6b31736d62ca4"></a>

### [`00b6e884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e884.md) → [`00b6eb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb08.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_3setIN11flatbuffers12IncludedFileENS_4les

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cac0.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5caa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cac0.md)
- 新版 呼出元 1件 [`00c5cd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd50.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd30.md) [`00c5cd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6e8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e884.md#insn-00b6e8a0) · [`00b6e8ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e884.md#insn-00b6e8ac) · [`00b6e8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e884.md#insn-00b6e8b8)
- 新版 [`00b6eb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb08.md#insn-00b6eb24) · [`00b6eb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb08.md#insn-00b6eb30) · [`00b6eb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb08.md#insn-00b6eb3c)

~~~diff
- 00b6e8a0 ["INT_ADD", "register:40f0:8", ["const:b6e8a0:8", "const:4:8"]]
- 00b6e8a0 ["CALL", null, ["callee:00c5cd50:8"]]
+ 00b6eb24 ["INT_ADD", "register:40f0:8", ["const:b6eb24:8", "const:4:8"]]
+ 00b6eb24 ["CALL", null, ["callee:00c5cd50:8"]]
- 00b6e8a0 bytes 88b80394
+ 00b6eb24 bytes 8bb80394
- 00b6e8ac ["INT_ADD", "register:40f0:8", ["const:b6e8ac:8", "const:4:8"]]
- 00b6e8ac ["CALL", null, ["callee:00c5cd50:8"]]
+ 00b6eb30 ["INT_ADD", "register:40f0:8", ["const:b6eb30:8", "const:4:8"]]
+ 00b6eb30 ["CALL", null, ["callee:00c5cd50:8"]]
- 00b6e8ac bytes 85b80394
+ 00b6eb30 bytes 88b80394
- 00b6e8b8 ["INT_ADD", "register:40f0:8", ["const:b6e8b8:8", "const:4:8"]]
- 00b6e8b8 ["CALL", null, ["callee:00c5cd30:8"]]
+ 00b6eb3c ["INT_ADD", "register:40f0:8", ["const:b6eb3c:8", "const:4:8"]]
+ 00b6eb3c ["CALL", null, ["callee:00c5cd30:8"]]
- 00b6e8b8 bytes 7ab80394
+ 00b6eb3c bytes 7db80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e08c1c528213556cd039f4508e71e090"></a>

### [`00b6e8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e8e0.md) → [`00b6eb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb64.md) _ZNSt6__ndk16__treeIN11flatbuffers12IncludedFileENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5caa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5caa0.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5caa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5caa0.md)
- 新版 呼出元 1件 [`00c5cd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd30.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6e8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e8e0.md#insn-00b6e8fc) · [`00b6e908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e8e0.md#insn-00b6e908) · [`00b6e918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e8e0.md#insn-00b6e918)
- 新版 [`00b6eb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb64.md#insn-00b6eb80) · [`00b6eb8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb64.md#insn-00b6eb8c) · [`00b6eb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb64.md#insn-00b6eb9c)

~~~diff
- 00b6e8fc ["INT_ADD", "register:40f0:8", ["const:b6e8fc:8", "const:4:8"]]
- 00b6e8fc ["CALL", null, ["callee:00c5cd30:8"]]
+ 00b6eb80 ["INT_ADD", "register:40f0:8", ["const:b6eb80:8", "const:4:8"]]
+ 00b6eb80 ["CALL", null, ["callee:00c5cd30:8"]]
- 00b6e8fc bytes 69b80394
+ 00b6eb80 bytes 6cb80394
- 00b6e908 ["INT_ADD", "register:40f0:8", ["const:b6e908:8", "const:4:8"]]
- 00b6e908 ["CALL", null, ["callee:00c5cd30:8"]]
+ 00b6eb8c ["INT_ADD", "register:40f0:8", ["const:b6eb8c:8", "const:4:8"]]
+ 00b6eb8c ["CALL", null, ["callee:00c5cd30:8"]]
- 00b6e908 bytes 66b80394
+ 00b6eb8c bytes 69b80394
- 00b6e918 ["INT_ADD", "register:40f0:8", ["const:b6e918:8", "const:4:8"]]
- 00b6e918 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6eb9c ["INT_ADD", "register:40f0:8", ["const:b6eb9c:8", "const:4:8"]]
+ 00b6eb9c ["CALL", null, ["callee:00c591e0:8"]]
- 00b6e918 bytes 8ea90394
+ 00b6eb9c bytes 91a90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed2b50a0bb48ab55fe331a002ecde2e6"></a>

### [`00b6e940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e940.md) → [`00b6ebc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ebc4.md) _ZNSt6__ndk16__treeINS_12__value_typeImNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareImS8_NS_4lessImEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cb50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb50.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cb50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb50.md)
- 新版 呼出元 1件 [`00c5cde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cde0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cde0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6e95c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e940.md#insn-00b6e95c) · [`00b6e968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e940.md#insn-00b6e968) · [`00b6e978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e940.md#insn-00b6e978)
- 新版 [`00b6ebe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ebc4.md#insn-00b6ebe0) · [`00b6ebec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ebc4.md#insn-00b6ebec) · [`00b6ebfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ebc4.md#insn-00b6ebfc)

~~~diff
- 00b6e95c ["INT_ADD", "register:40f0:8", ["const:b6e95c:8", "const:4:8"]]
- 00b6e95c ["CALL", null, ["callee:00c5cde0:8"]]
+ 00b6ebe0 ["INT_ADD", "register:40f0:8", ["const:b6ebe0:8", "const:4:8"]]
+ 00b6ebe0 ["CALL", null, ["callee:00c5cde0:8"]]
- 00b6e95c bytes 7db80394
+ 00b6ebe0 bytes 80b80394
- 00b6e968 ["INT_ADD", "register:40f0:8", ["const:b6e968:8", "const:4:8"]]
- 00b6e968 ["CALL", null, ["callee:00c5cde0:8"]]
+ 00b6ebec ["INT_ADD", "register:40f0:8", ["const:b6ebec:8", "const:4:8"]]
+ 00b6ebec ["CALL", null, ["callee:00c5cde0:8"]]
- 00b6e968 bytes 7ab80394
+ 00b6ebec bytes 7db80394
- 00b6e978 ["INT_ADD", "register:40f0:8", ["const:b6e978:8", "const:4:8"]]
- 00b6e978 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6ebfc ["INT_ADD", "register:40f0:8", ["const:b6ebfc:8", "const:4:8"]]
+ 00b6ebfc ["CALL", null, ["callee:00c591e0:8"]]
- 00b6e978 bytes 76a90394
+ 00b6ebfc bytes 79a90394
~~~


<a id="compare-010f3526e9849a2f99101dc108a7865b"></a>

### [`00b6e990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e990.md) → [`00b6ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec14.md) _ZNSt6__ndk16__treeINS_4pairImmEEN11flexbuffers7Builder19StringOffsetCompareENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb60.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb60.md)
- 新版 呼出元 1件 [`00c5cdf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdf0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cdf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6e9ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e990.md#insn-00b6e9ac) · [`00b6e9b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e990.md#insn-00b6e9b8)
- 新版 [`00b6ec30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec14.md#insn-00b6ec30) · [`00b6ec3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec14.md#insn-00b6ec3c)

~~~diff
- 00b6e9ac ["INT_ADD", "register:40f0:8", ["const:b6e9ac:8", "const:4:8"]]
- 00b6e9ac ["CALL", null, ["callee:00c5cdf0:8"]]
+ 00b6ec30 ["INT_ADD", "register:40f0:8", ["const:b6ec30:8", "const:4:8"]]
+ 00b6ec30 ["CALL", null, ["callee:00c5cdf0:8"]]
- 00b6e9ac bytes 6db80394
+ 00b6ec30 bytes 70b80394
- 00b6e9b8 ["INT_ADD", "register:40f0:8", ["const:b6e9b8:8", "const:4:8"]]
- 00b6e9b8 ["CALL", null, ["callee:00c5cdf0:8"]]
+ 00b6ec3c ["INT_ADD", "register:40f0:8", ["const:b6ec3c:8", "const:4:8"]]
+ 00b6ec3c ["CALL", null, ["callee:00c5cdf0:8"]]
- 00b6e9b8 bytes 6ab80394
+ 00b6ec3c bytes 6db80394
~~~


<a id="compare-39adab1d72734a354080e68245aa75e0"></a>

### [`00b6e9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e9d0.md) → [`00b6ec54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec54.md) _ZNSt6__ndk16__treeImN11flexbuffers7Builder16KeyOffsetCompareENS_9allocatorImEEE7destroyEPNS_11__tree_nodeImPvEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb70.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb70.md)
- 新版 呼出元 1件 [`00c5ce00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce00.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ce00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6e9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e9d0.md#insn-00b6e9ec) · [`00b6e9f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6e9d0.md#insn-00b6e9f8)
- 新版 [`00b6ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec54.md#insn-00b6ec70) · [`00b6ec7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec54.md#insn-00b6ec7c)

~~~diff
- 00b6e9ec ["INT_ADD", "register:40f0:8", ["const:b6e9ec:8", "const:4:8"]]
- 00b6e9ec ["CALL", null, ["callee:00c5ce00:8"]]
+ 00b6ec70 ["INT_ADD", "register:40f0:8", ["const:b6ec70:8", "const:4:8"]]
+ 00b6ec70 ["CALL", null, ["callee:00c5ce00:8"]]
- 00b6e9ec bytes 61b80394
+ 00b6ec70 bytes 64b80394
- 00b6e9f8 ["INT_ADD", "register:40f0:8", ["const:b6e9f8:8", "const:4:8"]]
- 00b6e9f8 ["CALL", null, ["callee:00c5ce00:8"]]
+ 00b6ec7c ["INT_ADD", "register:40f0:8", ["const:b6ec7c:8", "const:4:8"]]
+ 00b6ec7c ["CALL", null, ["callee:00c5ce00:8"]]
- 00b6e9f8 bytes 5eb80394
+ 00b6ec7c bytes 61b80394
~~~


<a id="compare-de6ccac08116ffd633363dc15cee25f2"></a>

### [`00b6ea10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ea10.md) → [`00b6ec94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec94.md) _ZNSt6__ndk16__treeIN11flatbuffers6OffsetINS1_6StringEEENS1_21FlatBufferBuilderImplILb0EE19StringOffsetCompareENS_9allocatorIS4_EEE7destroyE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cab0.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cab0.md)
- 新版 呼出元 1件 [`00c5cd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd40.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ea2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ea10.md#insn-00b6ea2c) · [`00b6ea38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ea10.md#insn-00b6ea38)
- 新版 [`00b6ecb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec94.md#insn-00b6ecb0) · [`00b6ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec94.md#insn-00b6ecbc)

~~~diff
- 00b6ea2c ["INT_ADD", "register:40f0:8", ["const:b6ea2c:8", "const:4:8"]]
- 00b6ea2c ["CALL", null, ["callee:00c5cd40:8"]]
+ 00b6ecb0 ["INT_ADD", "register:40f0:8", ["const:b6ecb0:8", "const:4:8"]]
+ 00b6ecb0 ["CALL", null, ["callee:00c5cd40:8"]]
- 00b6ea2c bytes 21b80394
+ 00b6ecb0 bytes 24b80394
- 00b6ea38 ["INT_ADD", "register:40f0:8", ["const:b6ea38:8", "const:4:8"]]
- 00b6ea38 ["CALL", null, ["callee:00c5cd40:8"]]
+ 00b6ecbc ["INT_ADD", "register:40f0:8", ["const:b6ecbc:8", "const:4:8"]]
+ 00b6ecbc ["CALL", null, ["callee:00c5cd40:8"]]
- 00b6ea38 bytes 1eb80394
+ 00b6ecbc bytes 21b80394
~~~


<a id="compare-df20218f6fbbabae985ae95300d8071e"></a>

### [`00b6ea50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ea50.md) → [`00b6ecd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ecd4.md) _ZN11flatbuffers10DefinitionD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c910.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5caf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5caf0.md)
- 新版 呼出元 1件 [`00c5cba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cba0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ea7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ea50.md#insn-00b6ea7c) · [`00b6ea88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ea50.md#insn-00b6ea88) · [`00b6eac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ea50.md#insn-00b6eac4)
- 新版 [`00b6ed00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ecd4.md#insn-00b6ed00) · [`00b6ed0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ecd4.md#insn-00b6ed0c) · [`00b6ed48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ecd4.md#insn-00b6ed48)

~~~diff
- 00b6ea7c ["INT_ADD", "register:40f0:8", ["const:b6ea7c:8", "const:4:8"]]
- 00b6ea7c ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6ed00 ["INT_ADD", "register:40f0:8", ["const:b6ed00:8", "const:4:8"]]
+ 00b6ed00 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6ea7c bytes 35a90394
+ 00b6ed00 bytes 38a90394
- 00b6ea88 ["INT_ADD", "register:40f0:8", ["const:b6ea88:8", "const:4:8"]]
- 00b6ea88 ["CALL", null, ["callee:00c5cd80:8"]]
+ 00b6ed0c ["INT_ADD", "register:40f0:8", ["const:b6ed0c:8", "const:4:8"]]
+ 00b6ed0c ["CALL", null, ["callee:00c5cd80:8"]]
- 00b6ea88 bytes 1ab80394
+ 00b6ed0c bytes 1db80394
- 00b6eac4 ["INT_ADD", "register:40f0:8", ["const:b6eac4:8", "const:4:8"]]
- 00b6eac4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6ed48 ["INT_ADD", "register:40f0:8", ["const:b6ed48:8", "const:4:8"]]
+ 00b6ed48 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6eac4 bytes 23a90394
+ 00b6ed48 bytes 26a90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e89d26aaee95c8f572e25fb3160c72b"></a>

### [`00b6eb64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6eb64.md) → [`00b6ede8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ede8.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7RPCCallEEENS_19__map_value_c

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cb20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb20.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cb20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb20.md)
- 新版 呼出元 1件 [`00c5cdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdb0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6eb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6eb64.md#insn-00b6eb80) · [`00b6eb8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6eb64.md#insn-00b6eb8c) · [`00b6eb9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6eb64.md#insn-00b6eb9c)
- 新版 [`00b6ee04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ede8.md#insn-00b6ee04) · [`00b6ee10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ede8.md#insn-00b6ee10) · [`00b6ee20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ede8.md#insn-00b6ee20)

~~~diff
- 00b6eb80 ["INT_ADD", "register:40f0:8", ["const:b6eb80:8", "const:4:8"]]
- 00b6eb80 ["CALL", null, ["callee:00c5cdb0:8"]]
+ 00b6ee04 ["INT_ADD", "register:40f0:8", ["const:b6ee04:8", "const:4:8"]]
+ 00b6ee04 ["CALL", null, ["callee:00c5cdb0:8"]]
- 00b6eb80 bytes e8b70394
+ 00b6ee04 bytes ebb70394
- 00b6eb8c ["INT_ADD", "register:40f0:8", ["const:b6eb8c:8", "const:4:8"]]
- 00b6eb8c ["CALL", null, ["callee:00c5cdb0:8"]]
+ 00b6ee10 ["INT_ADD", "register:40f0:8", ["const:b6ee10:8", "const:4:8"]]
+ 00b6ee10 ["CALL", null, ["callee:00c5cdb0:8"]]
- 00b6eb8c bytes e5b70394
+ 00b6ee10 bytes e8b70394
- 00b6eb9c ["INT_ADD", "register:40f0:8", ["const:b6eb9c:8", "const:4:8"]]
- 00b6eb9c ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6ee20 ["INT_ADD", "register:40f0:8", ["const:b6ee20:8", "const:4:8"]]
+ 00b6ee20 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6eb9c bytes eda80394
+ 00b6ee20 bytes f0a80394
~~~


<a id="compare-5b3230cb2cd1885c4ba0f6f99e1811fb"></a>

### [`00b6ebb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ebb4.md) → [`00b6ee38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ee38.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers5ValueEEENS_19__map_value_com

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5caf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5caf0.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5caf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5caf0.md)
- 新版 呼出元 1件 [`00c5cd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd80.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ebd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ebb4.md#insn-00b6ebd0) · [`00b6ebdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ebb4.md#insn-00b6ebdc) · [`00b6ebec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ebb4.md#insn-00b6ebec)
- 新版 [`00b6ee54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ee38.md#insn-00b6ee54) · [`00b6ee60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ee38.md#insn-00b6ee60) · [`00b6ee70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ee38.md#insn-00b6ee70)

~~~diff
- 00b6ebd0 ["INT_ADD", "register:40f0:8", ["const:b6ebd0:8", "const:4:8"]]
- 00b6ebd0 ["CALL", null, ["callee:00c5cd80:8"]]
+ 00b6ee54 ["INT_ADD", "register:40f0:8", ["const:b6ee54:8", "const:4:8"]]
+ 00b6ee54 ["CALL", null, ["callee:00c5cd80:8"]]
- 00b6ebd0 bytes c8b70394
+ 00b6ee54 bytes cbb70394
- 00b6ebdc ["INT_ADD", "register:40f0:8", ["const:b6ebdc:8", "const:4:8"]]
- 00b6ebdc ["CALL", null, ["callee:00c5cd80:8"]]
+ 00b6ee60 ["INT_ADD", "register:40f0:8", ["const:b6ee60:8", "const:4:8"]]
+ 00b6ee60 ["CALL", null, ["callee:00c5cd80:8"]]
- 00b6ebdc bytes c5b70394
+ 00b6ee60 bytes c8b70394
- 00b6ebec ["INT_ADD", "register:40f0:8", ["const:b6ebec:8", "const:4:8"]]
- 00b6ebec ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6ee70 ["INT_ADD", "register:40f0:8", ["const:b6ee70:8", "const:4:8"]]
+ 00b6ee70 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6ebec bytes d9a80394
+ 00b6ee70 bytes dca80394
~~~


<a id="compare-1b1315f5e164b346a0c5e4d660954ec4"></a>

### [`00b6ec04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ec04.md) → [`00b6ee88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ee88.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers10ServiceDefEEENS_19__map_val

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cad0.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cad0.md)
- 新版 呼出元 1件 [`00c5cd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd60.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ec20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ec04.md#insn-00b6ec20) · [`00b6ec2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ec04.md#insn-00b6ec2c) · [`00b6ec3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ec04.md#insn-00b6ec3c)
- 新版 [`00b6eea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ee88.md#insn-00b6eea4) · [`00b6eeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ee88.md#insn-00b6eeb0) · [`00b6eec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ee88.md#insn-00b6eec0)

~~~diff
- 00b6ec20 ["INT_ADD", "register:40f0:8", ["const:b6ec20:8", "const:4:8"]]
- 00b6ec20 ["CALL", null, ["callee:00c5cd60:8"]]
+ 00b6eea4 ["INT_ADD", "register:40f0:8", ["const:b6eea4:8", "const:4:8"]]
+ 00b6eea4 ["CALL", null, ["callee:00c5cd60:8"]]
- 00b6ec20 bytes acb70394
+ 00b6eea4 bytes afb70394
- 00b6ec2c ["INT_ADD", "register:40f0:8", ["const:b6ec2c:8", "const:4:8"]]
- 00b6ec2c ["CALL", null, ["callee:00c5cd60:8"]]
+ 00b6eeb0 ["INT_ADD", "register:40f0:8", ["const:b6eeb0:8", "const:4:8"]]
+ 00b6eeb0 ["CALL", null, ["callee:00c5cd60:8"]]
- 00b6ec2c bytes a9b70394
+ 00b6eeb0 bytes acb70394
- 00b6ec3c ["INT_ADD", "register:40f0:8", ["const:b6ec3c:8", "const:4:8"]]
- 00b6ec3c ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6eec0 ["INT_ADD", "register:40f0:8", ["const:b6eec0:8", "const:4:8"]]
+ 00b6eec0 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6ec3c bytes c5a80394
+ 00b6eec0 bytes c8a80394
~~~


<a id="compare-015f7a6322c533ac941db01070483bb4"></a>

### [`00b6ec54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ec54.md) → [`00b6eed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eed8.md) _ZN11flatbuffers7EnumValD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c9c0.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5caf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5caf0.md)
- 新版 呼出元 1件 [`00c5cc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc50.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ec80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ec54.md#insn-00b6ec80) · [`00b6ec8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ec54.md#insn-00b6ec8c) · [`00b6ecc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ec54.md#insn-00b6ecc8)
- 新版 [`00b6ef04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eed8.md#insn-00b6ef04) · [`00b6ef10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eed8.md#insn-00b6ef10) · [`00b6ef4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eed8.md#insn-00b6ef4c)

~~~diff
- 00b6ec80 ["INT_ADD", "register:40f0:8", ["const:b6ec80:8", "const:4:8"]]
- 00b6ec80 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6ef04 ["INT_ADD", "register:40f0:8", ["const:b6ef04:8", "const:4:8"]]
+ 00b6ef04 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6ec80 bytes b4a80394
+ 00b6ef04 bytes b7a80394
- 00b6ec8c ["INT_ADD", "register:40f0:8", ["const:b6ec8c:8", "const:4:8"]]
- 00b6ec8c ["CALL", null, ["callee:00c5cd80:8"]]
+ 00b6ef10 ["INT_ADD", "register:40f0:8", ["const:b6ef10:8", "const:4:8"]]
+ 00b6ef10 ["CALL", null, ["callee:00c5cd80:8"]]
- 00b6ec8c bytes 99b70394
+ 00b6ef10 bytes 9cb70394
- 00b6ecc8 ["INT_ADD", "register:40f0:8", ["const:b6ecc8:8", "const:4:8"]]
- 00b6ecc8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6ef4c ["INT_ADD", "register:40f0:8", ["const:b6ef4c:8", "const:4:8"]]
+ 00b6ef4c ["CALL", null, ["callee:00c591e0:8"]]
- 00b6ecc8 bytes a2a80394
+ 00b6ef4c bytes a5a80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e312c09c111fcc443a69b87aab5e1d20"></a>

### [`00b6ed50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ed50.md) → [`00b6efd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6efd4.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumValEEENS_19__map_value_c

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb10.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb10.md)
- 新版 呼出元 1件 [`00c5cda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cda0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ed6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ed50.md#insn-00b6ed6c) · [`00b6ed78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ed50.md#insn-00b6ed78) · [`00b6ed88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ed50.md#insn-00b6ed88)
- 新版 [`00b6eff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6efd4.md#insn-00b6eff0) · [`00b6effc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6efd4.md#insn-00b6effc) · [`00b6f00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6efd4.md#insn-00b6f00c)

~~~diff
- 00b6ed6c ["INT_ADD", "register:40f0:8", ["const:b6ed6c:8", "const:4:8"]]
- 00b6ed6c ["CALL", null, ["callee:00c5cda0:8"]]
+ 00b6eff0 ["INT_ADD", "register:40f0:8", ["const:b6eff0:8", "const:4:8"]]
+ 00b6eff0 ["CALL", null, ["callee:00c5cda0:8"]]
- 00b6ed6c bytes 69b70394
+ 00b6eff0 bytes 6cb70394
- 00b6ed78 ["INT_ADD", "register:40f0:8", ["const:b6ed78:8", "const:4:8"]]
- 00b6ed78 ["CALL", null, ["callee:00c5cda0:8"]]
+ 00b6effc ["INT_ADD", "register:40f0:8", ["const:b6effc:8", "const:4:8"]]
+ 00b6effc ["CALL", null, ["callee:00c5cda0:8"]]
- 00b6ed78 bytes 66b70394
+ 00b6effc bytes 69b70394
- 00b6ed88 ["INT_ADD", "register:40f0:8", ["const:b6ed88:8", "const:4:8"]]
- 00b6ed88 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6f00c ["INT_ADD", "register:40f0:8", ["const:b6f00c:8", "const:4:8"]]
+ 00b6f00c ["CALL", null, ["callee:00c591e0:8"]]
- 00b6ed88 bytes 72a80394
+ 00b6f00c bytes 75a80394
~~~


<a id="compare-6fc84d4cfd8d337e6c52516e7669cc75"></a>

### [`00b6eda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6eda0.md) → [`00b6f024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f024.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumDefEEENS_19__map_value_c

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb00.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb00.md)
- 新版 呼出元 1件 [`00c5cd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd90.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6edbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6eda0.md#insn-00b6edbc) · [`00b6edc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6eda0.md#insn-00b6edc8) · [`00b6edd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6eda0.md#insn-00b6edd8)
- 新版 [`00b6f040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f024.md#insn-00b6f040) · [`00b6f04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f024.md#insn-00b6f04c) · [`00b6f05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f024.md#insn-00b6f05c)

~~~diff
- 00b6edbc ["INT_ADD", "register:40f0:8", ["const:b6edbc:8", "const:4:8"]]
- 00b6edbc ["CALL", null, ["callee:00c5cd90:8"]]
+ 00b6f040 ["INT_ADD", "register:40f0:8", ["const:b6f040:8", "const:4:8"]]
+ 00b6f040 ["CALL", null, ["callee:00c5cd90:8"]]
- 00b6edbc bytes 51b70394
+ 00b6f040 bytes 54b70394
- 00b6edc8 ["INT_ADD", "register:40f0:8", ["const:b6edc8:8", "const:4:8"]]
- 00b6edc8 ["CALL", null, ["callee:00c5cd90:8"]]
+ 00b6f04c ["INT_ADD", "register:40f0:8", ["const:b6f04c:8", "const:4:8"]]
+ 00b6f04c ["CALL", null, ["callee:00c5cd90:8"]]
- 00b6edc8 bytes 4eb70394
+ 00b6f04c bytes 51b70394
- 00b6edd8 ["INT_ADD", "register:40f0:8", ["const:b6edd8:8", "const:4:8"]]
- 00b6edd8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6f05c ["INT_ADD", "register:40f0:8", ["const:b6f05c:8", "const:4:8"]]
+ 00b6f05c ["CALL", null, ["callee:00c591e0:8"]]
- 00b6edd8 bytes 5ea80394
+ 00b6f05c bytes 61a80394
~~~


<a id="compare-0465c046e5205f2d97c24fb5df386056"></a>

### [`00b6edf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6edf0.md) → [`00b6f074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f074.md) _ZN11flatbuffers11SymbolTableINS_8FieldDefEED2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c970.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c910.md) [`00c5cb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb30.md)
- 新版 呼出元 1件 [`00c5cc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc00.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cba0.md) [`00c5cdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ee1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6edf0.md#insn-00b6ee1c) · [`00b6ee3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6edf0.md#insn-00b6ee3c) · [`00b6ee44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6edf0.md#insn-00b6ee44)
- 新版 [`00b6f0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f074.md#insn-00b6f0a0) · [`00b6f0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f074.md#insn-00b6f0c0) · [`00b6f0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f074.md#insn-00b6f0c8)

~~~diff
- 00b6ee1c ["INT_ADD", "register:40f0:8", ["const:b6ee1c:8", "const:4:8"]]
- 00b6ee1c ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6f0a0 ["INT_ADD", "register:40f0:8", ["const:b6f0a0:8", "const:4:8"]]
+ 00b6f0a0 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6ee1c bytes 4da80394
+ 00b6f0a0 bytes 50a80394
- 00b6ee3c ["INT_ADD", "register:40f0:8", ["const:b6ee3c:8", "const:4:8"]]
- 00b6ee3c ["CALL", null, ["callee:00c5cba0:8"]]
+ 00b6f0c0 ["INT_ADD", "register:40f0:8", ["const:b6f0c0:8", "const:4:8"]]
+ 00b6f0c0 ["CALL", null, ["callee:00c5cba0:8"]]
- 00b6ee3c bytes b5b60394
+ 00b6f0c0 bytes b8b60394
- 00b6ee44 ["INT_ADD", "register:40f0:8", ["const:b6ee44:8", "const:4:8"]]
- 00b6ee44 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6f0c8 ["INT_ADD", "register:40f0:8", ["const:b6f0c8:8", "const:4:8"]]
+ 00b6f0c8 ["CALL", null, ["callee:00c591e0:8"]]
- 00b6ee44 bytes 43a80394
+ 00b6f0c8 bytes 46a80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-196adcd8ebc6d59bc6c6751307bba0b7"></a>

### [`00b6ee80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ee80.md) → [`00b6f104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f104.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb30.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb30.md)
- 新版 呼出元 1件 [`00c5cdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdc0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ee9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ee80.md#insn-00b6ee9c) · [`00b6eea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ee80.md#insn-00b6eea8) · [`00b6eeb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ee80.md#insn-00b6eeb8)
- 新版 [`00b6f120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f104.md#insn-00b6f120) · [`00b6f12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f104.md#insn-00b6f12c) · [`00b6f13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f104.md#insn-00b6f13c)

~~~diff
- 00b6ee9c ["INT_ADD", "register:40f0:8", ["const:b6ee9c:8", "const:4:8"]]
- 00b6ee9c ["CALL", null, ["callee:00c5cdc0:8"]]
+ 00b6f120 ["INT_ADD", "register:40f0:8", ["const:b6f120:8", "const:4:8"]]
+ 00b6f120 ["CALL", null, ["callee:00c5cdc0:8"]]
- 00b6ee9c bytes 25b70394
+ 00b6f120 bytes 28b70394
- 00b6eea8 ["INT_ADD", "register:40f0:8", ["const:b6eea8:8", "const:4:8"]]
- 00b6eea8 ["CALL", null, ["callee:00c5cdc0:8"]]
+ 00b6f12c ["INT_ADD", "register:40f0:8", ["const:b6f12c:8", "const:4:8"]]
+ 00b6f12c ["CALL", null, ["callee:00c5cdc0:8"]]
- 00b6eea8 bytes 22b70394
+ 00b6f12c bytes 25b70394
- 00b6eeb8 ["INT_ADD", "register:40f0:8", ["const:b6eeb8:8", "const:4:8"]]
- 00b6eeb8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6f13c ["INT_ADD", "register:40f0:8", ["const:b6f13c:8", "const:4:8"]]
+ 00b6f13c ["CALL", null, ["callee:00c591e0:8"]]
- 00b6eeb8 bytes 26a80394
+ 00b6f13c bytes 29a80394
~~~


<a id="compare-e0cce2dc869c2a08790ea868f4b74c1f"></a>

### [`00b6eed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6eed0.md) → [`00b6f154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f154.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9StructDefEEENS_19__map_value

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb40.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb40.md)
- 新版 呼出元 1件 [`00c5cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdd0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6eeec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6eed0.md#insn-00b6eeec) · [`00b6eef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6eed0.md#insn-00b6eef8) · [`00b6ef08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6eed0.md#insn-00b6ef08)
- 新版 [`00b6f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f154.md#insn-00b6f170) · [`00b6f17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f154.md#insn-00b6f17c) · [`00b6f18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f154.md#insn-00b6f18c)

~~~diff
- 00b6eeec ["INT_ADD", "register:40f0:8", ["const:b6eeec:8", "const:4:8"]]
- 00b6eeec ["CALL", null, ["callee:00c5cdd0:8"]]
+ 00b6f170 ["INT_ADD", "register:40f0:8", ["const:b6f170:8", "const:4:8"]]
+ 00b6f170 ["CALL", null, ["callee:00c5cdd0:8"]]
- 00b6eeec bytes 15b70394
+ 00b6f170 bytes 18b70394
- 00b6eef8 ["INT_ADD", "register:40f0:8", ["const:b6eef8:8", "const:4:8"]]
- 00b6eef8 ["CALL", null, ["callee:00c5cdd0:8"]]
+ 00b6f17c ["INT_ADD", "register:40f0:8", ["const:b6f17c:8", "const:4:8"]]
+ 00b6f17c ["CALL", null, ["callee:00c5cdd0:8"]]
- 00b6eef8 bytes 12b70394
+ 00b6f17c bytes 15b70394
- 00b6ef08 ["INT_ADD", "register:40f0:8", ["const:b6ef08:8", "const:4:8"]]
- 00b6ef08 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6f18c ["INT_ADD", "register:40f0:8", ["const:b6f18c:8", "const:4:8"]]
+ 00b6f18c ["CALL", null, ["callee:00c591e0:8"]]
- 00b6ef08 bytes 12a80394
+ 00b6f18c bytes 15a80394
~~~


<a id="compare-9ff55b15716cf79e9758efeb71064296"></a>

### [`00b6ef20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ef20.md) → [`00b6f1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f1a4.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers4TypeEEENS_19__map_value_comp

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cae0.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cae0.md)
- 新版 呼出元 1件 [`00c5cd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd70.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ef3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ef20.md#insn-00b6ef3c) · [`00b6ef48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ef20.md#insn-00b6ef48) · [`00b6ef58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ef20.md#insn-00b6ef58)
- 新版 [`00b6f1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f1a4.md#insn-00b6f1c0) · [`00b6f1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f1a4.md#insn-00b6f1cc) · [`00b6f1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f1a4.md#insn-00b6f1dc)

~~~diff
- 00b6ef3c ["INT_ADD", "register:40f0:8", ["const:b6ef3c:8", "const:4:8"]]
- 00b6ef3c ["CALL", null, ["callee:00c5cd70:8"]]
+ 00b6f1c0 ["INT_ADD", "register:40f0:8", ["const:b6f1c0:8", "const:4:8"]]
+ 00b6f1c0 ["CALL", null, ["callee:00c5cd70:8"]]
- 00b6ef3c bytes e9b60394
+ 00b6f1c0 bytes ecb60394
- 00b6ef48 ["INT_ADD", "register:40f0:8", ["const:b6ef48:8", "const:4:8"]]
- 00b6ef48 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00b6f1cc ["INT_ADD", "register:40f0:8", ["const:b6f1cc:8", "const:4:8"]]
+ 00b6f1cc ["CALL", null, ["callee:00c5cd70:8"]]
- 00b6ef48 bytes e6b60394
+ 00b6f1cc bytes e9b60394
- 00b6ef58 ["INT_ADD", "register:40f0:8", ["const:b6ef58:8", "const:4:8"]]
- 00b6ef58 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6f1dc ["INT_ADD", "register:40f0:8", ["const:b6f1dc:8", "const:4:8"]]
+ 00b6f1dc ["CALL", null, ["callee:00c591e0:8"]]
- 00b6ef58 bytes fea70394
+ 00b6f1dc bytes 01a80394
~~~


<a id="compare-d342fbed39ec18149107a82203f350e4"></a>

### [`00b6f6c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f6c4.md) → [`00b6f948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f948.md) _ZN7_JNIEnv23CallStaticBooleanMethodEP7_jclassP10_jmethodIDz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cfe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cfe0.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5d270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d270.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6f738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f6c4.md#insn-00b6f738) · [`00b6f75c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f6c4.md#insn-00b6f75c)
- 新版 [`00b6f9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f948.md#insn-00b6f9bc) · [`00b6f9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f948.md#insn-00b6f9e0)

~~~diff
- 00b6f738 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b6f738 ["INT_ADD", "register:40f0:8", ["const:b6f738:8", "const:4:8"]]
- 00b6f738 ["CALLIND", null, ["register:0:8"]]
+ 00b6f9bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6f9bc ["INT_ADD", "register:40f0:8", ["const:b6f9bc:8", "const:4:8"]]
+ 00b6f9bc ["CALLIND", null, ["register:0:8"]]
- 00b6f738 bytes 00013fd6
+ 00b6f9bc bytes 00013fd6
- 00b6f75c ["INT_ADD", "register:40f0:8", ["const:b6f75c:8", "const:4:8"]]
- 00b6f75c ["CALL", null, ["callee:00c59210:8"]]
+ 00b6f9e0 ["INT_ADD", "register:40f0:8", ["const:b6f9e0:8", "const:4:8"]]
+ 00b6f9e0 ["CALL", null, ["callee:00c59210:8"]]
- 00b6f75c bytes 09a60394
+ 00b6f9e0 bytes 0ca60394
~~~


<a id="compare-655f7a5d8ae5c670a1e2934565c0344d"></a>

### [`00b7005c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b7005c.md) → [`00b702e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b702e0.md) _ZNSt6__ndk1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b70088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b7005c.md#insn-00b70088) · [`00b700dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b7005c.md#insn-00b700dc) · [`00b70104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b7005c.md#insn-00b70104)
- 新版 [`00b7030c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b702e0.md#insn-00b7030c) · [`00b70360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b702e0.md#insn-00b70360) · [`00b70388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b702e0.md#insn-00b70388)

~~~diff
- 00b70088 ["INT_ADD", "register:40f0:8", ["const:b70088:8", "const:4:8"]]
- 00b70088 ["CALL", null, ["callee:00c59310:8"]]
+ 00b7030c ["INT_ADD", "register:40f0:8", ["const:b7030c:8", "const:4:8"]]
+ 00b7030c ["CALL", null, ["callee:00c59310:8"]]
- 00b70088 bytes fea30394
+ 00b7030c bytes 01a40394
- 00b700dc ["INT_ADD", "register:40f0:8", ["const:b700dc:8", "const:4:8"]]
- 00b700dc ["CALL", null, ["callee:00c591c0:8"]]
+ 00b70360 ["INT_ADD", "register:40f0:8", ["const:b70360:8", "const:4:8"]]
+ 00b70360 ["CALL", null, ["callee:00c591c0:8"]]
- 00b700dc bytes 95a30394
+ 00b70360 bytes 98a30394
- 00b70104 ["INT_ADD", "register:40f0:8", ["const:b70104:8", "const:4:8"]]
- 00b70104 ["CALL", null, ["callee:00c59330:8"]]
+ 00b70388 ["INT_ADD", "register:40f0:8", ["const:b70388:8", "const:4:8"]]
+ 00b70388 ["CALL", null, ["callee:00c59330:8"]]
- 00b70104 bytes e7a30394
+ 00b70388 bytes eaa30394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a6da5d9142964c38293cf90418fc83d0"></a>

### [`00b7013c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b7013c.md) → [`00b703c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b703c0.md) _ZN11flatbuffers6Parser7WarningERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5d810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d810.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5daa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5daa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b70170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b7013c.md#insn-00b70170) · [`00b7017c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b7013c.md#insn-00b7017c) · [`00b7018c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b7013c.md#insn-00b7018c)
- 新版 [`00b703f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b703c0.md#insn-00b703f4) · [`00b70400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b703c0.md#insn-00b70400) · [`00b70410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b703c0.md#insn-00b70410)

~~~diff
- 00b70170 ["INT_ADD", "register:40f0:8", ["const:b70170:8", "const:4:8"]]
- 00b70170 ["CALL", null, ["callee:00c593e0:8"]]
+ 00b703f4 ["INT_ADD", "register:40f0:8", ["const:b703f4:8", "const:4:8"]]
+ 00b703f4 ["CALL", null, ["callee:00c593e0:8"]]
- 00b70170 bytes f8a30394
+ 00b703f4 bytes fba30394
- 00b7017c ["INT_ADD", "register:40f0:8", ["const:b7017c:8", "const:4:8"]]
- 00b7017c ["CALL", null, ["callee:00c5daa0:8"]]
+ 00b70400 ["INT_ADD", "register:40f0:8", ["const:b70400:8", "const:4:8"]]
+ 00b70400 ["CALL", null, ["callee:00c5daa0:8"]]
- 00b7017c bytes a5b50394
+ 00b70400 bytes a8b50394
- 00b7018c ["INT_ADD", "register:40f0:8", ["const:b7018c:8", "const:4:8"]]
- 00b7018c ["CALL", null, ["callee:00c591e0:8"]]
+ 00b70410 ["INT_ADD", "register:40f0:8", ["const:b70410:8", "const:4:8"]]
+ 00b70410 ["CALL", null, ["callee:00c591e0:8"]]
- 00b7018c bytes 71a30394
+ 00b70410 bytes 74a30394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-909b13d8f2b980d3c180ca692ae63b0f"></a>

### [`00b701bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b701bc.md) → [`00b70440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70440.md) _ZN11flatbuffers6Parser5ErrorERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5d810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d810.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5daa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5daa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b701f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b701bc.md#insn-00b701f0) · [`00b701fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b701bc.md#insn-00b701fc) · [`00b7020c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b701bc.md#insn-00b7020c)
- 新版 [`00b70474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70440.md#insn-00b70474) · [`00b70480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70440.md#insn-00b70480) · [`00b70490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70440.md#insn-00b70490)

~~~diff
- 00b701f0 ["INT_ADD", "register:40f0:8", ["const:b701f0:8", "const:4:8"]]
- 00b701f0 ["CALL", null, ["callee:00c593e0:8"]]
+ 00b70474 ["INT_ADD", "register:40f0:8", ["const:b70474:8", "const:4:8"]]
+ 00b70474 ["CALL", null, ["callee:00c593e0:8"]]
- 00b701f0 bytes d8a30394
+ 00b70474 bytes dba30394
- 00b701fc ["INT_ADD", "register:40f0:8", ["const:b701fc:8", "const:4:8"]]
- 00b701fc ["CALL", null, ["callee:00c5daa0:8"]]
+ 00b70480 ["INT_ADD", "register:40f0:8", ["const:b70480:8", "const:4:8"]]
+ 00b70480 ["CALL", null, ["callee:00c5daa0:8"]]
- 00b701fc bytes 85b50394
+ 00b70480 bytes 88b50394
- 00b7020c ["INT_ADD", "register:40f0:8", ["const:b7020c:8", "const:4:8"]]
- 00b7020c ["CALL", null, ["callee:00c591e0:8"]]
+ 00b70490 ["INT_ADD", "register:40f0:8", ["const:b70490:8", "const:4:8"]]
+ 00b70490 ["CALL", null, ["callee:00c591e0:8"]]
- 00b7020c bytes 51a30394
+ 00b70490 bytes 54a30394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0b21ccc1d7d89b8303f0f7e68169ccb"></a>

### [`00b70374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70374.md) → [`00b705f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b705f8.md) _ZNK11flatbuffers6Parser15GetPooledStringERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`0054a974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054a/0054a974.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0054a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b703b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70374.md#insn-00b703b0) · [`00b703c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70374.md#insn-00b703c4) · [`00b703d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70374.md#insn-00b703d4)
- 新版 [`00b70634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b705f8.md#insn-00b70634) · [`00b70648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b705f8.md#insn-00b70648) · [`00b70658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b705f8.md#insn-00b70658)

~~~diff
- 00b703b0 ["INT_ADD", "register:40f0:8", ["const:b703b0:8", "const:4:8"]]
- 00b703b0 ["CALL", null, ["callee:0054a984:8"]]
+ 00b70634 ["INT_ADD", "register:40f0:8", ["const:b70634:8", "const:4:8"]]
+ 00b70634 ["CALL", null, ["callee:0054a984:8"]]
- 00b703b0 bytes 7169e797
+ 00b70634 bytes d468e797
- 00b703c4 ["INT_ADD", "register:40f0:8", ["const:b703c4:8", "const:4:8"]]
- 00b703c4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b70648 ["INT_ADD", "register:40f0:8", ["const:b70648:8", "const:4:8"]]
+ 00b70648 ["CALL", null, ["callee:00c591c0:8"]]
- 00b703c4 bytes dba20394
+ 00b70648 bytes dea20394
- 00b703d4 ["INT_ADD", "register:40f0:8", ["const:b703d4:8", "const:4:8"]]
- 00b703d4 ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00b70658 ["INT_ADD", "register:40f0:8", ["const:b70658:8", "const:4:8"]]
+ 00b70658 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00b703d4 bytes 9fb00394
+ 00b70658 bytes a2b00394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50e631524e989d21e22e952ca0c0b544"></a>

### [`00b70448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70448.md) → [`00b706cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b706cc.md) _ZNK11flatbuffers9Namespace21GetFullyQualifiedNameERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dae0.md) · 呼出先 4件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md)
- 新版 呼出元 1件 [`00c5dd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd70.md) · 呼出先 4件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b70530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70448.md#insn-00b70530) · [`00b7057c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70448.md#insn-00b7057c) · [`00b705a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70448.md#insn-00b705a4)
- 新版 [`00b707b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b706cc.md#insn-00b707b4) · [`00b70800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b706cc.md#insn-00b70800) · [`00b70828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b706cc.md#insn-00b70828)

~~~diff
- 00b70530 ["INT_ADD", "register:40f0:8", ["const:b70530:8", "const:4:8"]]
- 00b70530 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b707b4 ["INT_ADD", "register:40f0:8", ["const:b707b4:8", "const:4:8"]]
+ 00b707b4 ["CALL", null, ["callee:00c592b0:8"]]
- 00b70530 bytes bca20394
+ 00b707b4 bytes bfa20394
- 00b7057c ["INT_ADD", "register:40f0:8", ["const:b7057c:8", "const:4:8"]]
- 00b7057c ["CALL", null, ["callee:00c5bc10:8"]]
+ 00b70800 ["INT_ADD", "register:40f0:8", ["const:b70800:8", "const:4:8"]]
+ 00b70800 ["CALL", null, ["callee:00c5bc10:8"]]
- 00b7057c bytes 01ad0394
+ 00b70800 bytes 04ad0394
- 00b705a4 ["INT_ADD", "register:40f0:8", ["const:b705a4:8", "const:4:8"]]
- 00b705a4 ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00b70828 ["INT_ADD", "register:40f0:8", ["const:b70828:8", "const:4:8"]]
+ 00b70828 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00b705a4 bytes 2bb00394
+ 00b70828 bytes 2eb00394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ddb21cf43e72878b2fd70065590cabf5"></a>

### [`00b71f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b71/00b71f8c.md) → [`00b72210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72210.md) _ZN11flatbuffers6ToUTF8EjPNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d890.md) · 呼出先 1件 [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md)
- 新版 呼出元 1件 [`00c5db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5db20.md) · 呼出先 1件 [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b72078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b71/00b71f8c.md#insn-00b72078) · [`00b72144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b71/00b71f8c.md#insn-00b72144)
- 新版 [`00b722fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72210.md#insn-00b722fc) · [`00b723c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72210.md#insn-00b723c8)

~~~diff
- 00b72078 ["INT_ADD", "register:40f0:8", ["const:b72078:8", "const:4:8"]]
- 00b72078 ["CALL", null, ["callee:00c5bc10:8"]]
+ 00b722fc ["INT_ADD", "register:40f0:8", ["const:b722fc:8", "const:4:8"]]
+ 00b722fc ["CALL", null, ["callee:00c5bc10:8"]]
- 00b72078 bytes 42a60394
+ 00b722fc bytes 45a60394
- 00b72144 ["INT_ADD", "register:40f0:8", ["const:b72144:8", "const:4:8"]]
- 00b72144 ["CALL", null, ["callee:00c5bc10:8"]]
+ 00b723c8 ["INT_ADD", "register:40f0:8", ["const:b723c8:8", "const:4:8"]]
+ 00b723c8 ["CALL", null, ["callee:00c5bc10:8"]]
- 00b72144 bytes 0fa60394
+ 00b723c8 bytes 12a60394
~~~


<a id="compare-f81992e2cb38034f377db6ae3f0609f9"></a>

### [`00b72198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72198.md) → [`00b7241c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b7241c.md) _ZNK11flatbuffers6Parser7IsIdentEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b721bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72198.md#insn-00b721bc) · [`00b72200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72198.md#insn-00b72200) · [`00b72228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72198.md#insn-00b72228)
- 新版 [`00b72440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b7241c.md#insn-00b72440) · [`00b72484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b7241c.md#insn-00b72484) · [`00b724ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b7241c.md#insn-00b724ac)

~~~diff
- 00b721bc ["INT_ADD", "register:40f0:8", ["const:b721bc:8", "const:4:8"]]
- 00b721bc ["CALL", null, ["callee:00c59310:8"]]
+ 00b72440 ["INT_ADD", "register:40f0:8", ["const:b72440:8", "const:4:8"]]
+ 00b72440 ["CALL", null, ["callee:00c59310:8"]]
- 00b721bc bytes b19b0394
+ 00b72440 bytes b49b0394
- 00b72200 ["INT_ADD", "register:40f0:8", ["const:b72200:8", "const:4:8"]]
- 00b72200 ["CALL", null, ["callee:00c59380:8"]]
+ 00b72484 ["INT_ADD", "register:40f0:8", ["const:b72484:8", "const:4:8"]]
+ 00b72484 ["CALL", null, ["callee:00c59380:8"]]
- 00b72200 bytes bc9b0394
+ 00b72484 bytes bf9b0394
- 00b72228 ["INT_ADD", "register:40f0:8", ["const:b72228:8", "const:4:8"]]
- 00b72228 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b724ac ["INT_ADD", "register:40f0:8", ["const:b724ac:8", "const:4:8"]]
+ 00b724ac ["CALL", null, ["callee:00c5c470:8"]]
- 00b72228 bytes eea70394
+ 00b724ac bytes f1a70394
~~~


