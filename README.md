# Art House TieZ ｜ 総合建築・リフォーム

会社案内、リフォームメニュー、施工実績、ご相談の流れを日本語と英語で掲載する静的サイトです。ビルドや外部データベースは不要です。

## 公開前に確認すること

- 施工実績は4分類、全72件です。タブが閉じていても、現場名と工事場所はサイトデータとPDFに含まれます。公開できる内容か、両方をご確認ください。
- 「お問い合わせ」は、訪問者が相談文を作ってコピーする機能です。会社への送信機能や送信先の設定はありません。
- 住宅の画像はAIによるイメージです。掲載した現場の施工写真ではありません。
- この公開用データには検索エンジンへの掲載を拒否する設定がありません。公開リポジトリに置いたファイルは、Pagesの設定前から第三者が閲覧できます。
- オンライン販売や取引を主目的とする用途にはGitHub Pagesの利用制限があります。用途を変更する場合は、下記の公式案内をご確認ください。

## GitHub Pages で公開する

1. ZIPを展開し、最上位に `index.html` があることを確認します。
2. GitHubでサイト用リポジトリを開きます。GitHub Freeで公開する場合は、公開してよいことを確認してからリポジトリを Public にします。
3. `Add file` → `Upload files` で、展開したフォルダの中身をすべて追加し、`main` ブランチにコミットします。空のリポジトリでは既存ファイルのアップロード用リンクを使えます。外側のフォルダを一段挟まず、リポジトリを開いたときに `index.html` と `images` などが並ぶようにします。
4. `Settings` → `Pages` を開き、`Build and deployment` の `Source` を `Deploy from a branch` に設定します。ブランチを `main`、フォルダを `/ (root)` にして `Save` を押します。ブランチ名が異なる場合は実際にファイルを置いたブランチを選びます。
5. 公開後は `Settings` → `Pages` に表示されるサイトを開き、写真、日英切替、施工実績タブ、PDFを確認します。反映には最大10分程度かかることがあります。

## 更新するファイル

| 内容 | 場所 |
| --- | --- |
| トップ、会社紹介、案内文 | `index.html` |
| リフォームの説明、相談の流れ、各種操作 | `site.js` |
| 現場名・所在地の日本語と英語 | `projects.js` |
| 施工実績一覧のPDF | `works.pdf` |
| デザインと幾何学模様 | `style.css`、`geometry.css`、`geometry/` |
| 内装画像、ロゴ | `images/`、`mark.svg` |
| フォントとライセンス | `fonts/` |

件数を変更したときは、PDF本体と `index.html` 内の件数表記も更新してください。サイト内の画像やファイルは相対パスで指定しています。ファイル名の大文字と小文字を区別し、フォルダ構成を保ってください。

## GitHub公式ガイド

- [サイトの作成](https://docs.github.com/ja/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [ファイルの追加](https://docs.github.com/ja/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
- [公開元の設定](https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Pagesの利用制限](https://docs.github.com/ja/pages/getting-started-with-github-pages/github-pages-limits)
