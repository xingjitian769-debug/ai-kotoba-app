# AIの言葉 β版（スマホ用Webアプリ）

このフォルダの中身を、httpsで開ける場所にそのまま置くと動きます。ビルドは不要です。

## 公開（GitHub Pages の例）
1. GitHubで新しいリポジトリを作り、このフォルダの中身をすべてアップロードする（`fonts` フォルダも含める）。
2. Settings → Pages → Branch で `main` と `/ (root)` を選び、Save を押す。
3. 表示されたURLをスマホで開く。

公開すると、URLを知っている人は誰でも開けます。

## スマホに入れる
- iPhone：Safariで開き、共有ボタン →「ホーム画面に追加」
- Android：Chromeで開き、「追加する」またはメニュー →「ホーム画面に追加」

## 更新
ファイルを変えたら、`sw.js` の `VERSION` も変えてください。変えないと古い内容が表示され続けます。

## ライセンス
- 数値データ（`vectors.json`、`play.json`）：CC BY-SA 4.0。spaCy `ja_core_news_md` 3.7.0 から一部の言葉を抜き出し、小数第4位に丸めたもの。元のベクトルは chiVe（Works Applications、Apache-2.0）。
- フォント：Zen Kaku Gothic New（SIL Open Font License、`fonts/OFL.txt`）。使う文字だけを抜き出しています。
