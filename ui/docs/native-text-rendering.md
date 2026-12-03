# ゲーム画面の文字描画

戦闘準備は `native-text.js` の `prepareBattleText()`、にゃんコンボ図鑑は `prepareNativeText()` を使う。戦闘Canvasは `native-font.js` の `battleFont()` でRobotoとNoto Sans CJK JP Boldをウェイト700に揃える。初回はウェイトごとに既定の英字・ひらがなで読み込み、返されたfaceの名前と状態を確認する。日本語の太字を読み込めない場合は既存の書体列にフォールバックする。

戦闘の `kbcs-diagnostics.json` には `textRendering` を含める。 `renderer: browser-legacy` はブラウザでの描画、 `reason: android-reference-pending` は参照画素の検証待ち。各faceの `loaded` / `missing` / `error` / `unavailable` は配布フォントの読込結果。欠落と読込エラーはコンソールにも1回記録する。Edgeで配布フォント2種が取得できる場合と、日本語WOFF2が404の場合を確認した。

## 現在の描画箇所

| 対象 | KBCSの経路 |
| --- | --- |
| 戦闘の警告、アイテム、長押し名、開始コンボ | `battle-screen.js` のCanvas。警告の縁と長い名前の縮小もCanvas側。 |
| コンテニュー、敗北ヒントと通知 | `battle-results.js` のCanvas。報酬と通知は `battle-result-popup.js` のrun別CanvasとRust/C++の窓配置を共用。通知の計測と描画は同じウェイト700を使う。 |
| 編成の枠名、にゃんコンボ図鑑 | `formation-view.js` のSVGと `getComputedTextLength`。 `formation-combos.js` はCanvas計測とSVG描画を併用。 |
| DB、設定、読上げラベル | 現行のDOM/CSS。アイテム数や価格などのアトラス由来の文字は画像として描く。 |

Pixel 8で通知の30pxテキストを実測した。混在文字の画像はAndroidが228×35、現行Canvasが223×39、baselineは28/31。ウェイト700とbaselineを揃えると画素差は減った。同梱の静的Notoと実機のCFF2可変Notoではフォントテーブルも異なる。画面別の最終配置・合成の照合（G1）と、CPUバックエンドをWindows GNU LLVM・macOS arm64/x86_64でコンパイル・リンク・起動する検証（G2）が残る。Rust側のラスタライズとゲーム画面の差し替えはその検証後に行う。

[16.0.3のDEX・ネイティブ調査と端末計測](../../research/docs/native-text-1603.md) · [配布フォントの由来](fonts.md)

## 通知文字の試作

PCの出撃準備URLに `text-preview=pixel8` を付けると、報酬・通知の文字runに `createNotificationTextRasterizer(true)` を使う。30px・ウェイト700は共通。試作時の高さは35px、baseline Y=28。幅はCanvasの字送りをfloat32で扱い、1pxを加えて整数化した後に4pxを加える。Androidの `Layout.getDesiredWidth` との字送りの差は残る。文字画像の幅と高さは既存の通知配置へ渡し、点滅色と描画順を保つ。診断JSONの `textRendering.notificationRenderer` は試作時に `pixel8-canvas-preview` を記録する。
