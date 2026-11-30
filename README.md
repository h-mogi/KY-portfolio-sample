# KY-portfolio-sample

Kai's Portfolio（https://works00own.stars.ne.jp/ ）のソース一式です。ビルド不要の静的サイトです。

## ローカルで確認する

```sh
python3 -m http.server 8000
# → http://localhost:8000/
```

## 構成

```
index.html                     TOP（Hello / Works / About me）
page-websitelist.html          Webサイト制作一覧
page-webgdesignlist.html       Webデザイン一覧
page-illustlist.html           イラスト一覧
works/webdesign/*/page-*.html  デザインカンプ詳細
css/reset.css                  destyle.css
css/style.css                  サイト全体のスタイル（トークン → コンポーネント順）
js/head.js                     <head> で実行：Adobe Fonts 読み込み・表示アニメーションの準備
js/main.js                     ローディング / イラストのループ / スクロール表示
img/, works/                   画像
```

## デザインのルール（css/style.css 冒頭の `:root`）

- 色：背景 `#f3f3f3` / 文字 `#0e172b` / カード `#fff`
- 書体：英字見出し `widescreen`（Adobe Fonts）、本文はヒラギノ・メイリオ系
- 余白：8px 刻み（`--space-1`〜`--space-6`）、セクション間は `--space-section`
- 幅：本文は最大 1080px。PC では右の縦ナビ分（`--nav-lane`）を左右対称に空けて中央揃え
- 見出し：英字タイトル＋日本語サブ（`.heading` / `.heading__en` / `.heading__ja`）
- ブレイクポイント：720px（2〜3カラム化）、960px（縦ナビ表示）

## メモ

- Webサイト制作の各作品（HANAMIYA など）は公開サーバー上の URL にリンクしています。
- 一部の画像（`mocup_web_*.svg` は 17〜25MB、人物イラスト PNG は 3440px 幅）が大きいため、WebP 化・縮小すると表示が大きく速くなります。
