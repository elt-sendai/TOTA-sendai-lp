# TOTA-sendai-lp

# TOTA-sendai-lp
# トタ HAIR COLORIST

仙台の美容師トタの予約・相談用ランディングページです。HTML、CSS、Vanilla JavaScriptで構成し、GitHub Pagesでビルドなしで公開できます。

デザイン原本を参照できなかったため、指示書に沿って制作しています。画像は差し替え用のWebPです。色見本は抽象画像です。施術事例、口コミ、本人・店舗情報の未確認部分は準備中と表示しています。

## ローカルで確認

このフォルダーの `index.html` をブラウザーで開くと確認できます。サーバー経由で確認する場合は、このフォルダーで `python -m http.server 8000` を実行し、ブラウザーで `http://localhost:8000/` を開きます。

## 画像素材と推奨サイズ

| 場所 | WebPファイル | 推奨サイズ・比率 |
| --- | --- | --- |
| ファーストビュー | `hero.webp` | 1440 × 1200・6:5 |
| スマートフォン | `hero-mobile.webp` | 900 × 760・45:38 |
| クロージング | `footer-hero.webp` | 1440 × 900・8:5 |
| プロフィール | `profile.webp` | 800 × 960・5:6 |
| 店舗内観 | `salon.webp` | 960 × 720・4:3 |
| ギャラリー | `styles/*.webp` | 640 × 800・4:5 |
| お悩み | `trouble/*.webp` | 800 × 600・4:3 |
| 選ばれる理由 | `reasons/*.webp` | 800 × 600・4:3（表示時は横長にトリミング） |
| 施術の比較 | `before-after/*.webp` | 640 × 800・4:5。施術前後は同じ構図が目安 |
| メニュー | `menu/*.webp` | 800 × 600・4:3 |
| 口コミのプロフィール | `reviews/*.webp` | 96 × 96以上・1:1 |

すべて `assets/images/` 内に配置します。今回収録した写真枠と色見本は、そのままプレビューできます。画像は公開許可を得てから差し替えてください。ヒーローとクロージングでは顔をデスクトップの右寄りに置き、スマートフォンは別のトリミングを確認してください。固定枠の仮画像を同名の実写に差し替えたら、`index.html` の対応する `media-label` を除き、文脈に応じた `alt` を設定してください。ファイル名や縦横比を変える場合は、対応するパス、`width` と `height` も更新します。空の `alt` は装飾用の画像に使います。

## 外部リンク、店舗情報、実績

1. `config.js` の `links.booking`、`links.line`、`links.instagram`、`links.access` に、本人・店舗の確認済みHTTPS URLを入力します。空欄は遷移しません。
2. `salon` に店舗名、所在地、最寄り駅、徒歩目安、営業時間、定休日を入力します。未確認の項目は空欄にします。
3. `menus` に正式な料金、時間、説明を入力します。JavaScriptなしでも最新の料金を表示するには、同じ値を `index.html` の対応カードにも反映してください。税込・追加料金・キャンセル規定は内容が確定してから掲載します。
4. `gallery` に掲載許可済みの写真を追加します。各行のキーは `category`、`image`、`title`、`description`、`alt`。カテゴリーIDは `white`、`milk`、`pink`、`design`、`inner` です。有効な写真を追加すると色見本から実写真に切り替わります。
5. `cases` の `white`、`milk`、`inner` に前後写真と説明を設定します。画像キーは `beforeImage` と `afterImage`、説明キーは `before`、`after`、`treatment`、`bleach`、`description` です。写真のパスは例として `./assets/images/before-after/case01-before.webp` の形式を使います。
6. `reviews` に使用許可を得たお客様の声を登録します。キーは `title`、`text`、`age`、`menu`、`image`。画像や属性を掲載できない場合は該当項目を省けます。

## 公開URLと検索・SNS設定

