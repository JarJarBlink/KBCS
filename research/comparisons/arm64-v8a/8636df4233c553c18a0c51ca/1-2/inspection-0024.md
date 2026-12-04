# v16.0.3 → v16.0.4 · 要調査の変更候補 (24)

[一覧の目次](README.md)

<a id="compare-7dd9bcb89e6c61937db657304d3a791b"></a>

### [`00764918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00764/00764918.md) → [`00764924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764924.md) FUN_00764924

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0075ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075ef88.md) [`00a8b47c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a8b/00a8b47c.md) · 呼出先 23件 [`0048d1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1e4.md) [`00801334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00801/00801334.md) [`009aa300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa300.md) [`009aa768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa768.md) [`009abdbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abdbc.md)
- 新版 呼出元 2件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`00a8b700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8b/00a8b700.md) · 呼出先 23件 [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`009aa668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa668.md) [`009aaad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaad0.md) [`009ac124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac124.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0076494c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00764/00764918.md#insn-0076494c) · [`00764954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00764/00764918.md#insn-00764954) · [`0076495c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00764/00764918.md#insn-0076495c)
- 新版 [`00764958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764924.md#insn-00764958) · [`00764960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764924.md#insn-00764960) · [`00764968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764924.md#insn-00764968)

~~~diff
- 0076494c ["INT_ADD", "register:40f0:8", ["const:76494c:8", "const:4:8"]]
- 0076494c ["CALL", null, ["callee:0048d1f4:8"]]
+ 00764958 ["INT_ADD", "register:40f0:8", ["const:764958:8", "const:4:8"]]
+ 00764958 ["CALL", null, ["callee:0048d1f4:8"]]
- 0076494c bytes 26a2f497
+ 00764958 bytes 27a2f497
- 00764954 ["INT_ADD", "register:40f0:8", ["const:764954:8", "const:4:8"]]
- 00764954 ["CALL", null, ["callee:00a36f48:8"]]
+ 00764960 ["INT_ADD", "register:40f0:8", ["const:764960:8", "const:4:8"]]
+ 00764960 ["CALL", null, ["callee:00a36f48:8"]]
- 00764954 bytes a3480b94
+ 00764960 bytes 7a490b94
- 0076495c ["INT_ADD", "register:40f0:8", ["const:76495c:8", "const:4:8"]]
- 0076495c ["CALL", null, ["callee:00a39f6c:8"]]
+ 00764968 ["INT_ADD", "register:40f0:8", ["const:764968:8", "const:4:8"]]
+ 00764968 ["CALL", null, ["callee:00a39f6c:8"]]
- 0076495c bytes aa540b94
+ 00764968 bytes 81550b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66b7aabfee243d1dbdf0e0d9becf0f52"></a>

### [`00767244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00767/00767244.md) → [`00767250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767250.md) FUN_00767250

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00766690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00766/00766690.md) [`0076757c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00767/0076757c.md) [`0076a10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a10c.md) · 呼出先 8件 [`0043df04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043df04.md) [`00550f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f88.md) [`0055108c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00551/0055108c.md) [`0059821c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/0059821c.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 3件 [`0076669c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00766/0076669c.md) [`00767588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767588.md) [`0076a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a118.md) · 呼出先 8件 [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`00550f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f98.md) [`0055109c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/0055109c.md) [`0059822c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059822c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00767268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00767/00767244.md#insn-00767268) · [`00767278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00767/00767244.md#insn-00767278) · [`00767280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00767/00767244.md#insn-00767280)
- 新版 [`00767274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767250.md#insn-00767274) · [`00767284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767250.md#insn-00767284) · [`0076728c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767250.md#insn-0076728c)

~~~diff
- 00767268 ["INT_ADD", "register:40f0:8", ["const:767268:8", "const:4:8"]]
- 00767268 ["CALL", null, ["callee:00550f98:8"]]
+ 00767274 ["INT_ADD", "register:40f0:8", ["const:767274:8", "const:4:8"]]
+ 00767274 ["CALL", null, ["callee:00550f98:8"]]
- 00767268 bytes 48a7f797
+ 00767274 bytes 49a7f797
- 00767278 ["INT_ADD", "register:40f0:8", ["const:767278:8", "const:4:8"]]
- 00767278 ["CALL", null, ["callee:0043df14:8"]]
+ 00767284 ["INT_ADD", "register:40f0:8", ["const:767284:8", "const:4:8"]]
+ 00767284 ["CALL", null, ["callee:0043df14:8"]]
- 00767278 bytes 235bf397
+ 00767284 bytes 245bf397
- 00767280 ["INT_ADD", "register:40f0:8", ["const:767280:8", "const:4:8"]]
- 00767280 ["CALL", null, ["callee:0055109c:8"]]
+ 0076728c ["INT_ADD", "register:40f0:8", ["const:76728c:8", "const:4:8"]]
+ 0076728c ["CALL", null, ["callee:0055109c:8"]]
- 00767280 bytes 83a7f797
+ 0076728c bytes 84a7f797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db939f94aa29a973623fadfd1f3434ee"></a>

### [`00769198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00769/00769198.md) → [`007691a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/007691a4.md) FUN_007691a4

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0076901c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00769/0076901c.md) · 呼出先 3件 [`00449d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00449/00449d18.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00769028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/00769028.md) · 呼出先 3件 [`00449d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449d28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007691d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00769/00769198.md#insn-007691d0) · [`007691e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00769/00769198.md#insn-007691e8) · [`00769210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00769/00769198.md#insn-00769210)
- 新版 [`007691dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/007691a4.md#insn-007691dc) · [`007691f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/007691a4.md#insn-007691f4) · [`0076921c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/007691a4.md#insn-0076921c)

~~~diff
- 007691d0 ["INT_ADD", "register:40f0:8", ["const:7691d0:8", "const:4:8"]]
- 007691d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 007691dc ["INT_ADD", "register:40f0:8", ["const:7691dc:8", "const:4:8"]]
+ 007691dc ["CALL", null, ["callee:00c591c0:8"]]
- 007691d0 bytes 58bf1394
+ 007691dc bytes f9bf1394
- 007691e8 ["INT_ADD", "register:40f0:8", ["const:7691e8:8", "const:4:8"]]
- 007691e8 ["CALL", null, ["callee:00c59330:8"]]
+ 007691f4 ["INT_ADD", "register:40f0:8", ["const:7691f4:8", "const:4:8"]]
+ 007691f4 ["CALL", null, ["callee:00c59330:8"]]
- 007691e8 bytes aebf1394
+ 007691f4 bytes 4fc01394
- 00769210 ["INT_ADD", "register:40f0:8", ["const:769210:8", "const:4:8"]]
- 00769210 ["CALL", null, ["callee:00c591c0:8"]]
+ 0076921c ["INT_ADD", "register:40f0:8", ["const:76921c:8", "const:4:8"]]
+ 0076921c ["CALL", null, ["callee:00c591c0:8"]]
- 00769210 bytes 48bf1394
+ 0076921c bytes e9bf1394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a694faecf3ef5d2c53044bd98819c59"></a>

### [`007739c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/007739c8.md) → [`007739d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/007739d4.md) FUN_007739d4

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 6件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) [`00894dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00894/00894dc0.md) [`0089cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089c/0089cc90.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00442e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442e98.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 6件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00895128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00895/00895128.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00442ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ea8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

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
    "new": null,
    "old": {
      "definition_site": "00773a60",
      "incomplete_value": true,
      "site": "00773a64",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "ordinal": 2,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00773a64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/007739c8.md#insn-00773a64) · [`00773a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/007739c8.md#insn-00773a28) · [`00773a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/007739c8.md#insn-00773a3c)
- 新版 [`00773a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/007739d4.md#insn-00773a70) · [`00773a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/007739d4.md#insn-00773a34) · [`00773a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/007739d4.md#insn-00773a48)

~~~diff
- 00773a64 ["INT_ADD", "register:40f0:8", ["const:773a64:8", "const:4:8"]]
- 00773a64 ["CALL", null, ["callee:0043be90:8"]]
+ 00773a70 ["INT_ADD", "register:40f0:8", ["const:773a70:8", "const:4:8"]]
+ 00773a70 ["CALL", null, ["callee:0043be90:8"]]
- 00773a64 bytes 0721f397
+ 00773a70 bytes 0821f397
- 00773a28 ["INT_ADD", "register:40f0:8", ["const:773a28:8", "const:4:8"]]
- 00773a28 ["CALL", null, ["callee:0043be90:8"]]
+ 00773a34 ["INT_ADD", "register:40f0:8", ["const:773a34:8", "const:4:8"]]
+ 00773a34 ["CALL", null, ["callee:0043be90:8"]]
- 00773a28 bytes 1621f397
+ 00773a34 bytes 1721f397
- 00773a3c ["INT_ADD", "register:40f0:8", ["const:773a3c:8", "const:4:8"]]
- 00773a3c ["CALL", null, ["callee:00442ea8:8"]]
+ 00773a48 ["INT_ADD", "register:40f0:8", ["const:773a48:8", "const:4:8"]]
+ 00773a48 ["CALL", null, ["callee:00442ea8:8"]]
- 00773a3c bytes 173df397
+ 00773a48 bytes 183df397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-894b106b4e35feec2e6392141e0f7a5a"></a>

### [`00773b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773b8c.md) → [`00773b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773b98.md) FUN_00773b98

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 2件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00773bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773b8c.md#insn-00773bd0)
- 新版 [`00773bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773b98.md#insn-00773bdc)

~~~diff
- 00773bd0 ["INT_ADD", "register:40f0:8", ["const:773bd0:8", "const:4:8"]]
- 00773bd0 ["CALL", null, ["callee:00442ca0:8"]]
+ 00773bdc ["INT_ADD", "register:40f0:8", ["const:773bdc:8", "const:4:8"]]
+ 00773bdc ["CALL", null, ["callee:00442ca0:8"]]
- 00773bd0 bytes 303cf397
+ 00773bdc bytes 313cf397
~~~


<a id="compare-a674f2d1aefce18b864130616db00c9c"></a>

### [`00773be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773be0.md) → [`00773bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773bec.md) FUN_00773bec

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00773c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773be0.md#insn-00773c48) · [`00773ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773be0.md#insn-00773ca0)
- 新版 [`00773c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773bec.md#insn-00773c54) · [`00773cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773bec.md#insn-00773cac)

~~~diff
- 00773c48 ["INT_ADD", "register:40f0:8", ["const:773c48:8", "const:4:8"]]
- 00773c48 ["CALL", null, ["callee:00c591c0:8"]]
+ 00773c54 ["INT_ADD", "register:40f0:8", ["const:773c54:8", "const:4:8"]]
+ 00773c54 ["CALL", null, ["callee:00c591c0:8"]]
- 00773c48 bytes ba941394
+ 00773c54 bytes 5b951394
- 00773ca0 ["INT_ADD", "register:40f0:8", ["const:773ca0:8", "const:4:8"]]
- 00773ca0 ["CALL", null, ["callee:0043bf14:8"]]
+ 00773cac ["INT_ADD", "register:40f0:8", ["const:773cac:8", "const:4:8"]]
+ 00773cac ["CALL", null, ["callee:0043bf14:8"]]
- 00773ca0 bytes 9920f397
+ 00773cac bytes 9a20f397
~~~


<a id="compare-4e9889ae6a3b2c3d6da09d2042480a3d"></a>

### [`0077b160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077b/0077b160.md) → [`0077b16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077b/0077b16c.md) FUN_0077b16c

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00614054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/00614054.md) · 呼出先 7件 [`00467bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467bc0.md) [`004692ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004692ac.md) [`004692e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004692e8.md) [`0046b26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046b/0046b26c.md) [`0046ddbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046ddbc.md)
- 新版 呼出元 1件 [`00614064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/00614064.md) · 呼出先 7件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`004692bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692bc.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`0046b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046b/0046b27c.md) [`0046ddcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046ddcc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0077b1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077b/0077b160.md#insn-0077b1a0) · [`0077b1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077b/0077b160.md#insn-0077b1b8) · [`0077b204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077b/0077b160.md#insn-0077b204)
- 新版 [`0077b1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077b/0077b16c.md#insn-0077b1ac) · [`0077b1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077b/0077b16c.md#insn-0077b1c4) · [`0077b210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077b/0077b16c.md#insn-0077b210)

~~~diff
- 0077b1a0 ["INT_ADD", "register:40f0:8", ["const:77b1a0:8", "const:4:8"]]
- 0077b1a0 ["CALL", null, ["callee:00467bd0:8"]]
+ 0077b1ac ["INT_ADD", "register:40f0:8", ["const:77b1ac:8", "const:4:8"]]
+ 0077b1ac ["CALL", null, ["callee:00467bd0:8"]]
- 0077b1a0 bytes 88b2f397
+ 0077b1ac bytes 89b2f397
- 0077b1b8 ["INT_ADD", "register:40f0:8", ["const:77b1b8:8", "const:4:8"]]
- 0077b1b8 ["CALL", null, ["callee:004692f8:8"]]
+ 0077b1c4 ["INT_ADD", "register:40f0:8", ["const:77b1c4:8", "const:4:8"]]
+ 0077b1c4 ["CALL", null, ["callee:004692f8:8"]]
- 0077b1b8 bytes 4cb8f397
+ 0077b1c4 bytes 4db8f397
- 0077b204 ["INT_ADD", "register:40f0:8", ["const:77b204:8", "const:4:8"]]
- 0077b204 ["CALL", null, ["callee:0048a2bc:8"]]
+ 0077b210 ["INT_ADD", "register:40f0:8", ["const:77b210:8", "const:4:8"]]
+ 0077b210 ["CALL", null, ["callee:0048a2bc:8"]]
- 0077b204 bytes 2a3cf497
+ 0077b210 bytes 2b3cf497
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-054de38b3979653ff27b0ebf02d502c7"></a>

### [`0077b68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077b/0077b68c.md) → [`0077b698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077b/0077b698.md) FUN_0077b698

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 2件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0077b6c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077b/0077b68c.md#insn-0077b6c4) · [`0077b6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077b/0077b68c.md#insn-0077b6d0)
- 新版 [`0077b6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077b/0077b698.md#insn-0077b6d0) · [`0077b6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077b/0077b698.md#insn-0077b6dc)

~~~diff
- 0077b6c4 ["INT_ADD", "register:40f0:8", ["const:77b6c4:8", "const:4:8"]]
- 0077b6c4 ["CALL", null, ["callee:005c1b9c:8"]]
+ 0077b6d0 ["INT_ADD", "register:40f0:8", ["const:77b6d0:8", "const:4:8"]]
+ 0077b6d0 ["CALL", null, ["callee:005c1b9c:8"]]
- 0077b6c4 bytes 3219f997
+ 0077b6d0 bytes 3319f997
- 0077b6d0 ["INT_ADD", "register:40f0:8", ["const:77b6d0:8", "const:4:8"]]
- 0077b6d0 ["CALL", null, ["callee:005c1b9c:8"]]
+ 0077b6dc ["INT_ADD", "register:40f0:8", ["const:77b6dc:8", "const:4:8"]]
+ 0077b6dc ["CALL", null, ["callee:005c1b9c:8"]]
- 0077b6d0 bytes 2f19f997
+ 0077b6dc bytes 3019f997
~~~


<a id="compare-231ab20491672b036e68ee1c2f1d22b1"></a>

### [`0077c468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077c468.md) → [`0077c474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c474.md) FUN_0077c474

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0077bff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077b/0077bff4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0077c000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c000.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0077c478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077c468.md#insn-0077c478)
- 新版 [`0077c484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c474.md#insn-0077c484)

~~~diff
- 0077c478 ["INT_ADD", "register:40f0:8", ["const:77c478:8", "const:4:8"]]
- 0077c478 ["CALL", null, ["callee:0077c000:8"]]
+ 0077c484 ["INT_ADD", "register:40f0:8", ["const:77c484:8", "const:4:8"]]
+ 0077c484 ["CALL", null, ["callee:0077c000:8"]]
- 0077c478 bytes dffeff97
+ 0077c484 bytes dffeff97
~~~


<a id="compare-1579ec320d6a8966dc83d31ebb4dbb8d"></a>

### [`0077c990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077c990.md) → [`0077c99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c99c.md) FUN_0077c99c

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0077c5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077c5c4.md) · 呼出先 5件 [`00726668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00726/00726668.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`0077c5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c5d0.md) · 呼出先 5件 [`00726674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726674.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0077c9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077c990.md#insn-0077c9e4) · [`0077ca48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077c990.md#insn-0077ca48) · [`0077ca70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077c990.md#insn-0077ca70)
- 新版 [`0077c9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c99c.md#insn-0077c9f0) · [`0077ca54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c99c.md#insn-0077ca54) · [`0077ca7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c99c.md#insn-0077ca7c)

~~~diff
- 0077c9e4 ["INT_ADD", "register:40f0:8", ["const:77c9e4:8", "const:4:8"]]
- 0077c9e4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0077c9f0 ["INT_ADD", "register:40f0:8", ["const:77c9f0:8", "const:4:8"]]
+ 0077c9f0 ["CALL", null, ["callee:00c591e0:8"]]
- 0077c9e4 bytes 5b711394
+ 0077c9f0 bytes fc711394
- 0077ca48 ["INT_ADD", "register:40f0:8", ["const:77ca48:8", "const:4:8"]]
- 0077ca48 ["CALL", null, ["callee:00c591c0:8"]]
+ 0077ca54 ["INT_ADD", "register:40f0:8", ["const:77ca54:8", "const:4:8"]]
+ 0077ca54 ["CALL", null, ["callee:00c591c0:8"]]
- 0077ca48 bytes 3a711394
+ 0077ca54 bytes db711394
- 0077ca70 ["INT_ADD", "register:40f0:8", ["const:77ca70:8", "const:4:8"]]
- 0077ca70 ["CALL", null, ["callee:00c59330:8"]]
+ 0077ca7c ["INT_ADD", "register:40f0:8", ["const:77ca7c:8", "const:4:8"]]
+ 0077ca7c ["CALL", null, ["callee:00c59330:8"]]
- 0077ca70 bytes 8c711394
+ 0077ca7c bytes 2d721394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16d2ed160d193907f3566cb228aa0f6c"></a>

### [`0077caf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077caf4.md) → [`0077cb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cb00.md) FUN_0077cb00

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0076901c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00769/0076901c.md) · 呼出先 5件 [`00449d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00449/00449d18.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00769028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/00769028.md) · 呼出先 5件 [`00449d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449d28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0077cb38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077caf4.md#insn-0077cb38) · [`0077cb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077caf4.md#insn-0077cb70) · [`0077cb98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077caf4.md#insn-0077cb98)
- 新版 [`0077cb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cb00.md#insn-0077cb44) · [`0077cb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cb00.md#insn-0077cb7c) · [`0077cba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cb00.md#insn-0077cba4)

~~~diff
- 0077cb38 ["INT_ADD", "register:40f0:8", ["const:77cb38:8", "const:4:8"]]
- 0077cb38 ["CALL", null, ["callee:00c591e0:8"]]
+ 0077cb44 ["INT_ADD", "register:40f0:8", ["const:77cb44:8", "const:4:8"]]
+ 0077cb44 ["CALL", null, ["callee:00c591e0:8"]]
- 0077cb38 bytes 06711394
+ 0077cb44 bytes a7711394
- 0077cb70 ["INT_ADD", "register:40f0:8", ["const:77cb70:8", "const:4:8"]]
- 0077cb70 ["CALL", null, ["callee:00c591c0:8"]]
+ 0077cb7c ["INT_ADD", "register:40f0:8", ["const:77cb7c:8", "const:4:8"]]
+ 0077cb7c ["CALL", null, ["callee:00c591c0:8"]]
- 0077cb70 bytes f0701394
+ 0077cb7c bytes 91711394
- 0077cb98 ["INT_ADD", "register:40f0:8", ["const:77cb98:8", "const:4:8"]]
- 0077cb98 ["CALL", null, ["callee:00c59330:8"]]
+ 0077cba4 ["INT_ADD", "register:40f0:8", ["const:77cba4:8", "const:4:8"]]
+ 0077cba4 ["CALL", null, ["callee:00c59330:8"]]
- 0077cb98 bytes 42711394
+ 0077cba4 bytes e3711394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6778a30a60337cc7e3ada093a3667f56"></a>

### [`0077cc54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077cc54.md) → [`0077cc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cc60.md) FUN_0077cc60

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0077cc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077cc54.md#insn-0077cc68)
- 新版 [`0077cc74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cc60.md#insn-0077cc74)

~~~diff
- 0077cc68 ["INT_ADD", "register:40f0:8", ["const:77cc68:8", "const:4:8"]]
- 0077cc68 ["CALL", null, ["callee:00c59400:8"]]
+ 0077cc74 ["INT_ADD", "register:40f0:8", ["const:77cc74:8", "const:4:8"]]
+ 0077cc74 ["CALL", null, ["callee:00c59400:8"]]
- 0077cc68 bytes 42711394
+ 0077cc74 bytes e3711394
~~~


<a id="compare-641899270b2e0c7826fb6aeec5be173f"></a>

### [`0077cc94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077cc94.md) → [`0077cca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cca0.md) FUN_0077cca0

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0075bd2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075b/0075bd2c.md) · 呼出先 2件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0075bd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075b/0075bd38.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0077ccf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077cc94.md#insn-0077ccf8) · [`0077cd08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077cc94.md#insn-0077cd08) · [`0077cd18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077cc94.md#insn-0077cd18)
- 新版 [`0077cd04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cca0.md#insn-0077cd04) · [`0077cd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cca0.md#insn-0077cd14) · [`0077cd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cca0.md#insn-0077cd24)

~~~diff
- 0077ccf8 ["INT_ADD", "register:40f0:8", ["const:77ccf8:8", "const:4:8"]]
- 0077ccf8 ["CALL", null, ["callee:00494980:8"]]
+ 0077cd04 ["INT_ADD", "register:40f0:8", ["const:77cd04:8", "const:4:8"]]
+ 0077cd04 ["CALL", null, ["callee:00494980:8"]]
- 0077ccf8 bytes 1e5ff497
+ 0077cd04 bytes 1f5ff497
- 0077cd08 ["INT_ADD", "register:40f0:8", ["const:77cd08:8", "const:4:8"]]
- 0077cd08 ["CALL", null, ["callee:00c591e0:8"]]
+ 0077cd14 ["INT_ADD", "register:40f0:8", ["const:77cd14:8", "const:4:8"]]
+ 0077cd14 ["CALL", null, ["callee:00c591e0:8"]]
- 0077cd08 bytes 92701394
+ 0077cd14 bytes 33711394
- 0077cd18 ["INT_ADD", "register:40f0:8", ["const:77cd18:8", "const:4:8"]]
- 0077cd18 ["CALL", null, ["callee:00c591e0:8"]]
+ 0077cd24 ["INT_ADD", "register:40f0:8", ["const:77cd24:8", "const:4:8"]]
+ 0077cd24 ["CALL", null, ["callee:00c591e0:8"]]
- 0077cd18 bytes 8e701394
+ 0077cd24 bytes 2f711394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8280b6d952ae256624af8290cb3beb34"></a>

### [`0077cd44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077cd44.md) → [`0077cd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cd50.md) FUN_0077cd50

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0075eccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075eccc.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0077cec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077cec8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0075ecd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ecd8.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0077ced4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077ced4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0077cdbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077cd44.md#insn-0077cdbc) · [`0077cdd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077cd44.md#insn-0077cdd0) · [`0077ce2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0077c/0077cd44.md#insn-0077ce2c)
- 新版 [`0077cdc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cd50.md#insn-0077cdc8) · [`0077cddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cd50.md#insn-0077cddc) · [`0077ce38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cd50.md#insn-0077ce38)

~~~diff
- 0077cdbc ["INT_ADD", "register:40f0:8", ["const:77cdbc:8", "const:4:8"]]
- 0077cdbc ["CALL", null, ["callee:0043be90:8"]]
+ 0077cdc8 ["INT_ADD", "register:40f0:8", ["const:77cdc8:8", "const:4:8"]]
+ 0077cdc8 ["CALL", null, ["callee:0043be90:8"]]
- 0077cdbc bytes 31fcf297
+ 0077cdc8 bytes 32fcf297
- 0077cdd0 ["INT_ADD", "register:40f0:8", ["const:77cdd0:8", "const:4:8"]]
- 0077cdd0 ["CALL", null, ["callee:0043be90:8"]]
+ 0077cddc ["INT_ADD", "register:40f0:8", ["const:77cddc:8", "const:4:8"]]
+ 0077cddc ["CALL", null, ["callee:0043be90:8"]]
- 0077cdd0 bytes 2cfcf297
+ 0077cddc bytes 2dfcf297
- 0077ce2c ["INT_ADD", "register:40f0:8", ["const:77ce2c:8", "const:4:8"]]
- 0077ce2c ["CALL", null, ["callee:0077ced4:8"]]
+ 0077ce38 ["INT_ADD", "register:40f0:8", ["const:77ce38:8", "const:4:8"]]
+ 0077ce38 ["CALL", null, ["callee:0077ced4:8"]]
- 0077ce2c bytes 27000094
+ 0077ce38 bytes 27000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-255760a678a5f6f1208b9026f7166b9b"></a>

### [`00782f54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00782/00782f54.md) → [`00782f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00782/00782f60.md) FUN_00782f60

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00782f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00782/00782f54.md#insn-00782f70) · [`00782f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00782/00782f54.md#insn-00782f90)
- 新版 [`00782f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00782/00782f60.md#insn-00782f7c) · [`00782f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00782/00782f60.md#insn-00782f9c)

~~~diff
- 00782f70 ["INT_ADD", "register:40f0:8", ["const:782f70:8", "const:4:8"]]
- 00782f70 ["CALL", null, ["callee:00c55020:8"]]
+ 00782f7c ["INT_ADD", "register:40f0:8", ["const:782f7c:8", "const:4:8"]]
+ 00782f7c ["CALL", null, ["callee:00c55020:8"]]
- 00782f70 bytes 88471394
+ 00782f7c bytes 29481394
- 00782f90 ["COPY", "register:0:8", ["register:4040:8"]]
- 00782f90 ["INT_ADD", "register:40f0:8", ["const:782f90:8", "const:4:8"]]
- 00782f90 ["CALLIND", null, ["register:0:8"]]
+ 00782f9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00782f9c ["INT_ADD", "register:40f0:8", ["const:782f9c:8", "const:4:8"]]
+ 00782f9c ["CALLIND", null, ["register:0:8"]]
- 00782f90 bytes 00013fd6
+ 00782f9c bytes 00013fd6
~~~


<a id="compare-299d7d94d46109d8152b9ad1b352fb57"></a>

### [`007846b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00784/007846b4.md) → [`007846c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00784/007846c0.md) FUN_007846c0

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 12件 [`00783e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00783/00783e1c.md) [`00796f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796f2c.md) [`0087975c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00879/0087975c.md) [`00879f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00879/00879f0c.md) [`0088d874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0088d/0088d874.md) · 呼出先 3件 [`00c594d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594d0.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b9a0.md)
- 新版 呼出元 12件 [`00783e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783e28.md) [`00796f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796f38.md) [`00879ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00879/00879ac4.md) [`0087a274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087a274.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 3件 [`00c59760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59760.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc30.md)

変更の種類 constant, local_def_use, operands_and_dependencies

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007846ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00784/007846b4.md#insn-007846ec) · [`00784724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00784/007846b4.md#insn-00784724)
- 新版 [`007846f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00784/007846c0.md#insn-007846f8) · [`00784730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00784/007846c0.md#insn-00784730)

~~~diff
- 007846ec ["INT_ADD", "register:40f0:8", ["const:7846ec:8", "const:4:8"]]
- 007846ec ["CALL", null, ["callee:00c5bb60:8"]]
+ 007846f8 ["INT_ADD", "register:40f0:8", ["const:7846f8:8", "const:4:8"]]
+ 007846f8 ["CALL", null, ["callee:00c5bb60:8"]]
- 007846ec bytes 795c1394
+ 007846f8 bytes 1a5d1394
- 00784724 ["INT_ADD", "register:40f0:8", ["const:784724:8", "const:4:8"]]
- 00784724 ["CALL", null, ["callee:00c5bb60:8"]]
+ 00784730 ["INT_ADD", "register:40f0:8", ["const:784730:8", "const:4:8"]]
+ 00784730 ["CALL", null, ["callee:00c5bb60:8"]]
- 00784724 bytes 6b5c1394
+ 00784730 bytes 0c5d1394
~~~


<a id="compare-f627a2ad64762ce1916d22a35345de5a"></a>

### [`007881e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00788/007881e8.md) → [`007881f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/007881f4.md) FUN_007881f4

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00788034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00788/00788034.md) · 呼出先 6件 [`00468fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/00468fc0.md) [`004692e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004692e8.md) [`00469f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/00469f64.md) [`0046ac48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046a/0046ac48.md) [`00729eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00729/00729eac.md)
- 新版 呼出元 1件 [`00788040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/00788040.md) · 呼出先 6件 [`00468fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468fd0.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md) [`0046ac58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046ac58.md) [`00729eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00729/00729eb8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00788228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00788/007881e8.md#insn-00788228) · [`00788248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00788/007881e8.md#insn-00788248) · [`00788284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00788/007881e8.md#insn-00788284)
- 新版 [`00788234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/007881f4.md#insn-00788234) · [`00788254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/007881f4.md#insn-00788254) · [`00788290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/007881f4.md#insn-00788290)

~~~diff
- 00788228 ["INT_ADD", "register:40f0:8", ["const:788228:8", "const:4:8"]]
- 00788228 ["CALL", null, ["callee:00729eb8:8"]]
+ 00788234 ["INT_ADD", "register:40f0:8", ["const:788234:8", "const:4:8"]]
+ 00788234 ["CALL", null, ["callee:00729eb8:8"]]
- 00788228 bytes 2187fe97
+ 00788234 bytes 2187fe97
- 00788248 ["INT_ADD", "register:40f0:8", ["const:788248:8", "const:4:8"]]
- 00788248 ["CALL", null, ["callee:0046ac58:8"]]
+ 00788254 ["INT_ADD", "register:40f0:8", ["const:788254:8", "const:4:8"]]
+ 00788254 ["CALL", null, ["callee:0046ac58:8"]]
- 00788248 bytes 808af397
+ 00788254 bytes 818af397
- 00788284 ["INT_ADD", "register:40f0:8", ["const:788284:8", "const:4:8"]]
- 00788284 ["CALL", null, ["callee:00469f74:8"]]
+ 00788290 ["INT_ADD", "register:40f0:8", ["const:788290:8", "const:4:8"]]
+ 00788290 ["CALL", null, ["callee:00469f74:8"]]
- 00788284 bytes 3887f397
+ 00788290 bytes 3987f397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3dbc61d24415acd9641e436ad9044cc"></a>

### [`00788338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00788/00788338.md) → [`00788344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/00788344.md) FUN_00788344

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 1件 [`007881e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00788/007881e8.md) · 呼出先 3件 [`00467e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e50.md) [`00468f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/00468f3c.md) [`00469f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/00469f64.md)
- 新版 呼出元 1件 [`007881f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/007881f4.md) · 呼出先 3件 [`00467e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e60.md) [`00468f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468f4c.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00788408",
      "incomplete_value": true,
      "site": "00788410",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0078840c",
      "incomplete_value": false,
      "site": "00788410",
      "value": [
        "leaf",
        "const:1:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00788404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00788/00788338.md#insn-00788404) · [`007883e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00788/00788338.md#insn-007883e8) · [`00788418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00788/00788338.md#insn-00788418)
- 新版 [`00788410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/00788344.md#insn-00788410) · [`007883f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/00788344.md#insn-007883f4) · [`00788424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00788/00788344.md#insn-00788424)

~~~diff
- 00788404 ["INT_ADD", "register:40f0:8", ["const:788404:8", "const:4:8"]]
- 00788404 ["CALL", null, ["callee:00467e60:8"]]
+ 00788410 ["INT_ADD", "register:40f0:8", ["const:788410:8", "const:4:8"]]
+ 00788410 ["CALL", null, ["callee:00467e60:8"]]
- 00788404 bytes 937ef397
+ 00788410 bytes 947ef397
- 007883e8 ["INT_ADD", "register:40f0:8", ["const:7883e8:8", "const:4:8"]]
- 007883e8 ["CALL", null, ["callee:00469f74:8"]]
+ 007883f4 ["INT_ADD", "register:40f0:8", ["const:7883f4:8", "const:4:8"]]
+ 007883f4 ["CALL", null, ["callee:00469f74:8"]]
- 007883e8 bytes df86f397
+ 007883f4 bytes e086f397
- 00788418 ["INT_ADD", "register:40f0:8", ["const:788418:8", "const:4:8"]]
- 00788418 ["CALL", null, ["callee:00468f4c:8"]]
+ 00788424 ["INT_ADD", "register:40f0:8", ["const:788424:8", "const:4:8"]]
+ 00788424 ["CALL", null, ["callee:00468f4c:8"]]
- 00788418 bytes c982f397
+ 00788424 bytes ca82f397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b259e8b3a4a1708474118c8ecb51b33"></a>

### [`0078c070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078c/0078c070.md) → [`0078c07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078c/0078c07c.md) FUN_0078c07c

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 1件 [`0078a214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078a/0078a214.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`006d63d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d6/006d63d0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0078a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078a/0078a220.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`006d63dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d63dc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, local_def_use, operands_and_dependencies, store_value

命令の説明率　旧版 98.36% / 新版 98.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0078c120",
      "incomplete_value": true,
      "site": "0078c120",
      "value": [
        "live",
        "register:4040:8"
      ]
    },
    "old": {
      "definition_site": "0078c114",
      "incomplete_value": true,
      "site": "0078c114",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "live",
            "register:40a0:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0078c0f0",
      "incomplete_value": true,
      "site": "0078c0f8",
      "value": [
        "live",
        "register:40a8:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0078c0f4",
      "incomplete_value": true,
      "site": "0078c0f8",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 5
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`0078c0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078c/0078c070.md#insn-0078c0ec) · [`0078c0bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078c/0078c070.md#insn-0078c0bc) · [`0078c100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078c/0078c070.md#insn-0078c100)
- 新版 [`0078c0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078c/0078c07c.md#insn-0078c0f8) · [`0078c0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078c/0078c07c.md#insn-0078c0c8) · [`0078c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078c/0078c07c.md#insn-0078c10c)

~~~diff
- 0078c0ec ["INT_ADD", "register:40f0:8", ["const:78c0ec:8", "const:4:8"]]
- 0078c0ec ["CALL", null, ["callee:006d63dc:8"]]
+ 0078c0f8 ["INT_ADD", "register:40f0:8", ["const:78c0f8:8", "const:4:8"]]
+ 0078c0f8 ["CALL", null, ["callee:006d63dc:8"]]
- 0078c0ec bytes b928fd97
+ 0078c0f8 bytes b928fd97
- 0078c0bc ["INT_ADD", "register:40f0:8", ["const:78c0bc:8", "const:4:8"]]
- 0078c0bc ["CALL", null, ["callee:0043bf14:8"]]
+ 0078c0c8 ["INT_ADD", "register:40f0:8", ["const:78c0c8:8", "const:4:8"]]
+ 0078c0c8 ["CALL", null, ["callee:0043bf14:8"]]
- 0078c0bc bytes 92bff297
+ 0078c0c8 bytes 93bff297
- 0078c100 ["INT_ADD", "register:40f0:8", ["const:78c100:8", "const:4:8"]]
- 0078c100 ["CALL", null, ["callee:00c591c0:8"]]
+ 0078c10c ["INT_ADD", "register:40f0:8", ["const:78c10c:8", "const:4:8"]]
+ 0078c10c ["CALL", null, ["callee:00c591c0:8"]]
- 0078c100 bytes 8c331394
+ 0078c10c bytes 2d341394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ea93d17ef11e9705fbd728d6b107b29"></a>

### [`0078e8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078e/0078e8d4.md) → [`0078e8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e8e0.md) FUN_0078e8e0

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md)
- 新版 呼出元 0件  · 呼出先 2件 [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0078e8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078e/0078e8d4.md#insn-0078e8f0) · [`0078e8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078e/0078e8d4.md#insn-0078e8f8) · [`0078e904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078e/0078e8d4.md#insn-0078e904)
- 新版 [`0078e8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e8e0.md#insn-0078e8fc) · [`0078e904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e8e0.md#insn-0078e904) · [`0078e910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e8e0.md#insn-0078e910)

~~~diff
- 0078e8f0 ["INT_ADD", "register:40f0:8", ["const:78e8f0:8", "const:4:8"]]
- 0078e8f0 ["CALL", null, ["callee:008b8d34:8"]]
+ 0078e8fc ["INT_ADD", "register:40f0:8", ["const:78e8fc:8", "const:4:8"]]
+ 0078e8fc ["CALL", null, ["callee:008b8d34:8"]]
- 0078e8f0 bytes 37a80494
+ 0078e8fc bytes 0ea90494
- 0078e8f8 ["INT_ADD", "register:40f0:8", ["const:78e8f8:8", "const:4:8"]]
- 0078e8f8 ["CALL", null, ["callee:008b8284:8"]]
+ 0078e904 ["INT_ADD", "register:40f0:8", ["const:78e904:8", "const:4:8"]]
+ 0078e904 ["CALL", null, ["callee:008b8284:8"]]
- 0078e8f8 bytes 89a50494
+ 0078e904 bytes 60a60494
- 0078e904 ["INT_ADD", "register:40f0:8", ["const:78e904:8", "const:4:8"]]
- 0078e904 ["CALL", null, ["callee:008b8d34:8"]]
+ 0078e910 ["INT_ADD", "register:40f0:8", ["const:78e910:8", "const:4:8"]]
+ 0078e910 ["CALL", null, ["callee:008b8d34:8"]]
- 0078e904 bytes 32a80494
+ 0078e910 bytes 09a90494
~~~


<a id="compare-056028bbf2c0b06b6c9077af2239cc72"></a>

### [`0078ea1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078e/0078ea1c.md) → [`0078ea28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ea28.md) FUN_0078ea28

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0049f750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f750.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0078ea58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078e/0078ea1c.md#insn-0078ea58)
- 新版 [`0078ea64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078ea28.md#insn-0078ea64)

~~~diff
- 0078ea58 ["INT_ADD", "register:40f0:8", ["const:78ea58:8", "const:4:8"]]
- 0078ea58 ["CALL", null, ["callee:0049f760:8"]]
+ 0078ea64 ["INT_ADD", "register:40f0:8", ["const:78ea64:8", "const:4:8"]]
+ 0078ea64 ["CALL", null, ["callee:0049f760:8"]]
- 0078ea58 bytes 3e43f497
+ 0078ea64 bytes 3f43f497
~~~


<a id="compare-5a52d4bdabac43e4aa49c87b43dad930"></a>

### [`0078ffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078f/0078ffe0.md) → [`0078ffec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078f/0078ffec.md) FUN_0078ffec

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) · 呼出先 3件 [`005c1fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1fe0.md) [`00676e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676e50.md) [`007900a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00790/007900a8.md)
- 新版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 3件 [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`007900b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/007900b4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00790000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078f/0078ffe0.md#insn-00790000) · [`0079001c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078f/0078ffe0.md#insn-0079001c) · [`00790038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078f/0078ffe0.md#insn-00790038)
- 新版 [`0079000c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078f/0078ffec.md#insn-0079000c) · [`00790028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078f/0078ffec.md#insn-00790028) · [`00790044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078f/0078ffec.md#insn-00790044)

~~~diff
- 00790000 ["INT_ADD", "register:40f0:8", ["const:790000:8", "const:4:8"]]
- 00790000 ["CALL", null, ["callee:005c1ff0:8"]]
+ 0079000c ["INT_ADD", "register:40f0:8", ["const:79000c:8", "const:4:8"]]
+ 0079000c ["CALL", null, ["callee:005c1ff0:8"]]
- 00790000 bytes f8c7f897
+ 0079000c bytes f9c7f897
- 0079001c ["INT_ADD", "register:40f0:8", ["const:79001c:8", "const:4:8"]]
- 0079001c ["CALL", null, ["callee:005c1ff0:8"]]
+ 00790028 ["INT_ADD", "register:40f0:8", ["const:790028:8", "const:4:8"]]
+ 00790028 ["CALL", null, ["callee:005c1ff0:8"]]
- 0079001c bytes f1c7f897
+ 00790028 bytes f2c7f897
- 00790038 ["INT_ADD", "register:40f0:8", ["const:790038:8", "const:4:8"]]
- 00790038 ["CALL", null, ["callee:00676e60:8"]]
+ 00790044 ["INT_ADD", "register:40f0:8", ["const:790044:8", "const:4:8"]]
+ 00790044 ["CALL", null, ["callee:00676e60:8"]]
- 00790038 bytes 869bfb97
+ 00790044 bytes 879bfb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11979c39b1535fa9bc90b30c68ce33f3"></a>

### [`00791c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00791/00791c84.md) → [`00791c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791c90.md) FUN_00791c90

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00791cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00791/00791c84.md#insn-00791cc4) · [`00791d0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00791/00791c84.md#insn-00791d0c)
- 新版 [`00791cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791c90.md#insn-00791cd0) · [`00791d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791c90.md#insn-00791d18)

~~~diff
- 00791cc4 ["INT_ADD", "register:40f0:8", ["const:791cc4:8", "const:4:8"]]
- 00791cc4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00791cd0 ["INT_ADD", "register:40f0:8", ["const:791cd0:8", "const:4:8"]]
+ 00791cd0 ["CALL", null, ["callee:00c591e0:8"]]
- 00791cc4 bytes a31c1394
+ 00791cd0 bytes 441d1394
- 00791d0c ["INT_ADD", "register:40f0:8", ["const:791d0c:8", "const:4:8"]]
- 00791d0c ["CALL", null, ["callee:00c591e0:8"]]
+ 00791d18 ["INT_ADD", "register:40f0:8", ["const:791d18:8", "const:4:8"]]
+ 00791d18 ["CALL", null, ["callee:00c591e0:8"]]
- 00791d0c bytes 911c1394
+ 00791d18 bytes 321d1394
~~~


<a id="compare-78916b201a0b0cae2a32af68342ab458"></a>

### [`00791d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00791/00791d44.md) → [`00791d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791d50.md) FUN_00791d50

採用 · 移動量 `+0xc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00790a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00790/00790a90.md) · 呼出先 10件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`0072b54c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0072b/0072b54c.md) [`00794608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794608.md)
- 新版 呼出元 1件 [`00790a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/00790a9c.md) · 呼出先 10件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0072b558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b558.md) [`00794614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794614.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00791dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00791/00791d44.md#insn-00791dc4) · [`00791ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00791/00791d44.md#insn-00791ddc) · [`00791df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00791/00791d44.md#insn-00791df8)
- 新版 [`00791dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791d50.md#insn-00791dd0) · [`00791de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791d50.md#insn-00791de8) · [`00791e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791d50.md#insn-00791e04)

~~~diff
- 00791dc4 ["INT_ADD", "register:40f0:8", ["const:791dc4:8", "const:4:8"]]
- 00791dc4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00791dd0 ["INT_ADD", "register:40f0:8", ["const:791dd0:8", "const:4:8"]]
+ 00791dd0 ["CALL", null, ["callee:00c591c0:8"]]
- 00791dc4 bytes 5b1c1394
+ 00791dd0 bytes fc1c1394
- 00791ddc ["INT_ADD", "register:40f0:8", ["const:791ddc:8", "const:4:8"]]
- 00791ddc ["CALL", null, ["callee:00c59330:8"]]
+ 00791de8 ["INT_ADD", "register:40f0:8", ["const:791de8:8", "const:4:8"]]
+ 00791de8 ["CALL", null, ["callee:00c59330:8"]]
- 00791ddc bytes b11c1394
+ 00791de8 bytes 521d1394
- 00791df8 ["INT_ADD", "register:40f0:8", ["const:791df8:8", "const:4:8"]]
- 00791df8 ["CALL", null, ["callee:0072b558:8"]]
+ 00791e04 ["INT_ADD", "register:40f0:8", ["const:791e04:8", "const:4:8"]]
+ 00791e04 ["CALL", null, ["callee:0072b558:8"]]
- 00791df8 bytes d565fe97
+ 00791e04 bytes d565fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11bf44a44a001cccb102a3834c8f9fa9"></a>

### [`007928b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00792/007928b8.md) → [`007928c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/007928c4.md) FUN_007928c4

採用 · 移動量 `+0xc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00790a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00790/00790a90.md) · 呼出先 10件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`0072b1e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0072b/0072b1e8.md) [`00794608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794608.md)
- 新版 呼出元 1件 [`00790a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/00790a9c.md) · 呼出先 10件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0072b1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b1f4.md) [`00794614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794614.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00792934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00792/007928b8.md#insn-00792934) · [`0079294c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00792/007928b8.md#insn-0079294c) · [`00792960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00792/007928b8.md#insn-00792960)
- 新版 [`00792940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/007928c4.md#insn-00792940) · [`00792958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/007928c4.md#insn-00792958) · [`0079296c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/007928c4.md#insn-0079296c)

~~~diff
- 00792934 ["INT_ADD", "register:40f0:8", ["const:792934:8", "const:4:8"]]
- 00792934 ["CALL", null, ["callee:00c591c0:8"]]
+ 00792940 ["INT_ADD", "register:40f0:8", ["const:792940:8", "const:4:8"]]
+ 00792940 ["CALL", null, ["callee:00c591c0:8"]]
- 00792934 bytes 7f191394
+ 00792940 bytes 201a1394
- 0079294c ["INT_ADD", "register:40f0:8", ["const:79294c:8", "const:4:8"]]
- 0079294c ["CALL", null, ["callee:00c59330:8"]]
+ 00792958 ["INT_ADD", "register:40f0:8", ["const:792958:8", "const:4:8"]]
+ 00792958 ["CALL", null, ["callee:00c59330:8"]]
- 0079294c bytes d5191394
+ 00792958 bytes 761a1394
- 00792960 ["INT_ADD", "register:40f0:8", ["const:792960:8", "const:4:8"]]
- 00792960 ["CALL", null, ["callee:0072b1f4:8"]]
+ 0079296c ["INT_ADD", "register:40f0:8", ["const:79296c:8", "const:4:8"]]
+ 0079296c ["CALL", null, ["callee:0072b1f4:8"]]
- 00792960 bytes 2262fe97
+ 0079296c bytes 2262fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3206e35c18fb5583a1e455d69b555be5"></a>

### [`00792dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00792/00792dfc.md) → [`00792e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/00792e08.md) FUN_00792e08

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0075ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075ef88.md) · 呼出先 8件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`005c1fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1fe0.md) [`0079505c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00795/0079505c.md) [`009aa768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa768.md) [`009ae980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae980.md)
- 新版 呼出元 1件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 8件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) [`00795068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795068.md) [`009aaad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaad0.md) [`009aece8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aece8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00792e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00792/00792dfc.md#insn-00792e5c) · [`00792e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00792/00792dfc.md#insn-00792e68) · [`00792e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00792/00792dfc.md#insn-00792e7c)
- 新版 [`00792e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/00792e08.md#insn-00792e68) · [`00792e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/00792e08.md#insn-00792e74) · [`00792e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/00792e08.md#insn-00792e88)

~~~diff
- 00792e5c ["INT_ADD", "register:40f0:8", ["const:792e5c:8", "const:4:8"]]
- 00792e5c ["CALL", null, ["callee:00795068:8"]]
+ 00792e68 ["INT_ADD", "register:40f0:8", ["const:792e68:8", "const:4:8"]]
+ 00792e68 ["CALL", null, ["callee:00795068:8"]]
- 00792e5c bytes 80080094
+ 00792e68 bytes 80080094
- 00792e68 ["INT_ADD", "register:40f0:8", ["const:792e68:8", "const:4:8"]]
- 00792e68 ["CALL", null, ["callee:005c1ff0:8"]]
+ 00792e74 ["INT_ADD", "register:40f0:8", ["const:792e74:8", "const:4:8"]]
+ 00792e74 ["CALL", null, ["callee:005c1ff0:8"]]
- 00792e68 bytes 5ebcf897
+ 00792e74 bytes 5fbcf897
- 00792e7c ["INT_ADD", "register:40f0:8", ["const:792e7c:8", "const:4:8"]]
- 00792e7c ["CALL", null, ["callee:009aece8:8"]]
+ 00792e88 ["INT_ADD", "register:40f0:8", ["const:792e88:8", "const:4:8"]]
+ 00792e88 ["CALL", null, ["callee:009aece8:8"]]
- 00792e7c bytes c16e0894
+ 00792e88 bytes 986f0894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f02d43de61e364f2620d1e9f107d82d0"></a>

### [`00793108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00793/00793108.md) → [`00793114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00793/00793114.md) FUN_00793114

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 3件 [`008b7f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f14.md) [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md)
- 新版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 3件 [`008b827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b827c.md) [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00793130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00793/00793108.md#insn-00793130) · [`00793140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00793/00793108.md#insn-00793140) · [`0079314c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00793/00793108.md#insn-0079314c)
- 新版 [`0079313c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00793/00793114.md#insn-0079313c) · [`0079314c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00793/00793114.md#insn-0079314c) · [`00793158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00793/00793114.md#insn-00793158)

~~~diff
- 00793130 ["INT_ADD", "register:40f0:8", ["const:793130:8", "const:4:8"]]
- 00793130 ["CALL", null, ["callee:008b8d34:8"]]
+ 0079313c ["INT_ADD", "register:40f0:8", ["const:79313c:8", "const:4:8"]]
+ 0079313c ["CALL", null, ["callee:008b8d34:8"]]
- 00793130 bytes 27960494
+ 0079313c bytes fe960494
- 00793140 ["INT_ADD", "register:40f0:8", ["const:793140:8", "const:4:8"]]
- 00793140 ["CALL", null, ["callee:008b827c:8"]]
+ 0079314c ["INT_ADD", "register:40f0:8", ["const:79314c:8", "const:4:8"]]
+ 0079314c ["CALL", null, ["callee:008b827c:8"]]
- 00793140 bytes 75930494
+ 0079314c bytes 4c940494
- 0079314c ["INT_ADD", "register:40f0:8", ["const:79314c:8", "const:4:8"]]
- 0079314c ["CALL", null, ["callee:008b8284:8"]]
+ 00793158 ["INT_ADD", "register:40f0:8", ["const:793158:8", "const:4:8"]]
+ 00793158 ["CALL", null, ["callee:008b8284:8"]]
- 0079314c bytes 74930494
+ 00793158 bytes 4b940494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a5b1bcb04b9c07cb6680eb5fb00a939"></a>

### [`00794574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794574.md) → [`00794580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794580.md) FUN_00794580

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 1件 [`008b894c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b894c.md)
- 新版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 1件 [`008b8cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8cb4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00794590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794574.md#insn-00794590)
- 新版 [`0079459c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794580.md#insn-0079459c)

~~~diff
- 00794590 ["INT_ADD", "register:40f0:8", ["const:794590:8", "const:4:8"]]
- 00794590 ["CALL", null, ["callee:008b8cb4:8"]]
+ 0079459c ["INT_ADD", "register:40f0:8", ["const:79459c:8", "const:4:8"]]
+ 0079459c ["CALL", null, ["callee:008b8cb4:8"]]
- 00794590 bytes ef900494
+ 0079459c bytes c6910494
~~~


<a id="compare-810fec61e2961c1ddd7255a53602d0cf"></a>

### [`00794b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794b3c.md) → [`00794b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794b48.md) FUN_00794b48

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00794b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794b3c.md#insn-00794b88) · [`00794b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794b3c.md#insn-00794b9c) · [`00794ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794b3c.md#insn-00794ba4)
- 新版 [`00794b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794b48.md#insn-00794b94) · [`00794ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794b48.md#insn-00794ba8) · [`00794bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794b48.md#insn-00794bb0)

~~~diff
- 00794b88 ["INT_ADD", "register:40f0:8", ["const:794b88:8", "const:4:8"]]
- 00794b88 ["CALL", null, ["callee:00c55020:8"]]
+ 00794b94 ["INT_ADD", "register:40f0:8", ["const:794b94:8", "const:4:8"]]
+ 00794b94 ["CALL", null, ["callee:00c55020:8"]]
- 00794b88 bytes 82001394
+ 00794b94 bytes 23011394
- 00794b9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00794b9c ["INT_ADD", "register:40f0:8", ["const:794b9c:8", "const:4:8"]]
- 00794b9c ["CALLIND", null, ["register:0:8"]]
+ 00794ba8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00794ba8 ["INT_ADD", "register:40f0:8", ["const:794ba8:8", "const:4:8"]]
+ 00794ba8 ["CALLIND", null, ["register:0:8"]]
- 00794b9c bytes 00013fd6
+ 00794ba8 bytes 00013fd6
- 00794ba4 ["INT_ADD", "register:40f0:8", ["const:794ba4:8", "const:4:8"]]
- 00794ba4 ["CALL", null, ["callee:00c591b0:8"]]
+ 00794bb0 ["INT_ADD", "register:40f0:8", ["const:794bb0:8", "const:4:8"]]
+ 00794bb0 ["CALL", null, ["callee:00c591b0:8"]]
- 00794ba4 bytes df101394
+ 00794bb0 bytes 80111394
~~~


<a id="compare-05e317ceb9b430c7e1ffdb39e9513449"></a>

### [`00794bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794bd4.md) → [`00794be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794be0.md) FUN_00794be0

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0092a498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092a/0092a498.md) · 呼出先 2件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`0092a18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092a/0092a18c.md)
- 新版 呼出元 1件 [`0092a800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a800.md) · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0092a4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a4f4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00794be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794bd4.md#insn-00794be4) · [`00794bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794bd4.md#insn-00794bf0)
- 新版 [`00794bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794be0.md#insn-00794bf0) · [`00794bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794be0.md#insn-00794bfc)

~~~diff
- 00794be4 ["INT_ADD", "register:40f0:8", ["const:794be4:8", "const:4:8"]]
- 00794be4 ["CALL", null, ["callee:00852654:8"]]
+ 00794bf0 ["INT_ADD", "register:40f0:8", ["const:794bf0:8", "const:4:8"]]
+ 00794bf0 ["CALL", null, ["callee:00852654:8"]]
- 00794be4 bytes 46f60294
+ 00794bf0 bytes 99f60294
- 00794bf0 ["INT_ADD", "register:40f0:8", ["const:794bf0:8", "const:4:8"]]
- 00794bf0 ["CALL", null, ["callee:0092a4f4:8"]]
+ 00794bfc ["INT_ADD", "register:40f0:8", ["const:794bfc:8", "const:4:8"]]
+ 00794bfc ["CALL", null, ["callee:0092a4f4:8"]]
- 00794bf0 bytes 67550694
+ 00794bfc bytes 3e560694
~~~


<a id="compare-5fc70f07817a826c2cb33ce5df4074df"></a>

### [`00794d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794d70.md) → [`00794d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794d7c.md) FUN_00794d7c

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`00790a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00790/00790a90.md) [`00791658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00791/00791658.md) [`00791d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00791/00791d44.md) [`00792294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00792/00792294.md) [`007928b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00792/007928b8.md) · 呼出先 6件 [`00540abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540abc.md) [`00794ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794ec4.md) [`00794fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794fa0.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 5件 [`00790a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/00790a9c.md) [`00791664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791664.md) [`00791d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00791/00791d50.md) [`007922a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/007922a0.md) [`007928c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/007928c4.md) · 呼出先 6件 [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) [`00794ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794ed0.md) [`00794fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794fac.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00794dcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794d70.md#insn-00794dcc) · [`00794e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794d70.md#insn-00794e28) · [`00794e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794d70.md#insn-00794e84)
- 新版 [`00794dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794d7c.md#insn-00794dd8) · [`00794e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794d7c.md#insn-00794e34) · [`00794e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794d7c.md#insn-00794e90)

~~~diff
- 00794dcc ["INT_ADD", "register:40f0:8", ["const:794dcc:8", "const:4:8"]]
- 00794dcc ["CALL", null, ["callee:00c591c0:8"]]
+ 00794dd8 ["INT_ADD", "register:40f0:8", ["const:794dd8:8", "const:4:8"]]
+ 00794dd8 ["CALL", null, ["callee:00c591c0:8"]]
- 00794dcc bytes 59101394
+ 00794dd8 bytes fa101394
- 00794e28 ["INT_ADD", "register:40f0:8", ["const:794e28:8", "const:4:8"]]
- 00794e28 ["CALL", null, ["callee:00540acc:8"]]
+ 00794e34 ["INT_ADD", "register:40f0:8", ["const:794e34:8", "const:4:8"]]
+ 00794e34 ["CALL", null, ["callee:00540acc:8"]]
- 00794e28 bytes 25aff697
+ 00794e34 bytes 26aff697
- 00794e84 ["INT_ADD", "register:40f0:8", ["const:794e84:8", "const:4:8"]]
- 00794e84 ["CALL", null, ["callee:00794fac:8"]]
+ 00794e90 ["INT_ADD", "register:40f0:8", ["const:794e90:8", "const:4:8"]]
+ 00794e90 ["CALL", null, ["callee:00794fac:8"]]
- 00794e84 bytes 47000094
+ 00794e90 bytes 47000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-79b0d153ff45d1988efc7c4f7597689d"></a>

### [`00794ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794ec4.md) → [`00794ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794ed0.md) FUN_00794ed0

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00794d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794d70.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00794d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794d7c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00794f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794ec4.md#insn-00794f2c) · [`00794f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794ec4.md#insn-00794f74)
- 新版 [`00794f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794ed0.md#insn-00794f38) · [`00794f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794ed0.md#insn-00794f80)

~~~diff
- 00794f2c ["INT_ADD", "register:40f0:8", ["const:794f2c:8", "const:4:8"]]
- 00794f2c ["CALL", null, ["callee:00c591e0:8"]]
+ 00794f38 ["INT_ADD", "register:40f0:8", ["const:794f38:8", "const:4:8"]]
+ 00794f38 ["CALL", null, ["callee:00c591e0:8"]]
- 00794f2c bytes 09101394
+ 00794f38 bytes aa101394
- 00794f74 ["INT_ADD", "register:40f0:8", ["const:794f74:8", "const:4:8"]]
- 00794f74 ["CALL", null, ["callee:00c591e0:8"]]
+ 00794f80 ["INT_ADD", "register:40f0:8", ["const:794f80:8", "const:4:8"]]
+ 00794f80 ["CALL", null, ["callee:00c591e0:8"]]
- 00794f74 bytes f70f1394
+ 00794f80 bytes 98101394
~~~


<a id="compare-c30d453c9aca2eef873a0417a48d49b1"></a>

### [`00794fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794fb4.md) → [`00794fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794fc0.md) FUN_00794fc0

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00794ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794fb4.md#insn-00794ff8) · [`00795040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794fb4.md#insn-00795040)
- 新版 [`00795004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794fc0.md#insn-00795004) · [`0079504c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794fc0.md#insn-0079504c)

~~~diff
- 00794ff8 ["INT_ADD", "register:40f0:8", ["const:794ff8:8", "const:4:8"]]
- 00794ff8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00795004 ["INT_ADD", "register:40f0:8", ["const:795004:8", "const:4:8"]]
+ 00795004 ["CALL", null, ["callee:00c591e0:8"]]
- 00794ff8 bytes d60f1394
+ 00795004 bytes 77101394
- 00795040 ["INT_ADD", "register:40f0:8", ["const:795040:8", "const:4:8"]]
- 00795040 ["CALL", null, ["callee:00c591e0:8"]]
+ 0079504c ["INT_ADD", "register:40f0:8", ["const:79504c:8", "const:4:8"]]
+ 0079504c ["CALL", null, ["callee:00c591e0:8"]]
- 00795040 bytes c40f1394
+ 0079504c bytes 65101394
~~~


<a id="compare-189e126835379f9236da0eaf8bdea508"></a>

### [`00795328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00795/00795328.md) → [`00795334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795334.md) FUN_00795334

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007932e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00793/007932e8.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007932f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00793/007932f4.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00795398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00795/00795328.md#insn-00795398) · [`007953ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00795/00795328.md#insn-007953ac) · [`007953b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00795/00795328.md#insn-007953b4)
- 新版 [`007953a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795334.md#insn-007953a4) · [`007953b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795334.md#insn-007953b8) · [`007953c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795334.md#insn-007953c0)

~~~diff
- 00795398 ["INT_ADD", "register:40f0:8", ["const:795398:8", "const:4:8"]]
- 00795398 ["CALL", null, ["callee:00c55020:8"]]
+ 007953a4 ["INT_ADD", "register:40f0:8", ["const:7953a4:8", "const:4:8"]]
+ 007953a4 ["CALL", null, ["callee:00c55020:8"]]
- 00795398 bytes 7efe1294
+ 007953a4 bytes 1fff1294
- 007953ac ["COPY", "register:0:8", ["register:4040:8"]]
- 007953ac ["INT_ADD", "register:40f0:8", ["const:7953ac:8", "const:4:8"]]
- 007953ac ["CALLIND", null, ["register:0:8"]]
+ 007953b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007953b8 ["INT_ADD", "register:40f0:8", ["const:7953b8:8", "const:4:8"]]
+ 007953b8 ["CALLIND", null, ["register:0:8"]]
- 007953ac bytes 00013fd6
+ 007953b8 bytes 00013fd6
- 007953b4 ["INT_ADD", "register:40f0:8", ["const:7953b4:8", "const:4:8"]]
- 007953b4 ["CALL", null, ["callee:00c591b0:8"]]
+ 007953c0 ["INT_ADD", "register:40f0:8", ["const:7953c0:8", "const:4:8"]]
+ 007953c0 ["CALL", null, ["callee:00c591b0:8"]]
- 007953b4 bytes db0e1394
+ 007953c0 bytes 7c0f1394
~~~


<a id="compare-59d20f36408dbf8ca657f26ed35ac6fc"></a>

### [`007959c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00795/007959c8.md) → [`007959d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007959d4.md) FUN_007959d4

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00795a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00795/007959c8.md#insn-00795a3c) · [`00795a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00795/007959c8.md#insn-00795a50) · [`00795a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00795/007959c8.md#insn-00795a58)
- 新版 [`00795a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007959d4.md#insn-00795a48) · [`00795a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007959d4.md#insn-00795a5c) · [`00795a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/007959d4.md#insn-00795a64)

~~~diff
- 00795a3c ["INT_ADD", "register:40f0:8", ["const:795a3c:8", "const:4:8"]]
- 00795a3c ["CALL", null, ["callee:00c55020:8"]]
+ 00795a48 ["INT_ADD", "register:40f0:8", ["const:795a48:8", "const:4:8"]]
+ 00795a48 ["CALL", null, ["callee:00c55020:8"]]
- 00795a3c bytes d5fc1294
+ 00795a48 bytes 76fd1294
- 00795a50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00795a50 ["INT_ADD", "register:40f0:8", ["const:795a50:8", "const:4:8"]]
- 00795a50 ["CALLIND", null, ["register:0:8"]]
+ 00795a5c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00795a5c ["INT_ADD", "register:40f0:8", ["const:795a5c:8", "const:4:8"]]
+ 00795a5c ["CALLIND", null, ["register:0:8"]]
- 00795a50 bytes 00013fd6
+ 00795a5c bytes 00013fd6
- 00795a58 ["INT_ADD", "register:40f0:8", ["const:795a58:8", "const:4:8"]]
- 00795a58 ["CALL", null, ["callee:00c591b0:8"]]
+ 00795a64 ["INT_ADD", "register:40f0:8", ["const:795a64:8", "const:4:8"]]
+ 00795a64 ["CALL", null, ["callee:00c591b0:8"]]
- 00795a58 bytes 320d1394
+ 00795a64 bytes d30d1394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9df69805c49a163bcc933ee025a6fe4b"></a>

### [`00796310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796310.md) → [`0079631c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/0079631c.md) FUN_0079631c

採用 · 移動量 `+0xc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`0059aa68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059aa68.md) [`0059b178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b178.md) [`005adbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adbd0.md) [`005aecd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aecd4.md) · 呼出先 3件 [`00796418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796418.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 4件 [`0059aa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md) [`0059b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md) [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) · 呼出先 3件 [`00796424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796424.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007963d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796310.md#insn-007963d4) · [`007963e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796310.md#insn-007963e8) · [`007963f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796310.md#insn-007963f0)
- 新版 [`007963e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/0079631c.md#insn-007963e0) · [`007963f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/0079631c.md#insn-007963f4) · [`007963fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/0079631c.md#insn-007963fc)

~~~diff
- 007963d4 ["INT_ADD", "register:40f0:8", ["const:7963d4:8", "const:4:8"]]
- 007963d4 ["CALL", null, ["callee:00c55020:8"]]
+ 007963e0 ["INT_ADD", "register:40f0:8", ["const:7963e0:8", "const:4:8"]]
+ 007963e0 ["CALL", null, ["callee:00c55020:8"]]
- 007963d4 bytes 6ffa1294
+ 007963e0 bytes 10fb1294
- 007963e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 007963e8 ["INT_ADD", "register:40f0:8", ["const:7963e8:8", "const:4:8"]]
- 007963e8 ["CALLIND", null, ["register:0:8"]]
+ 007963f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007963f4 ["INT_ADD", "register:40f0:8", ["const:7963f4:8", "const:4:8"]]
+ 007963f4 ["CALLIND", null, ["register:0:8"]]
- 007963e8 bytes 00013fd6
+ 007963f4 bytes 00013fd6
- 007963f0 ["INT_ADD", "register:40f0:8", ["const:7963f0:8", "const:4:8"]]
- 007963f0 ["CALL", null, ["callee:00c591b0:8"]]
+ 007963fc ["INT_ADD", "register:40f0:8", ["const:7963fc:8", "const:4:8"]]
+ 007963fc ["CALL", null, ["callee:00c591b0:8"]]
- 007963f0 bytes cc0a1394
+ 007963fc bytes 6d0b1394
~~~


<a id="compare-df50b467d52d628547319d28f1af3e85"></a>

### [`00796538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796538.md) → [`00796544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796544.md) FUN_00796544

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00796290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796290.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00796694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796694.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0079629c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/0079629c.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`007966a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/007966a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, local_def_use, operands_and_dependencies

命令の説明率　旧版 97.70% / 新版 97.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007965a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796538.md#insn-007965a4) · [`007965d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796538.md#insn-007965d0) · [`00796630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796538.md#insn-00796630)
- 新版 [`007965b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796544.md#insn-007965b0) · [`007965dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796544.md#insn-007965dc) · [`0079663c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796544.md#insn-0079663c)

~~~diff
- 007965a4 ["INT_ADD", "register:40f0:8", ["const:7965a4:8", "const:4:8"]]
- 007965a4 ["CALL", null, ["callee:00c591c0:8"]]
+ 007965b0 ["INT_ADD", "register:40f0:8", ["const:7965b0:8", "const:4:8"]]
+ 007965b0 ["CALL", null, ["callee:00c591c0:8"]]
- 007965a4 bytes 630a1394
+ 007965b0 bytes 040b1394
- 007965d0 ["INT_ADD", "register:40f0:8", ["const:7965d0:8", "const:4:8"]]
- 007965d0 ["CALL", null, ["callee:00c54ff0:8"]]
+ 007965dc ["INT_ADD", "register:40f0:8", ["const:7965dc:8", "const:4:8"]]
+ 007965dc ["CALL", null, ["callee:00c54ff0:8"]]
- 007965d0 bytes e4f91294
+ 007965dc bytes 85fa1294
- 00796630 ["INT_ADD", "register:40f0:8", ["const:796630:8", "const:4:8"]]
- 00796630 ["CALL", null, ["callee:00c55020:8"]]
+ 0079663c ["INT_ADD", "register:40f0:8", ["const:79663c:8", "const:4:8"]]
+ 0079663c ["CALL", null, ["callee:00c55020:8"]]
- 00796630 bytes d8f91294
+ 0079663c bytes 79fa1294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b48aa846c96b9766d0268e6df89bd541"></a>

### [`00796a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796a38.md) → [`00796a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a44.md) FUN_00796a44

採用 · 移動量 `+0xc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0079c7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079c/0079c7d4.md) · 呼出先 2件 [`00796a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796a68.md) [`00796f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796f2c.md)
- 新版 呼出元 1件 [`0079c8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c8d8.md) · 呼出先 2件 [`00796a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a74.md) [`00796f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796f38.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00796a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796a38.md#insn-00796a50)
- 新版 [`00796a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a44.md#insn-00796a5c)

~~~diff
- 00796a50 ["INT_ADD", "register:40f0:8", ["const:796a50:8", "const:4:8"]]
- 00796a50 ["CALL", null, ["callee:00796a74:8"]]
+ 00796a5c ["INT_ADD", "register:40f0:8", ["const:796a5c:8", "const:4:8"]]
+ 00796a5c ["CALL", null, ["callee:00796a74:8"]]
- 00796a50 bytes 06000094
+ 00796a5c bytes 06000094
~~~


<a id="compare-9fef7723ddb61b363cfebce39e2152df"></a>

### [`00797f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00797/00797f0c.md) → [`00797f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md) FUN_00797f1c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`008495b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/008495b4.md) [`00852508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/00852508.md) · 呼出先 4件 [`0079d50c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d50c.md) [`0079d5ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d5ac.md) [`0079d61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d61c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084970c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/0084970c.md) [`00852660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852660.md) · 呼出先 4件 [`0079d628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d628.md) [`0079d6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md) [`0079d738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00797f54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00797/00797f0c.md#insn-00797f54) · [`00797f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00797/00797f0c.md#insn-00797f64) · [`00797f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00797/00797f0c.md#insn-00797f78)
- 新版 [`00797f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md#insn-00797f64) · [`00797f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md#insn-00797f74) · [`00797f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md#insn-00797f88)

~~~diff
- 00797f54 ["INT_ADD", "register:40f0:8", ["const:797f54:8", "const:4:8"]]
- 00797f54 ["CALL", null, ["callee:00c591e0:8"]]
+ 00797f64 ["INT_ADD", "register:40f0:8", ["const:797f64:8", "const:4:8"]]
+ 00797f64 ["CALL", null, ["callee:00c591e0:8"]]
- 00797f54 bytes ff031394
+ 00797f64 bytes 9f041394
- 00797f64 ["INT_ADD", "register:40f0:8", ["const:797f64:8", "const:4:8"]]
- 00797f64 ["CALL", null, ["callee:00c591e0:8"]]
+ 00797f74 ["INT_ADD", "register:40f0:8", ["const:797f74:8", "const:4:8"]]
+ 00797f74 ["CALL", null, ["callee:00c591e0:8"]]
- 00797f64 bytes fb031394
+ 00797f74 bytes 9b041394
- 00797f78 ["INT_ADD", "register:40f0:8", ["const:797f78:8", "const:4:8"]]
- 00797f78 ["CALL", null, ["callee:0079d628:8"]]
+ 00797f88 ["INT_ADD", "register:40f0:8", ["const:797f88:8", "const:4:8"]]
+ 00797f88 ["CALL", null, ["callee:0079d628:8"]]
- 00797f78 bytes 65150094
+ 00797f88 bytes a8150094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d7924228491e92fdca6b4b6e41a15bc"></a>

### [`00799208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00799/00799208.md) → [`00799240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799240.md) FUN_00799240

採用 · 移動量 `+0x38` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008517dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00851/008517dc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00851934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00851/00851934.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079923c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00799/00799208.md#insn-0079923c)
- 新版 [`00799274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799240.md#insn-00799274)

~~~diff
- 0079923c ["INT_ADD", "register:40f0:8", ["const:79923c:8", "const:4:8"]]
- 0079923c ["CALL", null, ["callee:00c591e0:8"]]
+ 00799274 ["INT_ADD", "register:40f0:8", ["const:799274:8", "const:4:8"]]
+ 00799274 ["CALL", null, ["callee:00c591e0:8"]]
- 0079923c bytes 45ff1294
+ 00799274 bytes dbff1294
~~~


<a id="compare-694f98ccb0924c545cd5e8428bf2a54d"></a>

### [`00799258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00799/00799258.md) → [`00799290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799290.md) FUN_00799290

採用 · 移動量 `+0x38` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008517dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00851/008517dc.md) · 呼出先 4件 [`0079d50c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d50c.md) [`007a0264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0264.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00851934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00851/00851934.md) · 呼出先 4件 [`0079d628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d628.md) [`007a03a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a03a4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079927c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00799/00799258.md#insn-0079927c) · [`00799284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00799/00799258.md#insn-00799284) · [`00799298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00799/00799258.md#insn-00799298)
- 新版 [`007992b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799290.md#insn-007992b4) · [`007992bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799290.md#insn-007992bc) · [`007992d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799290.md#insn-007992d0)

~~~diff
- 0079927c ["INT_ADD", "register:40f0:8", ["const:79927c:8", "const:4:8"]]
- 0079927c ["CALL", null, ["callee:00c591c0:8"]]
+ 007992b4 ["INT_ADD", "register:40f0:8", ["const:7992b4:8", "const:4:8"]]
+ 007992b4 ["CALL", null, ["callee:00c591c0:8"]]
- 0079927c bytes 2dff1294
+ 007992b4 bytes c3ff1294
- 00799284 ["INT_ADD", "register:40f0:8", ["const:799284:8", "const:4:8"]]
- 00799284 ["CALL", null, ["callee:007a03a4:8"]]
+ 007992bc ["INT_ADD", "register:40f0:8", ["const:7992bc:8", "const:4:8"]]
+ 007992bc ["CALL", null, ["callee:007a03a4:8"]]
- 00799284 bytes f81b0094
+ 007992bc bytes 3a1c0094
- 00799298 ["INT_ADD", "register:40f0:8", ["const:799298:8", "const:4:8"]]
- 00799298 ["CALL", null, ["callee:0079d628:8"]]
+ 007992d0 ["INT_ADD", "register:40f0:8", ["const:7992d0:8", "const:4:8"]]
+ 007992d0 ["CALL", null, ["callee:0079d628:8"]]
- 00799298 bytes 9d100094
+ 007992d0 bytes d6100094
~~~


<a id="compare-ccb4b5f2dff38a4322cc386e379f3160"></a>

### [`0079d3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d3a8.md) → [`0079d4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d4c4.md) FUN_0079d4c4

採用 · 移動量 `+0x11c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0079d044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d044.md) [`007a13d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a13d4.md) · 呼出先 5件 [`005a47b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47b8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 2件 [`0079d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d160.md) [`007a1514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md) · 呼出先 5件 [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079d3fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d3a8.md#insn-0079d3fc) · [`0079d460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d3a8.md#insn-0079d460) · [`0079d488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d3a8.md#insn-0079d488)
- 新版 [`0079d518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d4c4.md#insn-0079d518) · [`0079d57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d4c4.md#insn-0079d57c) · [`0079d5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d4c4.md#insn-0079d5a4)

~~~diff
- 0079d3fc ["INT_ADD", "register:40f0:8", ["const:79d3fc:8", "const:4:8"]]
- 0079d3fc ["CALL", null, ["callee:00c591e0:8"]]
+ 0079d518 ["INT_ADD", "register:40f0:8", ["const:79d518:8", "const:4:8"]]
+ 0079d518 ["CALL", null, ["callee:00c591e0:8"]]
- 0079d3fc bytes d5ee1294
+ 0079d518 bytes 32ef1294
- 0079d460 ["INT_ADD", "register:40f0:8", ["const:79d460:8", "const:4:8"]]
- 0079d460 ["CALL", null, ["callee:00c591c0:8"]]
+ 0079d57c ["INT_ADD", "register:40f0:8", ["const:79d57c:8", "const:4:8"]]
+ 0079d57c ["CALL", null, ["callee:00c591c0:8"]]
- 0079d460 bytes b4ee1294
+ 0079d57c bytes 11ef1294
- 0079d488 ["INT_ADD", "register:40f0:8", ["const:79d488:8", "const:4:8"]]
- 0079d488 ["CALL", null, ["callee:00c59330:8"]]
+ 0079d5a4 ["INT_ADD", "register:40f0:8", ["const:79d5a4:8", "const:4:8"]]
+ 0079d5a4 ["CALL", null, ["callee:00c59330:8"]]
- 0079d488 bytes 06ef1294
+ 0079d5a4 bytes 63ef1294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d0bb1c8062998a650e0f118ab95660a"></a>

### [`0079d50c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d50c.md) → [`0079d628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d628.md) FUN_0079d628

採用 · 移動量 `+0x11c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00797f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00797/00797f0c.md) [`00799258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00799/00799258.md) · 呼出先 2件 [`005a4868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4868.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00797f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md) [`00799290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799290.md) · 呼出先 2件 [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079d554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d50c.md#insn-0079d554) · [`0079d564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d50c.md#insn-0079d564) · [`0079d574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d50c.md#insn-0079d574)
- 新版 [`0079d670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d628.md#insn-0079d670) · [`0079d680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d628.md#insn-0079d680) · [`0079d690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d628.md#insn-0079d690)

~~~diff
- 0079d554 ["INT_ADD", "register:40f0:8", ["const:79d554:8", "const:4:8"]]
- 0079d554 ["CALL", null, ["callee:00c591e0:8"]]
+ 0079d670 ["INT_ADD", "register:40f0:8", ["const:79d670:8", "const:4:8"]]
+ 0079d670 ["CALL", null, ["callee:00c591e0:8"]]
- 0079d554 bytes 7fee1294
+ 0079d670 bytes dcee1294
- 0079d564 ["INT_ADD", "register:40f0:8", ["const:79d564:8", "const:4:8"]]
- 0079d564 ["CALL", null, ["callee:00c591e0:8"]]
+ 0079d680 ["INT_ADD", "register:40f0:8", ["const:79d680:8", "const:4:8"]]
+ 0079d680 ["CALL", null, ["callee:00c591e0:8"]]
- 0079d564 bytes 7bee1294
+ 0079d680 bytes d8ee1294
- 0079d574 ["INT_ADD", "register:40f0:8", ["const:79d574:8", "const:4:8"]]
- 0079d574 ["CALL", null, ["callee:00c591e0:8"]]
+ 0079d690 ["INT_ADD", "register:40f0:8", ["const:79d690:8", "const:4:8"]]
+ 0079d690 ["CALL", null, ["callee:00c591e0:8"]]
- 0079d574 bytes 77ee1294
+ 0079d690 bytes d4ee1294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9f9b956a84b67104bda3c8f18dc9267"></a>

### [`0079d5ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d5ac.md) → [`0079d6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md) FUN_0079d6c8

採用 · 移動量 `+0x11c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00797f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00797/00797f0c.md) [`0079d5ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d5ac.md) · 呼出先 2件 [`0079d5ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d5ac.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00797f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md) [`0079d6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md) · 呼出先 2件 [`0079d6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079d5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d5ac.md#insn-0079d5c8) · [`0079d5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d5ac.md#insn-0079d5d4) · [`0079d608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d5ac.md#insn-0079d608)
- 新版 [`0079d6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md#insn-0079d6e4) · [`0079d6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md#insn-0079d6f0) · [`0079d724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md#insn-0079d724)

~~~diff
- 0079d5c8 ["INT_ADD", "register:40f0:8", ["const:79d5c8:8", "const:4:8"]]
- 0079d5c8 ["CALL", null, ["local:b0:8"]]
+ 0079d6e4 ["INT_ADD", "register:40f0:8", ["const:79d6e4:8", "const:4:8"]]
+ 0079d6e4 ["CALL", null, ["local:b0:8"]]
- 0079d5c8 bytes f9ffff97
+ 0079d6e4 bytes f9ffff97
- 0079d5d4 ["INT_ADD", "register:40f0:8", ["const:79d5d4:8", "const:4:8"]]
- 0079d5d4 ["CALL", null, ["local:b0:8"]]
+ 0079d6f0 ["INT_ADD", "register:40f0:8", ["const:79d6f0:8", "const:4:8"]]
+ 0079d6f0 ["CALL", null, ["local:b0:8"]]
- 0079d5d4 bytes f6ffff97
+ 0079d6f0 bytes f6ffff97
- 0079d608 ["COPY", "register:0:8", ["register:4040:8"]]
- 0079d608 ["INT_ADD", "register:40f0:8", ["const:79d608:8", "const:4:8"]]
- 0079d608 ["CALLIND", null, ["register:0:8"]]
+ 0079d724 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0079d724 ["INT_ADD", "register:40f0:8", ["const:79d724:8", "const:4:8"]]
+ 0079d724 ["CALLIND", null, ["register:0:8"]]
- 0079d608 bytes 00013fd6
+ 0079d724 bytes 00013fd6
~~~


<a id="compare-e119436fa5b17f8bbbdde33fa9a6ee61"></a>

### [`0079d61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d61c.md) → [`0079d738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md) FUN_0079d738

採用 · 移動量 `+0x11c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00797f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00797/00797f0c.md) [`0079d61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d61c.md) · 呼出先 2件 [`0079d61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d61c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00797f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md) [`0079d738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md) · 呼出先 2件 [`0079d738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079d638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d61c.md#insn-0079d638) · [`0079d644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d61c.md#insn-0079d644) · [`0079d678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d61c.md#insn-0079d678)
- 新版 [`0079d754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md#insn-0079d754) · [`0079d760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md#insn-0079d760) · [`0079d794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md#insn-0079d794)

~~~diff
- 0079d638 ["INT_ADD", "register:40f0:8", ["const:79d638:8", "const:4:8"]]
- 0079d638 ["CALL", null, ["local:b0:8"]]
+ 0079d754 ["INT_ADD", "register:40f0:8", ["const:79d754:8", "const:4:8"]]
+ 0079d754 ["CALL", null, ["local:b0:8"]]
- 0079d638 bytes f9ffff97
+ 0079d754 bytes f9ffff97
- 0079d644 ["INT_ADD", "register:40f0:8", ["const:79d644:8", "const:4:8"]]
- 0079d644 ["CALL", null, ["local:b0:8"]]
+ 0079d760 ["INT_ADD", "register:40f0:8", ["const:79d760:8", "const:4:8"]]
+ 0079d760 ["CALL", null, ["local:b0:8"]]
- 0079d644 bytes f6ffff97
+ 0079d760 bytes f6ffff97
- 0079d678 ["COPY", "register:0:8", ["register:4040:8"]]
- 0079d678 ["INT_ADD", "register:40f0:8", ["const:79d678:8", "const:4:8"]]
- 0079d678 ["CALLIND", null, ["register:0:8"]]
+ 0079d794 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0079d794 ["INT_ADD", "register:40f0:8", ["const:79d794:8", "const:4:8"]]
+ 0079d794 ["CALLIND", null, ["register:0:8"]]
- 0079d678 bytes 00013fd6
+ 0079d794 bytes 00013fd6
~~~


<a id="compare-7a81a7a569d0f65404aca67814e6c472"></a>

### [`0079d68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d68c.md) → [`0079d7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d7a8.md) FUN_0079d7a8

採用 · 移動量 `+0x11c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00797fb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00797/00797fb8.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00797fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797fc8.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079d6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d68c.md#insn-0079d6f8) · [`0079d708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d68c.md#insn-0079d708) · [`0079d728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d68c.md#insn-0079d728)
- 新版 [`0079d814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d7a8.md#insn-0079d814) · [`0079d824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d7a8.md#insn-0079d824) · [`0079d844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d7a8.md#insn-0079d844)

~~~diff
- 0079d6f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0079d6f8 ["INT_ADD", "register:40f0:8", ["const:79d6f8:8", "const:4:8"]]
- 0079d6f8 ["CALLIND", null, ["register:0:8"]]
+ 0079d814 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0079d814 ["INT_ADD", "register:40f0:8", ["const:79d814:8", "const:4:8"]]
+ 0079d814 ["CALLIND", null, ["register:0:8"]]
- 0079d6f8 bytes 00013fd6
+ 0079d814 bytes 00013fd6
- 0079d708 ["COPY", "register:0:8", ["register:4040:8"]]
- 0079d708 ["INT_ADD", "register:40f0:8", ["const:79d708:8", "const:4:8"]]
- 0079d708 ["CALLIND", null, ["register:0:8"]]
+ 0079d824 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0079d824 ["INT_ADD", "register:40f0:8", ["const:79d824:8", "const:4:8"]]
+ 0079d824 ["CALLIND", null, ["register:0:8"]]
- 0079d708 bytes 00013fd6
+ 0079d824 bytes 00013fd6
- 0079d728 ["COPY", "register:0:8", ["register:4040:8"]]
- 0079d728 ["INT_ADD", "register:40f0:8", ["const:79d728:8", "const:4:8"]]
- 0079d728 ["CALLIND", null, ["register:0:8"]]
+ 0079d844 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0079d844 ["INT_ADD", "register:40f0:8", ["const:79d844:8", "const:4:8"]]
+ 0079d844 ["CALLIND", null, ["register:0:8"]]
- 0079d728 bytes 00013fd6
+ 0079d844 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cbc66a0518f3922a55db8abf774696cc"></a>

### [`0079eafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079e/0079eafc.md) → [`0079ec3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079ec3c.md) FUN_0079ec3c

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0079c23c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079c/0079c23c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0079c340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c340.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079eb38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079e/0079eafc.md#insn-0079eb38)
- 新版 [`0079ec78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079ec3c.md#insn-0079ec78)

~~~diff
- 0079eb38 ["COPY", "register:0:8", ["register:4040:8"]]
- 0079eb38 ["INT_ADD", "register:40f0:8", ["const:79eb38:8", "const:4:8"]]
- 0079eb38 ["CALLIND", null, ["register:0:8"]]
+ 0079ec78 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0079ec78 ["INT_ADD", "register:40f0:8", ["const:79ec78:8", "const:4:8"]]
+ 0079ec78 ["CALLIND", null, ["register:0:8"]]
- 0079eb38 bytes 00013fd6
+ 0079ec78 bytes 00013fd6
~~~


<a id="compare-59e65c47d841798d74083ac3e1b1bdc4"></a>

### [`0079f4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079f/0079f4e0.md) → [`0079f620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f620.md) FUN_0079f620

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079f4fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079f/0079f4e0.md#insn-0079f4fc)
- 新版 [`0079f63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f620.md#insn-0079f63c)

~~~diff
- 0079f4fc ["INT_ADD", "register:40f0:8", ["const:79f4fc:8", "const:4:8"]]
- 0079f4fc ["CALL", null, ["callee:0045a0e4:8"]]
+ 0079f63c ["INT_ADD", "register:40f0:8", ["const:79f63c:8", "const:4:8"]]
+ 0079f63c ["CALL", null, ["callee:0045a0e4:8"]]
- 0079f4fc bytes f6eaf297
+ 0079f63c bytes aaeaf297
~~~


<a id="compare-9157250aa826188d5d48f12257c2b651"></a>

### [`007a0b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0b3c.md) → [`007a0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0c7c.md) FUN_007a0c7c

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`007a2438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a2438.md) [`007a3b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a3/007a3b3c.md) [`007a4610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a4/007a4610.md) [`007a5674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a5/007a5674.md) [`007a655c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a6/007a655c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 9件 [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) [`007a3c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3c7c.md) [`007a4750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a4/007a4750.md) [`007a57b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a5/007a57b4.md) [`007a669c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a6/007a669c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a0b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0b3c.md#insn-007a0b58)
- 新版 [`007a0c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0c7c.md#insn-007a0c98)

~~~diff
- 007a0b58 ["INT_ADD", "register:40f0:8", ["const:7a0b58:8", "const:4:8"]]
- 007a0b58 ["CALL", null, ["callee:00c591e0:8"]]
+ 007a0c98 ["INT_ADD", "register:40f0:8", ["const:7a0c98:8", "const:4:8"]]
+ 007a0c98 ["CALL", null, ["callee:00c591e0:8"]]
- 007a0b58 bytes fee01294
+ 007a0c98 bytes 52e11294
~~~


<a id="compare-d39f9773b89a5b40d42f39d603fe3595"></a>

### [`007a0bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0bb8.md) → [`007a0cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0cf8.md) FUN_007a0cf8

採用 · 移動量 `+0x140` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00798494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00798/00798494.md) [`00798648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00798/00798648.md) · 呼出先 10件 [`005a47b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47b8.md) [`007a0ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0ee4.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00b0ef94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b0e/00b0ef94.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md)
- 新版 呼出元 2件 [`007984cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00798/007984cc.md) [`00798680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00798/00798680.md) · 呼出先 10件 [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`007a1024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00b0f218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0f/00b0f218.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a0c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0bb8.md#insn-007a0c7c) · [`007a0c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0bb8.md#insn-007a0c98) · [`007a0cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0bb8.md#insn-007a0cb8)
- 新版 [`007a0dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0cf8.md#insn-007a0dbc) · [`007a0dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0cf8.md#insn-007a0dd8) · [`007a0df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0cf8.md#insn-007a0df8)

~~~diff
- 007a0c7c ["INT_ADD", "register:40f0:8", ["const:7a0c7c:8", "const:4:8"]]
- 007a0c7c ["CALL", null, ["callee:00c591c0:8"]]
+ 007a0dbc ["INT_ADD", "register:40f0:8", ["const:7a0dbc:8", "const:4:8"]]
+ 007a0dbc ["CALL", null, ["callee:00c591c0:8"]]
- 007a0c7c bytes ade01294
+ 007a0dbc bytes 01e11294
- 007a0c98 ["INT_ADD", "register:40f0:8", ["const:7a0c98:8", "const:4:8"]]
- 007a0c98 ["CALL", null, ["callee:00c59330:8"]]
+ 007a0dd8 ["INT_ADD", "register:40f0:8", ["const:7a0dd8:8", "const:4:8"]]
+ 007a0dd8 ["CALL", null, ["callee:00c59330:8"]]
- 007a0c98 bytes 02e11294
+ 007a0dd8 bytes 56e11294
- 007a0cb8 ["INT_ADD", "register:40f0:8", ["const:7a0cb8:8", "const:4:8"]]
- 007a0cb8 ["CALL", null, ["callee:007a1024:8"]]
+ 007a0df8 ["INT_ADD", "register:40f0:8", ["const:7a0df8:8", "const:4:8"]]
+ 007a0df8 ["CALL", null, ["callee:007a1024:8"]]
- 007a0cb8 bytes 8b000094
+ 007a0df8 bytes 8b000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85a4f1a66043843f987e1fd45f196a01"></a>

### [`007a0ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0ee4.md) → [`007a1024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md) FUN_007a1024

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007a0bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0bb8.md) [`007a0ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0ee4.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005a47b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47b8.md) [`0073807c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00738/0073807c.md) [`007a0ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0ee4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`007a0cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0cf8.md) [`007a1024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`00738088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738088.md) [`007a1024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a0f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0ee4.md#insn-007a0f88) · [`007a1054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0ee4.md#insn-007a1054) · [`007a1088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0ee4.md#insn-007a1088)
- 新版 [`007a10c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md#insn-007a10c8) · [`007a1194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md#insn-007a1194) · [`007a11c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1024.md#insn-007a11c8)

~~~diff
- 007a0f88 ["INT_ADD", "register:40f0:8", ["const:7a0f88:8", "const:4:8"]]
- 007a0f88 ["CALL", null, ["callee:00738088:8"]]
+ 007a10c8 ["INT_ADD", "register:40f0:8", ["const:7a10c8:8", "const:4:8"]]
+ 007a10c8 ["CALL", null, ["callee:00738088:8"]]
- 007a0f88 bytes 3d5cfe97
+ 007a10c8 bytes f05bfe97
- 007a1054 ["INT_ADD", "register:40f0:8", ["const:7a1054:8", "const:4:8"]]
- 007a1054 ["CALL", null, ["callee:00c591c0:8"]]
+ 007a1194 ["INT_ADD", "register:40f0:8", ["const:7a1194:8", "const:4:8"]]
+ 007a1194 ["CALL", null, ["callee:00c591c0:8"]]
- 007a1054 bytes b7df1294
+ 007a1194 bytes 0be01294
- 007a1088 ["INT_ADD", "register:40f0:8", ["const:7a1088:8", "const:4:8"]]
- 007a1088 ["CALL", null, ["callee:00c59330:8"]]
+ 007a11c8 ["INT_ADD", "register:40f0:8", ["const:7a11c8:8", "const:4:8"]]
+ 007a11c8 ["CALL", null, ["callee:00c59330:8"]]
- 007a1088 bytes 06e01294
+ 007a11c8 bytes 5ae01294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba6cb2bceb75468e399e063728afa5e2"></a>

### [`007a13d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a13d4.md) → [`007a1514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md) FUN_007a1514

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0079c7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079c/0079c7d4.md) · 呼出先 8件 [`005979bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979bc.md) [`005981a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/005981a8.md) [`0079d3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d3a8.md) [`007a2078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a2078.md) [`007a22a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a22a0.md)
- 新版 呼出元 1件 [`0079c8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c8d8.md) · 呼出先 8件 [`005979cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md) [`005981b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/005981b8.md) [`0079d4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d4c4.md) [`007a21b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md) [`007a23e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a23e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a13d4.md#insn-007a1410) · [`007a1430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a13d4.md#insn-007a1430) · [`007a1454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a13d4.md#insn-007a1454)
- 新版 [`007a1550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md#insn-007a1550) · [`007a1570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md#insn-007a1570) · [`007a1594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md#insn-007a1594)

~~~diff
- 007a1410 ["INT_ADD", "register:40f0:8", ["const:7a1410:8", "const:4:8"]]
- 007a1410 ["CALL", null, ["callee:005979cc:8"]]
+ 007a1550 ["INT_ADD", "register:40f0:8", ["const:7a1550:8", "const:4:8"]]
+ 007a1550 ["CALL", null, ["callee:005979cc:8"]]
- 007a1410 bytes 6bd9f797
+ 007a1550 bytes 1fd9f797
- 007a1430 ["INT_ADD", "register:40f0:8", ["const:7a1430:8", "const:4:8"]]
- 007a1430 ["CALL", null, ["callee:005981b8:8"]]
+ 007a1570 ["INT_ADD", "register:40f0:8", ["const:7a1570:8", "const:4:8"]]
+ 007a1570 ["CALL", null, ["callee:005981b8:8"]]
- 007a1430 bytes 5edbf797
+ 007a1570 bytes 12dbf797
- 007a1454 ["INT_ADD", "register:40f0:8", ["const:7a1454:8", "const:4:8"]]
- 007a1454 ["CALL", null, ["callee:00c59760:8"]]
+ 007a1594 ["INT_ADD", "register:40f0:8", ["const:7a1594:8", "const:4:8"]]
+ 007a1594 ["CALL", null, ["callee:00c59760:8"]]
- 007a1454 bytes 1fe01294
+ 007a1594 bytes 73e01294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b432f50cfd409559a2acb302dd5d936f"></a>

### [`007a1544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1544.md) → [`007a1684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md) FUN_007a1684

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007992d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00799/007992d4.md) · 呼出先 13件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00597dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dec.md) [`005981a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/005981a8.md) [`005a47b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47b8.md) [`007a1a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1a44.md)
- 新版 呼出元 1件 [`0079930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/0079930c.md) · 呼出先 13件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`005981b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/005981b8.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`007a1b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1b84.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1544.md#insn-007a1580) · [`007a15b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1544.md#insn-007a15b8) · [`007a1640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1544.md#insn-007a1640)
- 新版 [`007a16c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md#insn-007a16c0) · [`007a16f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md#insn-007a16f8) · [`007a1780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md#insn-007a1780)

~~~diff
- 007a1580 ["INT_ADD", "register:40f0:8", ["const:7a1580:8", "const:4:8"]]
- 007a1580 ["CALL", null, ["callee:005981b8:8"]]
+ 007a16c0 ["INT_ADD", "register:40f0:8", ["const:7a16c0:8", "const:4:8"]]
+ 007a16c0 ["CALL", null, ["callee:005981b8:8"]]
- 007a1580 bytes 0adbf797
+ 007a16c0 bytes bedaf797
- 007a15b8 ["INT_ADD", "register:40f0:8", ["const:7a15b8:8", "const:4:8"]]
- 007a15b8 ["CALL", null, ["callee:007a2578:8"]]
+ 007a16f8 ["INT_ADD", "register:40f0:8", ["const:7a16f8:8", "const:4:8"]]
+ 007a16f8 ["CALL", null, ["callee:007a2578:8"]]
- 007a15b8 bytes a0030094
+ 007a16f8 bytes a0030094
- 007a1640 ["INT_ADD", "register:40f0:8", ["const:7a1640:8", "const:4:8"]]
- 007a1640 ["CALL", null, ["callee:0043be90:8"]]
+ 007a1780 ["INT_ADD", "register:40f0:8", ["const:7a1780:8", "const:4:8"]]
+ 007a1780 ["CALL", null, ["callee:0043be90:8"]]
- 007a1640 bytes 106af297
+ 007a1780 bytes c469f297
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1eb3572680dd6bd45ef5c2cd3add40e3"></a>

### [`007a1a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1a44.md) → [`007a1b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1b84.md) FUN_007a1b84

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007a1544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1544.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007a1684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1a44.md#insn-007a1b04) · [`007a1b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1a44.md#insn-007a1b30) · [`007a1b6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1a44.md#insn-007a1b6c)
- 新版 [`007a1c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1b84.md#insn-007a1c44) · [`007a1c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1b84.md#insn-007a1c70) · [`007a1cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1b84.md#insn-007a1cac)

~~~diff
- 007a1b04 ["INT_ADD", "register:40f0:8", ["const:7a1b04:8", "const:4:8"]]
- 007a1b04 ["CALL", null, ["callee:00c591e0:8"]]
+ 007a1c44 ["INT_ADD", "register:40f0:8", ["const:7a1c44:8", "const:4:8"]]
+ 007a1c44 ["CALL", null, ["callee:00c591e0:8"]]
- 007a1b04 bytes 13dd1294
+ 007a1c44 bytes 67dd1294
- 007a1b30 ["INT_ADD", "register:40f0:8", ["const:7a1b30:8", "const:4:8"]]
- 007a1b30 ["CALL", null, ["callee:00c591e0:8"]]
+ 007a1c70 ["INT_ADD", "register:40f0:8", ["const:7a1c70:8", "const:4:8"]]
+ 007a1c70 ["CALL", null, ["callee:00c591e0:8"]]
- 007a1b30 bytes 08dd1294
+ 007a1c70 bytes 5cdd1294
- 007a1b6c ["INT_ADD", "register:40f0:8", ["const:7a1b6c:8", "const:4:8"]]
- 007a1b6c ["CALL", null, ["callee:00c591e0:8"]]
+ 007a1cac ["INT_ADD", "register:40f0:8", ["const:7a1cac:8", "const:4:8"]]
+ 007a1cac ["CALL", null, ["callee:00c591e0:8"]]
- 007a1b6c bytes f9dc1294
+ 007a1cac bytes 4ddd1294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40a41ba66822db9e66fa525b43470543"></a>

### [`007a1ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1ba8.md) → [`007a1ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1ce8.md) FUN_007a1ce8

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007a1544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1544.md) · 呼出先 3件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007a1684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md) · 呼出先 3件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1ba8.md#insn-007a1c08) · [`007a1c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1ba8.md#insn-007a1c98) · [`007a1ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1ba8.md#insn-007a1ca8)
- 新版 [`007a1d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1ce8.md#insn-007a1d48) · [`007a1dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1ce8.md#insn-007a1dd8) · [`007a1de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1ce8.md#insn-007a1de8)

~~~diff
- 007a1c08 ["INT_ADD", "register:40f0:8", ["const:7a1c08:8", "const:4:8"]]
- 007a1c08 ["CALL", null, ["callee:00c591c0:8"]]
+ 007a1d48 ["INT_ADD", "register:40f0:8", ["const:7a1d48:8", "const:4:8"]]
+ 007a1d48 ["CALL", null, ["callee:00c591c0:8"]]
- 007a1c08 bytes cadc1294
+ 007a1d48 bytes 1edd1294
- 007a1c98 ["INT_ADD", "register:40f0:8", ["const:7a1c98:8", "const:4:8"]]
- 007a1c98 ["CALL", null, ["callee:00c591e0:8"]]
+ 007a1dd8 ["INT_ADD", "register:40f0:8", ["const:7a1dd8:8", "const:4:8"]]
+ 007a1dd8 ["CALL", null, ["callee:00c591e0:8"]]
- 007a1c98 bytes aedc1294
+ 007a1dd8 bytes 02dd1294
- 007a1ca8 ["INT_ADD", "register:40f0:8", ["const:7a1ca8:8", "const:4:8"]]
- 007a1ca8 ["CALL", null, ["callee:00c591e0:8"]]
+ 007a1de8 ["INT_ADD", "register:40f0:8", ["const:7a1de8:8", "const:4:8"]]
+ 007a1de8 ["CALL", null, ["callee:00c591e0:8"]]
- 007a1ca8 bytes aadc1294
+ 007a1de8 bytes fedc1294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a804d80311d8defa1901fc9abf4d74d9"></a>

### [`007a1d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1d04.md) → [`007a1e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md) FUN_007a1e44

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007a1544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1544.md) · 呼出先 6件 [`007a1e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1e4c.md) [`007a1ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1ee4.md) [`007a1f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1f5c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`007a1684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md) · 呼出先 6件 [`007a1f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1f8c.md) [`007a2024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2024.md) [`007a209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a209c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1d04.md#insn-007a1d60) · [`007a1da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1d04.md#insn-007a1da8) · [`007a1e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1d04.md#insn-007a1e0c)
- 新版 [`007a1ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md#insn-007a1ea0) · [`007a1ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md#insn-007a1ee8) · [`007a1f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md#insn-007a1f4c)

~~~diff
- 007a1d60 ["INT_ADD", "register:40f0:8", ["const:7a1d60:8", "const:4:8"]]
- 007a1d60 ["CALL", null, ["callee:00c591c0:8"]]
+ 007a1ea0 ["INT_ADD", "register:40f0:8", ["const:7a1ea0:8", "const:4:8"]]
+ 007a1ea0 ["CALL", null, ["callee:00c591c0:8"]]
- 007a1d60 bytes 74dc1294
+ 007a1ea0 bytes c8dc1294
- 007a1da8 ["INT_ADD", "register:40f0:8", ["const:7a1da8:8", "const:4:8"]]
- 007a1da8 ["CALL", null, ["callee:007a209c:8"]]
+ 007a1ee8 ["INT_ADD", "register:40f0:8", ["const:7a1ee8:8", "const:4:8"]]
+ 007a1ee8 ["CALL", null, ["callee:007a209c:8"]]
- 007a1da8 bytes 6d000094
+ 007a1ee8 bytes 6d000094
- 007a1e0c ["INT_ADD", "register:40f0:8", ["const:7a1e0c:8", "const:4:8"]]
- 007a1e0c ["CALL", null, ["callee:007a2024:8"]]
+ 007a1f4c ["INT_ADD", "register:40f0:8", ["const:7a1f4c:8", "const:4:8"]]
+ 007a1f4c ["CALL", null, ["callee:007a2024:8"]]
- 007a1e0c bytes 36000094
+ 007a1f4c bytes 36000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b429360c7bdc71e82d92032b6b99c97"></a>

### [`007a1e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1e4c.md) → [`007a1f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1f8c.md) FUN_007a1f8c

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007a1d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1d04.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007a1e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1e4c.md#insn-007a1eb0) · [`007a1ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1e4c.md#insn-007a1ec0)
- 新版 [`007a1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1f8c.md#insn-007a1ff0) · [`007a2000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1f8c.md#insn-007a2000)

~~~diff
- 007a1eb0 ["INT_ADD", "register:40f0:8", ["const:7a1eb0:8", "const:4:8"]]
- 007a1eb0 ["CALL", null, ["callee:00c591e0:8"]]
+ 007a1ff0 ["INT_ADD", "register:40f0:8", ["const:7a1ff0:8", "const:4:8"]]
+ 007a1ff0 ["CALL", null, ["callee:00c591e0:8"]]
- 007a1eb0 bytes 28dc1294
+ 007a1ff0 bytes 7cdc1294
- 007a1ec0 ["INT_ADD", "register:40f0:8", ["const:7a1ec0:8", "const:4:8"]]
- 007a1ec0 ["CALL", null, ["callee:00c591e0:8"]]
+ 007a2000 ["INT_ADD", "register:40f0:8", ["const:7a2000:8", "const:4:8"]]
+ 007a2000 ["CALL", null, ["callee:00c591e0:8"]]
- 007a1ec0 bytes 24dc1294
+ 007a2000 bytes 78dc1294
~~~


<a id="compare-2521c60bd1a8a74d783b11a9acde54ac"></a>

### [`007a1ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1ef8.md) → [`007a2038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2038.md) FUN_007a2038

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1ef8.md#insn-007a1f38) · [`007a1f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1ef8.md#insn-007a1f48)
- 新版 [`007a2078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2038.md#insn-007a2078) · [`007a2088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2038.md#insn-007a2088)

~~~diff
- 007a1f38 ["INT_ADD", "register:40f0:8", ["const:7a1f38:8", "const:4:8"]]
- 007a1f38 ["CALL", null, ["callee:00c591e0:8"]]
+ 007a2078 ["INT_ADD", "register:40f0:8", ["const:7a2078:8", "const:4:8"]]
+ 007a2078 ["CALL", null, ["callee:00c591e0:8"]]
- 007a1f38 bytes 06dc1294
+ 007a2078 bytes 5adc1294
- 007a1f48 ["INT_ADD", "register:40f0:8", ["const:7a1f48:8", "const:4:8"]]
- 007a1f48 ["CALL", null, ["callee:00c591e0:8"]]
+ 007a2088 ["INT_ADD", "register:40f0:8", ["const:7a2088:8", "const:4:8"]]
+ 007a2088 ["CALL", null, ["callee:00c591e0:8"]]
- 007a1f48 bytes 02dc1294
+ 007a2088 bytes 56dc1294
~~~


<a id="compare-54a9967ead09c0e27a9065d70e4d05fa"></a>

### [`007a1f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1f5c.md) → [`007a209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a209c.md) FUN_007a209c

採用 · 移動量 `+0x140` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007a1d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1d04.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005a47b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47b8.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007a1e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a1fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1f5c.md#insn-007a1fbc) · [`007a2000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1f5c.md#insn-007a2000) · [`007a2018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1f5c.md#insn-007a2018)
- 新版 [`007a20fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a209c.md#insn-007a20fc) · [`007a2140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a209c.md#insn-007a2140) · [`007a2158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a209c.md#insn-007a2158)

~~~diff
- 007a1fbc ["INT_ADD", "register:40f0:8", ["const:7a1fbc:8", "const:4:8"]]
- 007a1fbc ["CALL", null, ["callee:0043be90:8"]]
+ 007a20fc ["INT_ADD", "register:40f0:8", ["const:7a20fc:8", "const:4:8"]]
+ 007a20fc ["CALL", null, ["callee:0043be90:8"]]
- 007a1fbc bytes b167f297
+ 007a20fc bytes 6567f297
- 007a2000 ["INT_ADD", "register:40f0:8", ["const:7a2000:8", "const:4:8"]]
- 007a2000 ["CALL", null, ["callee:00c591c0:8"]]
+ 007a2140 ["INT_ADD", "register:40f0:8", ["const:7a2140:8", "const:4:8"]]
+ 007a2140 ["CALL", null, ["callee:00c591c0:8"]]
- 007a2000 bytes ccdb1294
+ 007a2140 bytes 20dc1294
- 007a2018 ["INT_ADD", "register:40f0:8", ["const:7a2018:8", "const:4:8"]]
- 007a2018 ["CALL", null, ["callee:00c59330:8"]]
+ 007a2158 ["INT_ADD", "register:40f0:8", ["const:7a2158:8", "const:4:8"]]
+ 007a2158 ["CALL", null, ["callee:00c59330:8"]]
- 007a2018 bytes 22dc1294
+ 007a2158 bytes 76dc1294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de35bce4d917c02c78fe19ba9a2a8690"></a>

### [`007a2078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a2078.md) → [`007a21b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md) FUN_007a21b8

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007a0468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0468.md) [`007a13d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a13d4.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`007a1ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1ee4.md) [`007a22a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a22a0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`007a05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md) [`007a1514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`007a2024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2024.md) [`007a23e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a23e0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a2118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a2078.md#insn-007a2118) · [`007a2140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a2078.md#insn-007a2140) · [`007a21ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a2078.md#insn-007a21ec)
- 新版 [`007a2258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md#insn-007a2258) · [`007a2280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md#insn-007a2280) · [`007a232c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md#insn-007a232c)

~~~diff
- 007a2118 ["INT_ADD", "register:40f0:8", ["const:7a2118:8", "const:4:8"]]
- 007a2118 ["CALL", null, ["callee:00c591c0:8"]]
+ 007a2258 ["INT_ADD", "register:40f0:8", ["const:7a2258:8", "const:4:8"]]
+ 007a2258 ["CALL", null, ["callee:00c591c0:8"]]
- 007a2118 bytes 86db1294
+ 007a2258 bytes dadb1294
- 007a2140 ["INT_ADD", "register:40f0:8", ["const:7a2140:8", "const:4:8"]]
- 007a2140 ["CALL", null, ["callee:007a23e0:8"]]
+ 007a2280 ["INT_ADD", "register:40f0:8", ["const:7a2280:8", "const:4:8"]]
+ 007a2280 ["CALL", null, ["callee:007a23e0:8"]]
- 007a2140 bytes 58000094
+ 007a2280 bytes 58000094
- 007a21ec ["INT_ADD", "register:40f0:8", ["const:7a21ec:8", "const:4:8"]]
- 007a21ec ["CALL", null, ["callee:00c591e0:8"]]
+ 007a232c ["INT_ADD", "register:40f0:8", ["const:7a232c:8", "const:4:8"]]
+ 007a232c ["CALL", null, ["callee:00c591e0:8"]]
- 007a21ec bytes 59db1294
+ 007a232c bytes addb1294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-223be8bfe9e0eb5feb19d2b515a40de4"></a>

### [`007a22a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a22a0.md) → [`007a23e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a23e0.md) FUN_007a23e0

採用 · 移動量 `+0x140` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`007a0468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0468.md) [`007a13d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a13d4.md) [`007a2078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a2078.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005a47b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47b8.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`007a05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md) [`007a1514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md) [`007a21b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a2300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a22a0.md#insn-007a2300) · [`007a2344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a22a0.md#insn-007a2344) · [`007a235c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a22a0.md#insn-007a235c)
- 新版 [`007a2440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a23e0.md#insn-007a2440) · [`007a2484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a23e0.md#insn-007a2484) · [`007a249c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a23e0.md#insn-007a249c)

~~~diff
- 007a2300 ["INT_ADD", "register:40f0:8", ["const:7a2300:8", "const:4:8"]]
- 007a2300 ["CALL", null, ["callee:0043be90:8"]]
+ 007a2440 ["INT_ADD", "register:40f0:8", ["const:7a2440:8", "const:4:8"]]
+ 007a2440 ["CALL", null, ["callee:0043be90:8"]]
- 007a2300 bytes e066f297
+ 007a2440 bytes 9466f297
- 007a2344 ["INT_ADD", "register:40f0:8", ["const:7a2344:8", "const:4:8"]]
- 007a2344 ["CALL", null, ["callee:00c591c0:8"]]
+ 007a2484 ["INT_ADD", "register:40f0:8", ["const:7a2484:8", "const:4:8"]]
+ 007a2484 ["CALL", null, ["callee:00c591c0:8"]]
- 007a2344 bytes fbda1294
+ 007a2484 bytes 4fdb1294
- 007a235c ["INT_ADD", "register:40f0:8", ["const:7a235c:8", "const:4:8"]]
- 007a235c ["CALL", null, ["callee:00c59330:8"]]
+ 007a249c ["INT_ADD", "register:40f0:8", ["const:7a249c:8", "const:4:8"]]
+ 007a249c ["CALL", null, ["callee:00c59330:8"]]
- 007a235c bytes 51db1294
+ 007a249c bytes a5db1294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fa4ccc8a12635238e45ce93b88f0e97"></a>

### [`007a23bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a23bc.md) → [`007a24fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a24fc.md) FUN_007a24fc

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007a23f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a23bc.md#insn-007a23f8) · [`007a2408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a2/007a23bc.md#insn-007a2408)
- 新版 [`007a2538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a24fc.md#insn-007a2538) · [`007a2548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a24fc.md#insn-007a2548)

~~~diff
- 007a23f8 ["INT_ADD", "register:40f0:8", ["const:7a23f8:8", "const:4:8"]]
- 007a23f8 ["CALL", null, ["callee:00c591e0:8"]]
+ 007a2538 ["INT_ADD", "register:40f0:8", ["const:7a2538:8", "const:4:8"]]
+ 007a2538 ["CALL", null, ["callee:00c591e0:8"]]
- 007a23f8 bytes d6da1294
+ 007a2538 bytes 2adb1294
- 007a2408 ["INT_ADD", "register:40f0:8", ["const:7a2408:8", "const:4:8"]]
- 007a2408 ["CALL", null, ["callee:00c591e0:8"]]
+ 007a2548 ["INT_ADD", "register:40f0:8", ["const:7a2548:8", "const:4:8"]]
+ 007a2548 ["CALL", null, ["callee:00c591e0:8"]]
- 007a2408 bytes d2da1294
+ 007a2548 bytes 26db1294
~~~


<a id="compare-89d35c482230a54cb423cbc2b8c81d0e"></a>

### [`007aabac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007aa/007aabac.md) → [`007aacec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aacec.md) FUN_007aacec

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007ac08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ac/007ac08c.md) · 呼出先 3件 [`00aa44c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aa4/00aa44c4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`007ac1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac1cc.md) · 呼出先 3件 [`00aa4748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4748.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007aabd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007aa/007aabac.md#insn-007aabd8) · [`007aabe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007aa/007aabac.md#insn-007aabe8) · [`007aac38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007aa/007aabac.md#insn-007aac38)
- 新版 [`007aad18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aacec.md#insn-007aad18) · [`007aad28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aacec.md#insn-007aad28) · [`007aad78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aacec.md#insn-007aad78)

~~~diff
- 007aabd8 ["INT_ADD", "register:40f0:8", ["const:7aabd8:8", "const:4:8"]]
- 007aabd8 ["CALL", null, ["callee:00aa4748:8"]]
+ 007aad18 ["INT_ADD", "register:40f0:8", ["const:7aad18:8", "const:4:8"]]
+ 007aad18 ["CALL", null, ["callee:00aa4748:8"]]
- 007aabd8 bytes 3be60b94
+ 007aad18 bytes 8ce60b94
- 007aabe8 ["INT_ADD", "register:40f0:8", ["const:7aabe8:8", "const:4:8"]]
- 007aabe8 ["CALL", null, ["callee:00c591e0:8"]]
+ 007aad28 ["INT_ADD", "register:40f0:8", ["const:7aad28:8", "const:4:8"]]
+ 007aad28 ["CALL", null, ["callee:00c591e0:8"]]
- 007aabe8 bytes dab81294
+ 007aad28 bytes 2eb91294
- 007aac38 ["INT_ADD", "register:40f0:8", ["const:7aac38:8", "const:4:8"]]
- 007aac38 ["CALL", null, ["callee:00c59210:8"]]
+ 007aad78 ["INT_ADD", "register:40f0:8", ["const:7aad78:8", "const:4:8"]]
+ 007aad78 ["CALL", null, ["callee:00c59210:8"]]
- 007aac38 bytes d2b81294
+ 007aad78 bytes 26b91294
~~~


<a id="compare-54e3060b49db6ad930643f8543a30f21"></a>

### [`007ab7b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ab/007ab7b0.md) → [`007ab8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab8f0.md) FUN_007ab8f0

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`00849578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849578.md) [`00852508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/00852508.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`008496d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008496d0.md) [`00852660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852660.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007ab7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ab/007ab7b0.md#insn-007ab7d4) · [`007ab7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ab/007ab7b0.md#insn-007ab7f0) · [`007ab800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ab/007ab7b0.md#insn-007ab800)
- 新版 [`007ab914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab8f0.md#insn-007ab914) · [`007ab930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab8f0.md#insn-007ab930) · [`007ab940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab8f0.md#insn-007ab940)

~~~diff
- 007ab7d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 007ab7d4 ["INT_ADD", "register:40f0:8", ["const:7ab7d4:8", "const:4:8"]]
- 007ab7d4 ["CALLIND", null, ["register:0:8"]]
+ 007ab914 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007ab914 ["INT_ADD", "register:40f0:8", ["const:7ab914:8", "const:4:8"]]
+ 007ab914 ["CALLIND", null, ["register:0:8"]]
- 007ab7d4 bytes 00013fd6
+ 007ab914 bytes 00013fd6
- 007ab7f0 ["INT_ADD", "register:40f0:8", ["const:7ab7f0:8", "const:4:8"]]
- 007ab7f0 ["CALL", null, ["callee:00c591e0:8"]]
+ 007ab930 ["INT_ADD", "register:40f0:8", ["const:7ab930:8", "const:4:8"]]
+ 007ab930 ["CALL", null, ["callee:00c591e0:8"]]
- 007ab7f0 bytes d8b51294
+ 007ab930 bytes 2cb61294
- 007ab800 ["INT_ADD", "register:40f0:8", ["const:7ab800:8", "const:4:8"]]
- 007ab800 ["CALL", null, ["callee:00c591e0:8"]]
+ 007ab940 ["INT_ADD", "register:40f0:8", ["const:7ab940:8", "const:4:8"]]
+ 007ab940 ["CALL", null, ["callee:00c591e0:8"]]
- 007ab800 bytes d4b51294
+ 007ab940 bytes 28b61294
~~~


<a id="compare-f5d3e9c9f6fc4697786f601c08bcea78"></a>

### [`007af758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007af758.md) → [`007af898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af898.md) FUN_007af898

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007ade00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ad/007ade00.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007adf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007adf40.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007af778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007af758.md#insn-007af778)
- 新版 [`007af8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af898.md#insn-007af8b8)

~~~diff
- 007af778 ["INT_ADD", "register:40f0:8", ["const:7af778:8", "const:4:8"]]
- 007af778 ["CALL", null, ["callee:00c591e0:8"]]
+ 007af8b8 ["INT_ADD", "register:40f0:8", ["const:7af8b8:8", "const:4:8"]]
+ 007af8b8 ["CALL", null, ["callee:00c591e0:8"]]
- 007af778 bytes f6a51294
+ 007af8b8 bytes 4aa61294
~~~


<a id="compare-30c40c8fe38e3790b3c3e2787ad3b11a"></a>

### [`007afb68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007afb68.md) → [`007afca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afca8.md) FUN_007afca8

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007ae8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ae/007ae8c0.md) [`007afb68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007afb68.md) · 呼出先 2件 [`007afb68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007afb68.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`007aea00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007aea00.md) [`007afca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afca8.md) · 呼出先 2件 [`007afca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afca8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007afb88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007afb68.md#insn-007afb88) · [`007afb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007afb68.md#insn-007afb94)
- 新版 [`007afcc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afca8.md#insn-007afcc8) · [`007afcd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afca8.md#insn-007afcd4)

~~~diff
- 007afb88 ["INT_ADD", "register:40f0:8", ["const:7afb88:8", "const:4:8"]]
- 007afb88 ["CALL", null, ["local:b0:8"]]
+ 007afcc8 ["INT_ADD", "register:40f0:8", ["const:7afcc8:8", "const:4:8"]]
+ 007afcc8 ["CALL", null, ["local:b0:8"]]
- 007afb88 bytes f8ffff97
+ 007afcc8 bytes f8ffff97
- 007afb94 ["INT_ADD", "register:40f0:8", ["const:7afb94:8", "const:4:8"]]
- 007afb94 ["CALL", null, ["local:b0:8"]]
+ 007afcd4 ["INT_ADD", "register:40f0:8", ["const:7afcd4:8", "const:4:8"]]
+ 007afcd4 ["CALL", null, ["local:b0:8"]]
- 007afb94 bytes f5ffff97
+ 007afcd4 bytes f5ffff97
~~~


<a id="compare-d3dc7ec547ba7b51193b2fb800e4f4b0"></a>

### [`007afef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007afef8.md) → [`007b0038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0038.md) FUN_007b0038

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007abbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ab/007abbbc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007abcfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007abcfc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007aff34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007afef8.md#insn-007aff34)
- 新版 [`007b0074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0038.md#insn-007b0074)

~~~diff
- 007aff34 ["COPY", "register:0:8", ["register:4040:8"]]
- 007aff34 ["INT_ADD", "register:40f0:8", ["const:7aff34:8", "const:4:8"]]
- 007aff34 ["CALLIND", null, ["register:0:8"]]
+ 007b0074 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007b0074 ["INT_ADD", "register:40f0:8", ["const:7b0074:8", "const:4:8"]]
+ 007b0074 ["CALLIND", null, ["register:0:8"]]
- 007aff34 bytes 00013fd6
+ 007b0074 bytes 00013fd6
~~~


<a id="compare-e3d9ccd273abed790ce49b2ea652768b"></a>

### [`007aff48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007aff48.md) → [`007b0088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0088.md) FUN_007b0088

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007aff80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007aff48.md#insn-007aff80) · [`007affa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007aff48.md#insn-007affa0) · [`007affb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007aff48.md#insn-007affb0)
- 新版 [`007b00c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0088.md#insn-007b00c0) · [`007b00e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0088.md#insn-007b00e0) · [`007b00f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0088.md#insn-007b00f0)

~~~diff
- 007aff80 ["INT_ADD", "register:40f0:8", ["const:7aff80:8", "const:4:8"]]
- 007aff80 ["CALL", null, ["callee:00c54ff0:8"]]
+ 007b00c0 ["INT_ADD", "register:40f0:8", ["const:7b00c0:8", "const:4:8"]]
+ 007b00c0 ["CALL", null, ["callee:00c54ff0:8"]]
- 007aff80 bytes 78931294
+ 007b00c0 bytes cc931294
- 007affa0 ["COPY", "register:0:8", ["register:4040:8"]]
- 007affa0 ["INT_ADD", "register:40f0:8", ["const:7affa0:8", "const:4:8"]]
- 007affa0 ["CALLIND", null, ["register:0:8"]]
+ 007b00e0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007b00e0 ["INT_ADD", "register:40f0:8", ["const:7b00e0:8", "const:4:8"]]
+ 007b00e0 ["CALLIND", null, ["register:0:8"]]
- 007affa0 bytes 00013fd6
+ 007b00e0 bytes 00013fd6
- 007affb0 ["INT_ADD", "register:40f0:8", ["const:7affb0:8", "const:4:8"]]
- 007affb0 ["CALL", null, ["callee:00c55020:8"]]
+ 007b00f0 ["INT_ADD", "register:40f0:8", ["const:7b00f0:8", "const:4:8"]]
+ 007b00f0 ["CALL", null, ["callee:00c55020:8"]]
- 007affb0 bytes 78931294
+ 007b00f0 bytes cc931294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20e2dba1cc170d7f436caf7897848cca"></a>

### [`007b0058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b0058.md) → [`007b0198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0198.md) FUN_007b0198

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b0074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b0058.md#insn-007b0074) · [`007b0094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b0058.md#insn-007b0094)
- 新版 [`007b01b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0198.md#insn-007b01b4) · [`007b01d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0198.md#insn-007b01d4)

~~~diff
- 007b0074 ["INT_ADD", "register:40f0:8", ["const:7b0074:8", "const:4:8"]]
- 007b0074 ["CALL", null, ["callee:00c55020:8"]]
+ 007b01b4 ["INT_ADD", "register:40f0:8", ["const:7b01b4:8", "const:4:8"]]
+ 007b01b4 ["CALL", null, ["callee:00c55020:8"]]
- 007b0074 bytes 47931294
+ 007b01b4 bytes 9b931294
- 007b0094 ["COPY", "register:0:8", ["register:4040:8"]]
- 007b0094 ["INT_ADD", "register:40f0:8", ["const:7b0094:8", "const:4:8"]]
- 007b0094 ["CALLIND", null, ["register:0:8"]]
+ 007b01d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007b01d4 ["INT_ADD", "register:40f0:8", ["const:7b01d4:8", "const:4:8"]]
+ 007b01d4 ["CALLIND", null, ["register:0:8"]]
- 007b0094 bytes 00013fd6
+ 007b01d4 bytes 00013fd6
~~~


<a id="compare-777c4fbe3f3eb17587a023537f2cd3fa"></a>

### [`007b027c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b027c.md) → [`007b03bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b03bc.md) FUN_007b03bc

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007abbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ab/007abbbc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007abcfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007abcfc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b02b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b027c.md#insn-007b02b8)
- 新版 [`007b03f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b03bc.md#insn-007b03f8)

~~~diff
- 007b02b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 007b02b8 ["INT_ADD", "register:40f0:8", ["const:7b02b8:8", "const:4:8"]]
- 007b02b8 ["CALLIND", null, ["register:0:8"]]
+ 007b03f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007b03f8 ["INT_ADD", "register:40f0:8", ["const:7b03f8:8", "const:4:8"]]
+ 007b03f8 ["CALLIND", null, ["register:0:8"]]
- 007b02b8 bytes 00013fd6
+ 007b03f8 bytes 00013fd6
~~~


<a id="compare-a927f1d8a40df6b38b84dc8de7fde705"></a>

### [`007b02cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b02cc.md) → [`007b040c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b040c.md) FUN_007b040c

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b02e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b02cc.md#insn-007b02e8)
- 新版 [`007b0428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b040c.md#insn-007b0428)

~~~diff
- 007b02e8 ["INT_ADD", "register:40f0:8", ["const:7b02e8:8", "const:4:8"]]
- 007b02e8 ["CALL", null, ["callee:0045a0e4:8"]]
+ 007b0428 ["INT_ADD", "register:40f0:8", ["const:7b0428:8", "const:4:8"]]
+ 007b0428 ["CALL", null, ["callee:0045a0e4:8"]]
- 007b02e8 bytes 7ba7f297
+ 007b0428 bytes 2fa7f297
~~~


<a id="compare-d63f850e4bb33ec9eb4e66ba0ff89170"></a>

### [`007b06b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b06b0.md) → [`007b07f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b07f0.md) FUN_007b07f0

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b06cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b06b0.md#insn-007b06cc)
- 新版 [`007b080c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b07f0.md#insn-007b080c)

~~~diff
- 007b06cc ["INT_ADD", "register:40f0:8", ["const:7b06cc:8", "const:4:8"]]
- 007b06cc ["CALL", null, ["callee:0045a0e4:8"]]
+ 007b080c ["INT_ADD", "register:40f0:8", ["const:7b080c:8", "const:4:8"]]
+ 007b080c ["CALL", null, ["callee:0045a0e4:8"]]
- 007b06cc bytes 82a6f297
+ 007b080c bytes 36a6f297
~~~


<a id="compare-ee069952175ad8cfa100b164b330cfac"></a>

### [`007b0d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b0d54.md) → [`007b0e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0e94.md) FUN_007b0e94

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b0d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b0d54.md#insn-007b0d70)
- 新版 [`007b0eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b0/007b0e94.md#insn-007b0eb0)

~~~diff
- 007b0d70 ["INT_ADD", "register:40f0:8", ["const:7b0d70:8", "const:4:8"]]
- 007b0d70 ["CALL", null, ["callee:0045a0e4:8"]]
+ 007b0eb0 ["INT_ADD", "register:40f0:8", ["const:7b0eb0:8", "const:4:8"]]
+ 007b0eb0 ["CALL", null, ["callee:0045a0e4:8"]]
- 007b0d70 bytes d9a4f297
+ 007b0eb0 bytes 8da4f297
~~~


<a id="compare-f5869e8f4e8cf3d23e69fa807485e72f"></a>

### [`007b0f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b0f70.md) → [`007b10b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b10b0.md) FUN_007b10b0

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007ae39c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ae/007ae39c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007ae4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007ae4dc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007b0fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b0/007b0f70.md#insn-007b0fac)
- 新版 [`007b10ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b10b0.md#insn-007b10ec)

~~~diff
- 007b0fac ["COPY", "register:0:8", ["register:4040:8"]]
- 007b0fac ["INT_ADD", "register:40f0:8", ["const:7b0fac:8", "const:4:8"]]
- 007b0fac ["CALLIND", null, ["register:0:8"]]
+ 007b10ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 007b10ec ["INT_ADD", "register:40f0:8", ["const:7b10ec:8", "const:4:8"]]
+ 007b10ec ["CALLIND", null, ["register:0:8"]]
- 007b0fac bytes 00013fd6
+ 007b10ec bytes 00013fd6
~~~


<a id="compare-398a5aea8f2aab861ee74cc078f212c0"></a>

### [`007bc9c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007bc/007bc9c8.md) → [`007bcb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcb08.md) FUN_007bcb08

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`007bea00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007bea00.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007bca30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007bc/007bc9c8.md#insn-007bca30) · [`007bca88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007bc/007bc9c8.md#insn-007bca88)
- 新版 [`007bcb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcb08.md#insn-007bcb70) · [`007bcbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcb08.md#insn-007bcbc8)

~~~diff
- 007bca30 ["INT_ADD", "register:40f0:8", ["const:7bca30:8", "const:4:8"]]
- 007bca30 ["CALL", null, ["callee:00c591c0:8"]]
+ 007bcb70 ["INT_ADD", "register:40f0:8", ["const:7bcb70:8", "const:4:8"]]
+ 007bcb70 ["CALL", null, ["callee:00c591c0:8"]]
- 007bca30 bytes 40711294
+ 007bcb70 bytes 94711294
- 007bca88 ["INT_ADD", "register:40f0:8", ["const:7bca88:8", "const:4:8"]]
- 007bca88 ["CALL", null, ["callee:0043bf14:8"]]
+ 007bcbc8 ["INT_ADD", "register:40f0:8", ["const:7bcbc8:8", "const:4:8"]]
+ 007bcbc8 ["CALL", null, ["callee:0043bf14:8"]]
- 007bca88 bytes 1ffdf197
+ 007bcbc8 bytes d3fcf197
~~~


<a id="compare-7953a4ca0241e2b780d4a994a1280a92"></a>

### [`007bcab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007bc/007bcab0.md) → [`007bcbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcbf0.md) FUN_007bcbf0

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007b19d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007b1/007b19d4.md) [`00a53e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a53/00a53e94.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`007f1c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f1/007f1c54.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`007b1b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1b14.md) [`00a54118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a54/00a54118.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`007f1d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f1d94.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007bcb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007bc/007bcab0.md#insn-007bcb10) · [`007bcb20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007bc/007bcab0.md#insn-007bcb20) · [`007bcb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007bc/007bcab0.md#insn-007bcb54)
- 新版 [`007bcc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcbf0.md#insn-007bcc50) · [`007bcc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcbf0.md#insn-007bcc60) · [`007bcc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcbf0.md#insn-007bcc94)

~~~diff
- 007bcb10 ["INT_ADD", "register:40f0:8", ["const:7bcb10:8", "const:4:8"]]
- 007bcb10 ["CALL", null, ["callee:0043be90:8"]]
+ 007bcc50 ["INT_ADD", "register:40f0:8", ["const:7bcc50:8", "const:4:8"]]
+ 007bcc50 ["CALL", null, ["callee:0043be90:8"]]
- 007bcb10 bytes dcfcf197
+ 007bcc50 bytes 90fcf197
- 007bcb20 ["INT_ADD", "register:40f0:8", ["const:7bcb20:8", "const:4:8"]]
- 007bcb20 ["CALL", null, ["callee:0043be90:8"]]
+ 007bcc60 ["INT_ADD", "register:40f0:8", ["const:7bcc60:8", "const:4:8"]]
+ 007bcc60 ["CALL", null, ["callee:0043be90:8"]]
- 007bcb20 bytes d8fcf197
+ 007bcc60 bytes 8cfcf197
- 007bcb54 ["INT_ADD", "register:40f0:8", ["const:7bcb54:8", "const:4:8"]]
- 007bcb54 ["CALL", null, ["callee:007f1d94:8"]]
+ 007bcc94 ["INT_ADD", "register:40f0:8", ["const:7bcc94:8", "const:4:8"]]
+ 007bcc94 ["CALL", null, ["callee:007f1d94:8"]]
- 007bcb54 bytes 40d40094
+ 007bcc94 bytes 40d40094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-286fe288e60a296287eb1755d97b60f3"></a>

### [`007be694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be694.md) → [`007be7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be7d4.md) FUN_007be7d4

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007be6fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be694.md#insn-007be6fc) · [`007be734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be694.md#insn-007be734)
- 新版 [`007be83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be7d4.md#insn-007be83c) · [`007be874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be7d4.md#insn-007be874)

~~~diff
- 007be6fc ["INT_ADD", "register:40f0:8", ["const:7be6fc:8", "const:4:8"]]
- 007be6fc ["CALL", null, ["callee:00c591c0:8"]]
+ 007be83c ["INT_ADD", "register:40f0:8", ["const:7be83c:8", "const:4:8"]]
+ 007be83c ["CALL", null, ["callee:00c591c0:8"]]
- 007be6fc bytes 0d6a1294
+ 007be83c bytes 616a1294
- 007be734 ["INT_ADD", "register:40f0:8", ["const:7be734:8", "const:4:8"]]
- 007be734 ["CALL", null, ["callee:0043bf14:8"]]
+ 007be874 ["INT_ADD", "register:40f0:8", ["const:7be874:8", "const:4:8"]]
+ 007be874 ["CALL", null, ["callee:0043bf14:8"]]
- 007be734 bytes f4f5f197
+ 007be874 bytes a8f5f197
~~~


<a id="compare-21ae78c9b7d35036ab2c733b026f8a3f"></a>

### [`007be75c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be75c.md) → [`007be89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be89c.md) FUN_007be89c

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046ec04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046ec04.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ec14.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007be790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be75c.md#insn-007be790)
- 新版 [`007be8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be89c.md#insn-007be8d0)

~~~diff
- 007be790 ["INT_ADD", "register:40f0:8", ["const:7be790:8", "const:4:8"]]
- 007be790 ["CALL", null, ["callee:0046ec14:8"]]
+ 007be8d0 ["INT_ADD", "register:40f0:8", ["const:7be8d0:8", "const:4:8"]]
+ 007be8d0 ["CALL", null, ["callee:0046ec14:8"]]
- 007be790 bytes 1dc1f297
+ 007be8d0 bytes d1c0f297
~~~


<a id="compare-409a731a46c7a5366f063ae90cca99ff"></a>

### [`007be7c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be7c4.md) → [`007be904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be904.md) FUN_007be904

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007be7fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be7c4.md#insn-007be7fc) · [`007be810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be7c4.md#insn-007be810) · [`007be818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be7c4.md#insn-007be818)
- 新版 [`007be93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be904.md#insn-007be93c) · [`007be950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be904.md#insn-007be950) · [`007be958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be904.md#insn-007be958)

~~~diff
- 007be7fc ["INT_ADD", "register:40f0:8", ["const:7be7fc:8", "const:4:8"]]
- 007be7fc ["CALL", null, ["callee:00c55020:8"]]
+ 007be93c ["INT_ADD", "register:40f0:8", ["const:7be93c:8", "const:4:8"]]
+ 007be93c ["CALL", null, ["callee:00c55020:8"]]
- 007be7fc bytes 65591294
+ 007be93c bytes b9591294
- 007be810 ["COPY", "register:0:8", ["register:4040:8"]]
- 007be810 ["INT_ADD", "register:40f0:8", ["const:7be810:8", "const:4:8"]]
- 007be810 ["CALLIND", null, ["register:0:8"]]
+ 007be950 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007be950 ["INT_ADD", "register:40f0:8", ["const:7be950:8", "const:4:8"]]
+ 007be950 ["CALLIND", null, ["register:0:8"]]
- 007be810 bytes 00013fd6
+ 007be950 bytes 00013fd6
- 007be818 ["INT_ADD", "register:40f0:8", ["const:7be818:8", "const:4:8"]]
- 007be818 ["CALL", null, ["callee:00c591b0:8"]]
+ 007be958 ["INT_ADD", "register:40f0:8", ["const:7be958:8", "const:4:8"]]
+ 007be958 ["CALL", null, ["callee:00c591b0:8"]]
- 007be818 bytes c2691294
+ 007be958 bytes 166a1294
~~~


<a id="compare-f4542f8625687fa98f5413b344482270"></a>

### [`007be830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be830.md) → [`007be970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be970.md) FUN_007be970

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007be868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be830.md#insn-007be868) · [`007be87c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be830.md#insn-007be87c) · [`007be884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be830.md#insn-007be884)
- 新版 [`007be9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be970.md#insn-007be9a8) · [`007be9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be970.md#insn-007be9bc) · [`007be9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be970.md#insn-007be9c4)

~~~diff
- 007be868 ["INT_ADD", "register:40f0:8", ["const:7be868:8", "const:4:8"]]
- 007be868 ["CALL", null, ["callee:00c55020:8"]]
+ 007be9a8 ["INT_ADD", "register:40f0:8", ["const:7be9a8:8", "const:4:8"]]
+ 007be9a8 ["CALL", null, ["callee:00c55020:8"]]
- 007be868 bytes 4a591294
+ 007be9a8 bytes 9e591294
- 007be87c ["COPY", "register:0:8", ["register:4040:8"]]
- 007be87c ["INT_ADD", "register:40f0:8", ["const:7be87c:8", "const:4:8"]]
- 007be87c ["CALLIND", null, ["register:0:8"]]
+ 007be9bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 007be9bc ["INT_ADD", "register:40f0:8", ["const:7be9bc:8", "const:4:8"]]
+ 007be9bc ["CALLIND", null, ["register:0:8"]]
- 007be87c bytes 00013fd6
+ 007be9bc bytes 00013fd6
- 007be884 ["INT_ADD", "register:40f0:8", ["const:7be884:8", "const:4:8"]]
- 007be884 ["CALL", null, ["callee:00c591b0:8"]]
+ 007be9c4 ["INT_ADD", "register:40f0:8", ["const:7be9c4:8", "const:4:8"]]
+ 007be9c4 ["CALL", null, ["callee:00c591b0:8"]]
- 007be884 bytes a7691294
+ 007be9c4 bytes fb691294
~~~


<a id="compare-d609a0a4fbfa5cbd567065628f5307e7"></a>

### [`007be89c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be89c.md) → [`007be9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be9dc.md) FUN_007be9dc

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007be8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be89c.md#insn-007be8b8) · [`007be8d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be89c.md#insn-007be8d8)
- 新版 [`007be9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be9dc.md#insn-007be9f8) · [`007bea18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007be9dc.md#insn-007bea18)

~~~diff
- 007be8b8 ["INT_ADD", "register:40f0:8", ["const:7be8b8:8", "const:4:8"]]
- 007be8b8 ["CALL", null, ["callee:00c55020:8"]]
+ 007be9f8 ["INT_ADD", "register:40f0:8", ["const:7be9f8:8", "const:4:8"]]
+ 007be9f8 ["CALL", null, ["callee:00c55020:8"]]
- 007be8b8 bytes 36591294
+ 007be9f8 bytes 8a591294
- 007be8d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 007be8d8 ["INT_ADD", "register:40f0:8", ["const:7be8d8:8", "const:4:8"]]
- 007be8d8 ["CALLIND", null, ["register:0:8"]]
+ 007bea18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007bea18 ["INT_ADD", "register:40f0:8", ["const:7bea18:8", "const:4:8"]]
+ 007bea18 ["CALLIND", null, ["register:0:8"]]
- 007be8d8 bytes 00013fd6
+ 007bea18 bytes 00013fd6
~~~


<a id="compare-7f91517e9e43d5ae7c8a2d24e731d0eb"></a>

### [`007be8ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be8ec.md) → [`007bea2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007bea2c.md) FUN_007bea2c

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007be954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be8ec.md#insn-007be954) · [`007be9d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007be8ec.md#insn-007be9d8)
- 新版 [`007bea94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007bea2c.md#insn-007bea94) · [`007beb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007bea2c.md#insn-007beb18)

~~~diff
- 007be954 ["INT_ADD", "register:40f0:8", ["const:7be954:8", "const:4:8"]]
- 007be954 ["CALL", null, ["callee:00c591c0:8"]]
+ 007bea94 ["INT_ADD", "register:40f0:8", ["const:7bea94:8", "const:4:8"]]
+ 007bea94 ["CALL", null, ["callee:00c591c0:8"]]
- 007be954 bytes 77691294
+ 007bea94 bytes cb691294
- 007be9d8 ["INT_ADD", "register:40f0:8", ["const:7be9d8:8", "const:4:8"]]
- 007be9d8 ["CALL", null, ["callee:0043bf14:8"]]
+ 007beb18 ["INT_ADD", "register:40f0:8", ["const:7beb18:8", "const:4:8"]]
+ 007beb18 ["CALL", null, ["callee:0043bf14:8"]]
- 007be9d8 bytes 4bf5f197
+ 007beb18 bytes fff4f197
~~~


<a id="compare-d1e5a5f8e61aca71a75e66959e69e6a7"></a>

### [`007c8e24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007c8/007c8e24.md) → [`007c8f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c8/007c8f64.md) FUN_007c8f64

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 1件 [`007bea00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007bea00.md) · 呼出先 5件 [`007f2e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f2/007f2e74.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) · 呼出先 5件 [`007f2fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f2/007f2fb4.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 call_argument_candidate, constant, local_def_use, operands_and_dependencies, store_value

命令の説明率　旧版 97.06% / 新版 97.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 3件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "007c8f98",
      "incomplete_value": true,
      "site": "007c8fa8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "live",
            "register:40a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007c8e68",
      "value": [
        "live",
        "register:40b0:8"
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "007c8e50",
      "incomplete_value": true,
      "site": "007c8e54",
      "value": [
        "live",
        "register:40a8:8"
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "007c8f9c",
      "incomplete_value": true,
      "site": "007c8fac",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`007c8e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007c8/007c8e24.md#insn-007c8e54) · [`007c8e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007c8/007c8e24.md#insn-007c8e6c) · [`007c8e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007c8/007c8e24.md#insn-007c8e88)
- 新版 [`007c8f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c8/007c8f64.md#insn-007c8f94) · [`007c8fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c8/007c8f64.md#insn-007c8fac) · [`007c8fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c8/007c8f64.md#insn-007c8fc8)

~~~diff
- 007c8e54 ["INT_ADD", "register:40f0:8", ["const:7c8e54:8", "const:4:8"]]
- 007c8e54 ["CALL", null, ["callee:00c591c0:8"]]
+ 007c8f94 ["INT_ADD", "register:40f0:8", ["const:7c8f94:8", "const:4:8"]]
+ 007c8f94 ["CALL", null, ["callee:00c591c0:8"]]
- 007c8e54 bytes 37401294
+ 007c8f94 bytes 8b401294
- 007c8e6c ["INT_ADD", "register:40f0:8", ["const:7c8e6c:8", "const:4:8"]]
- 007c8e6c ["CALL", null, ["callee:00c59330:8"]]
+ 007c8fac ["INT_ADD", "register:40f0:8", ["const:7c8fac:8", "const:4:8"]]
+ 007c8fac ["CALL", null, ["callee:00c59330:8"]]
- 007c8e6c bytes 8d401294
+ 007c8fac bytes e1401294
- 007c8e88 ["INT_ADD", "register:40f0:8", ["const:7c8e88:8", "const:4:8"]]
- 007c8e88 ["CALL", null, ["callee:007f2fb4:8"]]
+ 007c8fc8 ["INT_ADD", "register:40f0:8", ["const:7c8fc8:8", "const:4:8"]]
+ 007c8fc8 ["CALL", null, ["callee:007f2fb4:8"]]
- 007c8e88 bytes fba70094
+ 007c8fc8 bytes fba70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb73b5b3eeea3722bd76851314d77421"></a>

### [`007cc544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cc/007cc544.md) → [`007cc684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cc/007cc684.md) FUN_007cc684

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007cc564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cc/007cc544.md#insn-007cc564) · [`007cc574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cc/007cc544.md#insn-007cc574)
- 新版 [`007cc6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cc/007cc684.md#insn-007cc6a4) · [`007cc6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cc/007cc684.md#insn-007cc6b4)

~~~diff
- 007cc564 ["COPY", "register:0:8", ["register:4040:8"]]
- 007cc564 ["INT_ADD", "register:40f0:8", ["const:7cc564:8", "const:4:8"]]
- 007cc564 ["CALLIND", null, ["register:0:8"]]
+ 007cc6a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007cc6a4 ["INT_ADD", "register:40f0:8", ["const:7cc6a4:8", "const:4:8"]]
+ 007cc6a4 ["CALLIND", null, ["register:0:8"]]
- 007cc564 bytes 00013fd6
+ 007cc6a4 bytes 00013fd6
- 007cc574 ["INT_ADD", "register:40f0:8", ["const:7cc574:8", "const:4:8"]]
- 007cc574 ["CALL", null, ["callee:00c591e0:8"]]
+ 007cc6b4 ["INT_ADD", "register:40f0:8", ["const:7cc6b4:8", "const:4:8"]]
+ 007cc6b4 ["CALL", null, ["callee:00c591e0:8"]]
- 007cc574 bytes 77321294
+ 007cc6b4 bytes cb321294
~~~


<a id="compare-a07951184971f248d1c5e6f028cd3635"></a>

### [`007ddef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007dd/007ddef4.md) → [`007de034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de034.md) FUN_007de034

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007ddf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007dd/007ddef4.md#insn-007ddf10) · [`007ddf30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007dd/007ddef4.md#insn-007ddf30)
- 新版 [`007de050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de034.md#insn-007de050) · [`007de070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de034.md#insn-007de070)

~~~diff
- 007ddf10 ["INT_ADD", "register:40f0:8", ["const:7ddf10:8", "const:4:8"]]
- 007ddf10 ["CALL", null, ["callee:00c55020:8"]]
+ 007de050 ["INT_ADD", "register:40f0:8", ["const:7de050:8", "const:4:8"]]
+ 007de050 ["CALL", null, ["callee:00c55020:8"]]
- 007ddf10 bytes a0db1194
+ 007de050 bytes f4db1194
- 007ddf30 ["COPY", "register:0:8", ["register:4040:8"]]
- 007ddf30 ["INT_ADD", "register:40f0:8", ["const:7ddf30:8", "const:4:8"]]
- 007ddf30 ["CALLIND", null, ["register:0:8"]]
+ 007de070 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007de070 ["INT_ADD", "register:40f0:8", ["const:7de070:8", "const:4:8"]]
+ 007de070 ["CALLIND", null, ["register:0:8"]]
- 007ddf30 bytes 00013fd6
+ 007de070 bytes 00013fd6
~~~


<a id="compare-7dd263dd942db37e8cfc7a973b770f21"></a>

### [`007ddf44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007dd/007ddf44.md) → [`007de084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de084.md) FUN_007de084

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`00915e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00915/00915e30.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`00916198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00916/00916198.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007ddf68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007dd/007ddf44.md#insn-007ddf68) · [`007ddfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007dd/007ddf44.md#insn-007ddfb0) · [`007ddfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007dd/007ddf44.md#insn-007ddfd0)
- 新版 [`007de0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de084.md#insn-007de0a8) · [`007de0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de084.md#insn-007de0f0) · [`007de110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de084.md#insn-007de110)

~~~diff
- 007ddf68 ["INT_ADD", "register:40f0:8", ["const:7ddf68:8", "const:4:8"]]
- 007ddf68 ["CALL", null, ["callee:00c59310:8"]]
+ 007de0a8 ["INT_ADD", "register:40f0:8", ["const:7de0a8:8", "const:4:8"]]
+ 007de0a8 ["CALL", null, ["callee:00c59310:8"]]
- 007ddf68 bytes 46ec1194
+ 007de0a8 bytes 9aec1194
- 007ddfb0 ["INT_ADD", "register:40f0:8", ["const:7ddfb0:8", "const:4:8"]]
- 007ddfb0 ["CALL", null, ["callee:00c591c0:8"]]
+ 007de0f0 ["INT_ADD", "register:40f0:8", ["const:7de0f0:8", "const:4:8"]]
+ 007de0f0 ["CALL", null, ["callee:00c591c0:8"]]
- 007ddfb0 bytes e0eb1194
+ 007de0f0 bytes 34ec1194
- 007ddfd0 ["INT_ADD", "register:40f0:8", ["const:7ddfd0:8", "const:4:8"]]
- 007ddfd0 ["CALL", null, ["callee:00c59270:8"]]
+ 007de110 ["INT_ADD", "register:40f0:8", ["const:7de110:8", "const:4:8"]]
+ 007de110 ["CALL", null, ["callee:00c59270:8"]]
- 007ddfd0 bytes 04ec1194
+ 007de110 bytes 58ec1194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-036e598be35cb78eff30c814739c931c"></a>

### [`007de00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de00c.md) → [`007de14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de14c.md) FUN_007de14c

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) [`00a48f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a48/00a48f48.md) · 呼出先 5件 [`005e5264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e5/005e5264.md) [`0066a7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0066a/0066a7f8.md) [`00803674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803674.md) [`00803b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803b14.md) [`00a69fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a69/00a69fac.md)
- 新版 呼出元 3件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) · 呼出先 5件 [`005e5274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e5/005e5274.md) [`0066a808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066a/0066a808.md) [`008037b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008037b4.md) [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md) [`00a6a230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a230.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007de02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de00c.md#insn-007de02c) · [`007de03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de00c.md#insn-007de03c) · [`007de050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de00c.md#insn-007de050)
- 新版 [`007de16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de14c.md#insn-007de16c) · [`007de17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de14c.md#insn-007de17c) · [`007de190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de14c.md#insn-007de190)

~~~diff
- 007de02c ["INT_ADD", "register:40f0:8", ["const:7de02c:8", "const:4:8"]]
- 007de02c ["CALL", null, ["callee:00803c54:8"]]
+ 007de16c ["INT_ADD", "register:40f0:8", ["const:7de16c:8", "const:4:8"]]
+ 007de16c ["CALL", null, ["callee:00803c54:8"]]
- 007de02c bytes ba960094
+ 007de16c bytes ba960094
- 007de03c ["INT_ADD", "register:40f0:8", ["const:7de03c:8", "const:4:8"]]
- 007de03c ["CALL", null, ["callee:0066a808:8"]]
+ 007de17c ["INT_ADD", "register:40f0:8", ["const:7de17c:8", "const:4:8"]]
+ 007de17c ["CALL", null, ["callee:0066a808:8"]]
- 007de03c bytes ef31fa97
+ 007de17c bytes a331fa97
- 007de050 ["INT_ADD", "register:40f0:8", ["const:7de050:8", "const:4:8"]]
- 007de050 ["CALL", null, ["callee:008037b4:8"]]
+ 007de190 ["INT_ADD", "register:40f0:8", ["const:7de190:8", "const:4:8"]]
+ 007de190 ["CALL", null, ["callee:008037b4:8"]]
- 007de050 bytes 89950094
+ 007de190 bytes 89950094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b892d0cf49e8070bf624a23a294f110"></a>

### [`007de0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de0b4.md) → [`007de1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de1f4.md) FUN_007de1f4

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007de0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de0b4.md#insn-007de0d8) · [`007de120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de0b4.md#insn-007de120) · [`007de140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de0b4.md#insn-007de140)
- 新版 [`007de218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de1f4.md#insn-007de218) · [`007de260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de1f4.md#insn-007de260) · [`007de280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de1f4.md#insn-007de280)

~~~diff
- 007de0d8 ["INT_ADD", "register:40f0:8", ["const:7de0d8:8", "const:4:8"]]
- 007de0d8 ["CALL", null, ["callee:00c59310:8"]]
+ 007de218 ["INT_ADD", "register:40f0:8", ["const:7de218:8", "const:4:8"]]
+ 007de218 ["CALL", null, ["callee:00c59310:8"]]
- 007de0d8 bytes eaeb1194
+ 007de218 bytes 3eec1194
- 007de120 ["INT_ADD", "register:40f0:8", ["const:7de120:8", "const:4:8"]]
- 007de120 ["CALL", null, ["callee:00c591c0:8"]]
+ 007de260 ["INT_ADD", "register:40f0:8", ["const:7de260:8", "const:4:8"]]
+ 007de260 ["CALL", null, ["callee:00c591c0:8"]]
- 007de120 bytes 84eb1194
+ 007de260 bytes d8eb1194
- 007de140 ["INT_ADD", "register:40f0:8", ["const:7de140:8", "const:4:8"]]
- 007de140 ["CALL", null, ["callee:00c59270:8"]]
+ 007de280 ["INT_ADD", "register:40f0:8", ["const:7de280:8", "const:4:8"]]
+ 007de280 ["CALL", null, ["callee:00c59270:8"]]
- 007de140 bytes a8eb1194
+ 007de280 bytes fceb1194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b58f061c60cd287089363ed5add8c35"></a>

### [`007de17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de17c.md) → [`007de2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de2bc.md) FUN_007de2bc

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007de1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de17c.md#insn-007de1a0) · [`007de1e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de17c.md#insn-007de1e8) · [`007de208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de17c.md#insn-007de208)
- 新版 [`007de2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de2bc.md#insn-007de2e0) · [`007de328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de2bc.md#insn-007de328) · [`007de348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de2bc.md#insn-007de348)

~~~diff
- 007de1a0 ["INT_ADD", "register:40f0:8", ["const:7de1a0:8", "const:4:8"]]
- 007de1a0 ["CALL", null, ["callee:00c59310:8"]]
+ 007de2e0 ["INT_ADD", "register:40f0:8", ["const:7de2e0:8", "const:4:8"]]
+ 007de2e0 ["CALL", null, ["callee:00c59310:8"]]
- 007de1a0 bytes b8eb1194
+ 007de2e0 bytes 0cec1194
- 007de1e8 ["INT_ADD", "register:40f0:8", ["const:7de1e8:8", "const:4:8"]]
- 007de1e8 ["CALL", null, ["callee:00c591c0:8"]]
+ 007de328 ["INT_ADD", "register:40f0:8", ["const:7de328:8", "const:4:8"]]
+ 007de328 ["CALL", null, ["callee:00c591c0:8"]]
- 007de1e8 bytes 52eb1194
+ 007de328 bytes a6eb1194
- 007de208 ["INT_ADD", "register:40f0:8", ["const:7de208:8", "const:4:8"]]
- 007de208 ["CALL", null, ["callee:00c59270:8"]]
+ 007de348 ["INT_ADD", "register:40f0:8", ["const:7de348:8", "const:4:8"]]
+ 007de348 ["CALL", null, ["callee:00c59270:8"]]
- 007de208 bytes 76eb1194
+ 007de348 bytes caeb1194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34f55a530684cdc78f2217e8602eea29"></a>

### [`007de244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de244.md) → [`007de384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de384.md) FUN_007de384

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007de2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de244.md#insn-007de2ac) · [`007de2f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de244.md#insn-007de2f8)
- 新版 [`007de3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de384.md#insn-007de3ec) · [`007de438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de384.md#insn-007de438)

~~~diff
- 007de2ac ["INT_ADD", "register:40f0:8", ["const:7de2ac:8", "const:4:8"]]
- 007de2ac ["CALL", null, ["callee:00c591c0:8"]]
+ 007de3ec ["INT_ADD", "register:40f0:8", ["const:7de3ec:8", "const:4:8"]]
+ 007de3ec ["CALL", null, ["callee:00c591c0:8"]]
- 007de2ac bytes 21eb1194
+ 007de3ec bytes 75eb1194
- 007de2f8 ["INT_ADD", "register:40f0:8", ["const:7de2f8:8", "const:4:8"]]
- 007de2f8 ["CALL", null, ["callee:0043bf14:8"]]
+ 007de438 ["INT_ADD", "register:40f0:8", ["const:7de438:8", "const:4:8"]]
+ 007de438 ["CALL", null, ["callee:0043bf14:8"]]
- 007de2f8 bytes 0377f197
+ 007de438 bytes b776f197
~~~


<a id="compare-ec8487fcf83492b749bdc82ae3bd8803"></a>

### [`007df4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007df/007df4e4.md) → [`007df624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007df/007df624.md) FUN_007df624

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) [`00a66e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a66/00a66e50.md) [`00ab4208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ab4/00ab4208.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 4件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) [`00a670d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a67/00a670d4.md) [`00ab448c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab4/00ab448c.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007df54c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007df/007df4e4.md#insn-007df54c) · [`007df590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007df/007df4e4.md#insn-007df590)
- 新版 [`007df68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007df/007df624.md#insn-007df68c) · [`007df6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007df/007df624.md#insn-007df6d0)

~~~diff
- 007df54c ["INT_ADD", "register:40f0:8", ["const:7df54c:8", "const:4:8"]]
- 007df54c ["CALL", null, ["callee:00c591c0:8"]]
+ 007df68c ["INT_ADD", "register:40f0:8", ["const:7df68c:8", "const:4:8"]]
+ 007df68c ["CALL", null, ["callee:00c591c0:8"]]
- 007df54c bytes 79e61194
+ 007df68c bytes cde61194
- 007df590 ["INT_ADD", "register:40f0:8", ["const:7df590:8", "const:4:8"]]
- 007df590 ["CALL", null, ["callee:0043bf14:8"]]
+ 007df6d0 ["INT_ADD", "register:40f0:8", ["const:7df6d0:8", "const:4:8"]]
+ 007df6d0 ["CALL", null, ["callee:0043bf14:8"]]
- 007df590 bytes 5d72f197
+ 007df6d0 bytes 1172f197
~~~


<a id="compare-6d7afbc222aa94fe2ddb4eaaf85e591d"></a>

### [`007df81c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007df/007df81c.md) → [`007df95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007df/007df95c.md) FUN_007df95c

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 2件 [`00904f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00904/00904f44.md) [`009e1fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1fc0.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`009052ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009052ac.md) [`009e2328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e2328.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007df84c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007df/007df81c.md#insn-007df84c)
- 新版 [`007df98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007df/007df95c.md#insn-007df98c)

~~~diff
- 007df84c ["INT_ADD", "register:40f0:8", ["const:7df84c:8", "const:4:8"]]
- 007df84c ["CALL", null, ["callee:009052ac:8"]]
+ 007df98c ["INT_ADD", "register:40f0:8", ["const:7df98c:8", "const:4:8"]]
+ 007df98c ["CALL", null, ["callee:009052ac:8"]]
- 007df84c bytes be950494
+ 007df98c bytes 48960494
~~~


<a id="compare-3acdc5c4c6635a500d120bdd02f1b710"></a>

### [`007dffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007df/007dffe0.md) → [`007e0120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e0120.md) FUN_007e0120

採用 · 移動量 `+0x140` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`007f3928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f3/007f3928.md) · 呼出先 5件 [`00a44180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a44/00a44180.md) [`00a842c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a84/00a842c4.md) [`00a844b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a84/00a844b0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007f3a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f3/007f3a68.md) · 呼出先 5件 [`00a444e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a44/00a444e8.md) [`00a84548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a84/00a84548.md) [`00a84734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a84/00a84734.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007e0010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007df/007dffe0.md#insn-007e0010) · [`007e0024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007df/007dffe0.md#insn-007e0024) · [`007e003c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007df/007dffe0.md#insn-007e003c)
- 新版 [`007e0150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e0120.md#insn-007e0150) · [`007e0164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e0120.md#insn-007e0164) · [`007e017c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e0120.md#insn-007e017c)

~~~diff
- 007e0010 ["INT_ADD", "register:40f0:8", ["const:7e0010:8", "const:4:8"]]
- 007e0010 ["CALL", null, ["callee:00a84548:8"]]
+ 007e0150 ["INT_ADD", "register:40f0:8", ["const:7e0150:8", "const:4:8"]]
+ 007e0150 ["CALL", null, ["callee:00a84548:8"]]
- 007e0010 bytes ad900a94
+ 007e0150 bytes fe900a94
- 007e0024 ["INT_ADD", "register:40f0:8", ["const:7e0024:8", "const:4:8"]]
- 007e0024 ["CALL", null, ["callee:00a444e8:8"]]
+ 007e0164 ["INT_ADD", "register:40f0:8", ["const:7e0164:8", "const:4:8"]]
+ 007e0164 ["CALL", null, ["callee:00a444e8:8"]]
- 007e0024 bytes 57900994
+ 007e0164 bytes e1900994
- 007e003c ["INT_ADD", "register:40f0:8", ["const:7e003c:8", "const:4:8"]]
- 007e003c ["CALL", null, ["callee:00a84734:8"]]
+ 007e017c ["INT_ADD", "register:40f0:8", ["const:7e017c:8", "const:4:8"]]
+ 007e017c ["CALL", null, ["callee:00a84734:8"]]
- 007e003c bytes 1d910a94
+ 007e017c bytes 6e910a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-385602825441dfd64878a066f8e60bf4"></a>

### [`007f1c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f1/007f1c30.md) → [`007f1d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f1d70.md) FUN_007f1d70

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`007f16b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f1/007f16b0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`007f17f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f17f0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007f1c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f1/007f1c30.md#insn-007f1c40)
- 新版 [`007f1d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f1d70.md#insn-007f1d80)

~~~diff
- 007f1c40 ["INT_ADD", "register:40f0:8", ["const:7f1c40:8", "const:4:8"]]
- 007f1c40 ["CALL", null, ["callee:007f17f0:8"]]
+ 007f1d80 ["INT_ADD", "register:40f0:8", ["const:7f1d80:8", "const:4:8"]]
+ 007f1d80 ["CALL", null, ["callee:007f17f0:8"]]
- 007f1c40 bytes 9cfeff97
+ 007f1d80 bytes 9cfeff97
~~~


<a id="compare-0699c6e83c526d783e1dee0f84048b04"></a>

### [`007f1c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f1/007f1c54.md) → [`007f1d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f1d94.md) FUN_007f1d94

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007bcab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007bc/007bcab0.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`007f1d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f1/007f1d90.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`007bcbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bcbf0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`007f1ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f1ed0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007f1cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f1/007f1c54.md#insn-007f1cb4) · [`007f1cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f1/007f1c54.md#insn-007f1cc4) · [`007f1cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f1/007f1c54.md#insn-007f1cfc)
- 新版 [`007f1df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f1d94.md#insn-007f1df4) · [`007f1e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f1d94.md#insn-007f1e04) · [`007f1e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f1d94.md#insn-007f1e3c)

~~~diff
- 007f1cb4 ["INT_ADD", "register:40f0:8", ["const:7f1cb4:8", "const:4:8"]]
- 007f1cb4 ["CALL", null, ["callee:0043be90:8"]]
+ 007f1df4 ["INT_ADD", "register:40f0:8", ["const:7f1df4:8", "const:4:8"]]
+ 007f1df4 ["CALL", null, ["callee:0043be90:8"]]
- 007f1cb4 bytes 7328f197
+ 007f1df4 bytes 2728f197
- 007f1cc4 ["INT_ADD", "register:40f0:8", ["const:7f1cc4:8", "const:4:8"]]
- 007f1cc4 ["CALL", null, ["callee:0043be90:8"]]
+ 007f1e04 ["INT_ADD", "register:40f0:8", ["const:7f1e04:8", "const:4:8"]]
+ 007f1e04 ["CALL", null, ["callee:0043be90:8"]]
- 007f1cc4 bytes 6f28f197
+ 007f1e04 bytes 2328f197
- 007f1cfc ["INT_ADD", "register:40f0:8", ["const:7f1cfc:8", "const:4:8"]]
- 007f1cfc ["CALL", null, ["callee:007f1ed0:8"]]
+ 007f1e3c ["INT_ADD", "register:40f0:8", ["const:7f1e3c:8", "const:4:8"]]
+ 007f1e3c ["CALL", null, ["callee:007f1ed0:8"]]
- 007f1cfc bytes 25000094
+ 007f1e3c bytes 25000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d109eb7b8c671e0e816b42726a79f403"></a>

### [`007f56b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f5/007f56b4.md) → [`007f57f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f5/007f57f4.md) FUN_007f57f4

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`008b7a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7a60.md) [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md)
- 新版 呼出元 0件  · 呼出先 3件 [`008b7dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b7/008b7dc8.md) [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007f56d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f5/007f56b4.md#insn-007f56d0) · [`007f56e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f5/007f56b4.md#insn-007f56e0) · [`007f570c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f5/007f56b4.md#insn-007f570c)
- 新版 [`007f5810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f5/007f57f4.md#insn-007f5810) · [`007f5820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f5/007f57f4.md#insn-007f5820) · [`007f584c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f5/007f57f4.md#insn-007f584c)

~~~diff
- 007f56d0 ["INT_ADD", "register:40f0:8", ["const:7f56d0:8", "const:4:8"]]
- 007f56d0 ["CALL", null, ["callee:008b8d34:8"]]
+ 007f5810 ["INT_ADD", "register:40f0:8", ["const:7f5810:8", "const:4:8"]]
+ 007f5810 ["CALL", null, ["callee:008b8d34:8"]]
- 007f56d0 bytes bf0c0394
+ 007f5810 bytes 490d0394
- 007f56e0 ["INT_ADD", "register:40f0:8", ["const:7f56e0:8", "const:4:8"]]
- 007f56e0 ["CALL", null, ["callee:008b8d34:8"]]
+ 007f5820 ["INT_ADD", "register:40f0:8", ["const:7f5820:8", "const:4:8"]]
+ 007f5820 ["CALL", null, ["callee:008b8d34:8"]]
- 007f56e0 bytes bb0c0394
+ 007f5820 bytes 450d0394
- 007f570c ["INT_ADD", "register:40f0:8", ["const:7f570c:8", "const:4:8"]]
- 007f570c ["CALL", null, ["callee:008b8284:8"]]
+ 007f584c ["INT_ADD", "register:40f0:8", ["const:7f584c:8", "const:4:8"]]
+ 007f584c ["CALL", null, ["callee:008b8284:8"]]
- 007f570c bytes 040a0394
+ 007f584c bytes 8e0a0394
~~~


<a id="compare-39872a7294ff3c043d5bcd435d2bec23"></a>

### [`007f579c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f5/007f579c.md) → [`007f58dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f5/007f58dc.md) FUN_007f58dc

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`008b7da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7da0.md) [`008b7f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f14.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md) [`008ba294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba294.md)
- 新版 呼出元 0件  · 呼出先 4件 [`008b8108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8108.md) [`008b827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b827c.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md) [`008ba5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba5fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007f57e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f5/007f579c.md#insn-007f57e0) · [`007f57f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f5/007f579c.md#insn-007f57f0) · [`007f57fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f5/007f579c.md#insn-007f57fc)
- 新版 [`007f5920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f5/007f58dc.md#insn-007f5920) · [`007f5930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f5/007f58dc.md#insn-007f5930) · [`007f593c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f5/007f58dc.md#insn-007f593c)

~~~diff
- 007f57e0 ["INT_ADD", "register:40f0:8", ["const:7f57e0:8", "const:4:8"]]
- 007f57e0 ["CALL", null, ["callee:008b8d34:8"]]
+ 007f5920 ["INT_ADD", "register:40f0:8", ["const:7f5920:8", "const:4:8"]]
+ 007f5920 ["CALL", null, ["callee:008b8d34:8"]]
- 007f57e0 bytes 7b0c0394
+ 007f5920 bytes 050d0394
- 007f57f0 ["INT_ADD", "register:40f0:8", ["const:7f57f0:8", "const:4:8"]]
- 007f57f0 ["CALL", null, ["callee:008b8d34:8"]]
+ 007f5930 ["INT_ADD", "register:40f0:8", ["const:7f5930:8", "const:4:8"]]
+ 007f5930 ["CALL", null, ["callee:008b8d34:8"]]
- 007f57f0 bytes 770c0394
+ 007f5930 bytes 010d0394
- 007f57fc ["INT_ADD", "register:40f0:8", ["const:7f57fc:8", "const:4:8"]]
- 007f57fc ["CALL", null, ["callee:008ba5fc:8"]]
+ 007f593c ["INT_ADD", "register:40f0:8", ["const:7f593c:8", "const:4:8"]]
+ 007f593c ["CALL", null, ["callee:008ba5fc:8"]]
- 007f57fc bytes a6120394
+ 007f593c bytes 30130394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9b88ac9cce790860f5b15815b00d702"></a>

### [`007fa238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa238.md) → [`007fa378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa378.md) FUN_007fa378

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 7件 [`004692e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004692e8.md) [`00664bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00664/00664bb0.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008ba294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba294.md) [`008ba29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba29c.md)
- 新版 呼出元 0件  · 呼出先 7件 [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`00664bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664bc0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba5fc.md) [`008ba604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba604.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007fa26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa238.md#insn-007fa26c) · [`007fa27c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa238.md#insn-007fa27c) · [`007fa28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa238.md#insn-007fa28c)
- 新版 [`007fa3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa378.md#insn-007fa3ac) · [`007fa3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa378.md#insn-007fa3bc) · [`007fa3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa378.md#insn-007fa3cc)

~~~diff
- 007fa26c ["INT_ADD", "register:40f0:8", ["const:7fa26c:8", "const:4:8"]]
- 007fa26c ["CALL", null, ["callee:008ba5fc:8"]]
+ 007fa3ac ["INT_ADD", "register:40f0:8", ["const:7fa3ac:8", "const:4:8"]]
+ 007fa3ac ["CALL", null, ["callee:008ba5fc:8"]]
- 007fa26c bytes 0a000394
+ 007fa3ac bytes 94000394
- 007fa27c ["INT_ADD", "register:40f0:8", ["const:7fa27c:8", "const:4:8"]]
- 007fa27c ["CALL", null, ["callee:008ba5fc:8"]]
+ 007fa3bc ["INT_ADD", "register:40f0:8", ["const:7fa3bc:8", "const:4:8"]]
+ 007fa3bc ["CALL", null, ["callee:008ba5fc:8"]]
- 007fa27c bytes 06000394
+ 007fa3bc bytes 90000394
- 007fa28c ["INT_ADD", "register:40f0:8", ["const:7fa28c:8", "const:4:8"]]
- 007fa28c ["CALL", null, ["callee:008ba604:8"]]
+ 007fa3cc ["INT_ADD", "register:40f0:8", ["const:7fa3cc:8", "const:4:8"]]
+ 007fa3cc ["CALL", null, ["callee:008ba604:8"]]
- 007fa28c bytes 04000394
+ 007fa3cc bytes 8e000394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e1d009f5aeac0b5884f382d0554604b"></a>

### [`007fa59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa59c.md) → [`007fa6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa6dc.md) FUN_007fa6dc

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`009e3464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3464.md) [`009e49f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e49f8.md) [`009e4a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4a80.md) [`009e6538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6538.md) [`00a1b6a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a1b/00a1b6a4.md)
- 新版 呼出元 0件  · 呼出先 5件 [`009e37cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e37cc.md) [`009e4d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4d60.md) [`009e4de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4de8.md) [`009e68a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e68a0.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007fa5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa59c.md#insn-007fa5c8) · [`007fa5d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa59c.md#insn-007fa5d8) · [`007fa5e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa59c.md#insn-007fa5e8)
- 新版 [`007fa708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa6dc.md#insn-007fa708) · [`007fa718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa6dc.md#insn-007fa718) · [`007fa728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa6dc.md#insn-007fa728)

~~~diff
- 007fa5c8 ["INT_ADD", "register:40f0:8", ["const:7fa5c8:8", "const:4:8"]]
- 007fa5c8 ["CALL", null, ["callee:009e37cc:8"]]
+ 007fa708 ["INT_ADD", "register:40f0:8", ["const:7fa708:8", "const:4:8"]]
+ 007fa708 ["CALL", null, ["callee:009e37cc:8"]]
- 007fa5c8 bytes a7a30794
+ 007fa708 bytes 31a40794
- 007fa5d8 ["INT_ADD", "register:40f0:8", ["const:7fa5d8:8", "const:4:8"]]
- 007fa5d8 ["CALL", null, ["callee:009e4de8:8"]]
+ 007fa718 ["INT_ADD", "register:40f0:8", ["const:7fa718:8", "const:4:8"]]
+ 007fa718 ["CALL", null, ["callee:009e4de8:8"]]
- 007fa5d8 bytes 2aa90794
+ 007fa718 bytes b4a90794
- 007fa5e8 ["INT_ADD", "register:40f0:8", ["const:7fa5e8:8", "const:4:8"]]
- 007fa5e8 ["CALL", null, ["callee:009e4d60:8"]]
+ 007fa728 ["INT_ADD", "register:40f0:8", ["const:7fa728:8", "const:4:8"]]
+ 007fa728 ["CALL", null, ["callee:009e4d60:8"]]
- 007fa5e8 bytes 04a90794
+ 007fa728 bytes 8ea90794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69932de7444fcf15ceeec2f35d661761"></a>

### [`007fa77c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa77c.md) → [`007fa8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa8bc.md) FUN_007fa8bc

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007fa798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa77c.md#insn-007fa798) · [`007fa7b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa77c.md#insn-007fa7b8)
- 新版 [`007fa8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa8bc.md#insn-007fa8d8) · [`007fa8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa8bc.md#insn-007fa8f8)

~~~diff
- 007fa798 ["INT_ADD", "register:40f0:8", ["const:7fa798:8", "const:4:8"]]
- 007fa798 ["CALL", null, ["callee:00c55020:8"]]
+ 007fa8d8 ["INT_ADD", "register:40f0:8", ["const:7fa8d8:8", "const:4:8"]]
+ 007fa8d8 ["CALL", null, ["callee:00c55020:8"]]
- 007fa798 bytes 7e691194
+ 007fa8d8 bytes d2691194
- 007fa7b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 007fa7b8 ["INT_ADD", "register:40f0:8", ["const:7fa7b8:8", "const:4:8"]]
- 007fa7b8 ["CALLIND", null, ["register:0:8"]]
+ 007fa8f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007fa8f8 ["INT_ADD", "register:40f0:8", ["const:7fa8f8:8", "const:4:8"]]
+ 007fa8f8 ["CALLIND", null, ["register:0:8"]]
- 007fa7b8 bytes 00013fd6
+ 007fa8f8 bytes 00013fd6
~~~


