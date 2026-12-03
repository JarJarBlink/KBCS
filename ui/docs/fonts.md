# Android標準書体

JP15.7.2の0055cc34/getFontHandle、0055c994/newTextBitmapと、同版APKのMyActivity→ip0を確認。TextPaintは通常Typeface、default_boldだけdefaultFromStyle(1)、setTextSize、antiAlias=trueを使用する。図鑑の名前30px、効果20pxをArialの太字で代替していた指定を廃止した。

`scripts/sync-android-fonts.py`は固定した原本をWOFF2へ変換する。欧文はAOSPのRoboto（可変ウェイト100〜900）、日本語の通常ウェイト400はAOSPのNotoSansCJK-Regular.ttcの日本語face0。戦闘Canvasのウェイト700は通常ウェイトと同じ版の[Noto Sans CJK JP Bold 2.004](https://github.com/notofonts/noto-cjk/blob/Sans2.004/Sans/OTF/Japanese/NotoSansCJKjp-Bold.otf)を使う。字形をサブセット化しない。元SHA・変換後SHA・ライセンスはui/fontsへ保存する。`prepareBattleText`は戦闘準備でウェイト700を読み込み、`prepareNativeText`は図鑑用のウェイト400を読み込む。

AOSP参照:
- https://android.googlesource.com/platform/frameworks/base/+/android16-release/data/fonts/
- https://android.googlesource.com/platform/external/roboto-fonts/+/c50938f329a44707b06b336166c95ec2aa49c331/
- https://android.googlesource.com/platform/external/noto-fonts/+/f1fe27f9777986e0f5973b4e6dda8be9dae49a95/notosanscjk/

Androidの標準書体をもとにした配布で、端末やOSの版によって実際のフォントファイルとラスタライズ結果が異なる。通常の本家図鑑文字はウェイト400。


変換後のcmap（Roboto2,797文字、日本語44,776文字）、hmtx、glyph順とGSUB/GPOS/CFFテーブルは元faceと一致した。WOFF2の出力SHAはsources.jsonに記録し、headの時刻は再生成しない。

16.0.3の調査とフォント準備時の診断は[ゲーム画面の文字描画](native-text-rendering.md)を参照。