- `config.js` の `siteUrl` に末尾がスラッシュの本番URLを入力します。
- 検索エンジンとSNSがHTMLを直接取得できるよう、`index.html` 内の canonical と `og:url` も本番URLにします。`og:image` と `twitter:image` には承認済みの画像の絶対URLを指定します。ブラウザーでは `siteUrl` からヒーロー画像の絶対URLを補完します。
- `sitemap.xml` の `urlset` 内に `<url><loc>https://OWNER.github.io/tota-hair-lp/</loc></url>` を追加し、`OWNER` を実際の値に変更します。独自ドメインの場合は、その本番URLを指定します。
- `robots.txt` に `Sitemap: https://OWNER.github.io/tota-hair-lp/sitemap.xml` を追加し、実際のURLに変更します。検索エンジンが参照する `robots.txt` はホストのルートに置く仕様です。サブパス配下のプロジェクトサイトでは、必要に応じてホストのルートに反映できる管理者に依頼し、サイトマップは Search Console から送信します。
- 構造化データには、提供された氏名、職種、活動エリアを記載しています。

## GitHubにアップロード

1. GitHubで `tota-hair-lp` リポジトリを作成します。
2. `Add file → Upload files` で、このフォルダーの**中身**をリポジトリ直下にアップロードします。`index.html` と `assets` が同じ階層になるようにします。Gitを使う場合は `.nojekyll` もコミットします。
3. `main` にコミットします。ZIPや納品用のコード全文資料はアップロード対象から外します。

## GitHub Pagesで公開

1. リポジトリの `Settings → Pages` を開きます。
2. `Build and deployment` の `Source` で `Deploy from a branch` を選びます。
3. `main` と `/(root)` を選択して保存します。
4. Pagesに表示された公開URLで確認し、確定URLが異なれば検索・SNS設定を直してコミットします。 [GitHub Pagesの公式手順](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## GA4の設定

1. Google Analyticsの管理画面でウェブ用のデータストリームを用意し、測定ID（`G-…`）を控えます。 [GA4の公式手順](https://support.google.com/analytics/answer/14183469?hl=ja)
2. サイトのプライバシー表示と計測方針を確認し、`config.js` の `ga4` にIDを入力して更新します。空欄の初期状態ではGoogleタグを読み込みません。
3. リアルタイムで受信を確認します。パラメータを確認する場合は Tag Assistantで検証し、DebugViewを開きます。 [DebugViewの公式手順](https://support.google.com/analytics/answer/7201382?hl=ja)
4. `booking_click`、`line_click`、`instagram_click`、`access_click` に `placement` が入ります。メニューの遷移では `menu_click`、`menu_id`、`destination` も確認します。ギャラリーは `gallery_filter` と `gallery_view`（仮素材は `sample: true`）、FAQは `faq_open`、到達度は `scroll_depth`（25・50・75・90%）を送ります。全イベントの集計を確認します。
5. `booking_click` はSTEKINAへの遷移です。予約完了数は予約システム側の記録で確認します。

## 公開前チェック

- [ ] デザイン原本と照合し、許可済みの写真・口コミに差し替えた。
- [ ] 料金・所要時間・店舗情報・キャンセル案内・プライバシー表示を確認した。
- [ ] STEKINA、公式LINE、Instagram、Google MapsのURLと遷移先を確認した。
- [ ] 320、375、390、430、768、1024、1440、1920pxで表示と横はみ出しを確認した。
- [ ] スマートフォンのInstagramアプリ内ブラウザで、予約・相談のリンクとセーフエリアを確認した。
- [ ] 固定CTA、メニュー、フィルター、追加表示、ライトボックス、FAQ、Escapeを確認した。
- [ ] JavaScriptを無効にして本文、初期ギャラリー、FAQ、ページ内メニューを確認した。
- [ ] 公開URLで画像とファイルの読み込み、OGP、canonical、サイトマップを確認した。
- [ ] GA4を有効にした場合はリアルタイムにイベントが表示された。
- [ ] 本番画像を設定後、モバイル版 Lighthouse等で計測した。目標は Performance 90+、Accessibility・Best Practices・SEO 95+、LCP 2.5秒以内、CLS 0.1以下、INP 200ms以内。INPは実ユーザーデータでも確認する。
````
