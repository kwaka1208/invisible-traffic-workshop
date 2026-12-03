# invisible-traffic-workshop 作業メモ

## 進め方

- **依頼された作業は、途中で確認を取らずに最後まで進める。** 確認は作業の最後にまとめて受ける
- 判断に迷う点は、もっとも妥当な案を選んで進め、最後の報告で「選んだ案と理由」として挙げる
- 止まってよいのは、取り消せない操作（ファイルの大量削除、公開範囲の変更など）と、依頼の範囲を超える変更をするときだけ
- 作業が終わったら、次をまとめて報告する
  - 変えたファイルと、それぞれの変更内容
  - 自分で判断した点と、その理由
  - 確認してほしい点

## このリポジトリのルール

- 公開リポジトリ。**実在の社名・個人名・実際に取得した通信ログを入れない**
- ログカードや例に使うドメイン名は、例示用に予約されている `.example` だけを使う
- 文章は日本語。参加者や研修担当者が読む前提で、専門用語は噛み砕く
- プログラムの時間配分を変えたら、`src/content/docs/program/timetable.md` の「配分」の行と、`src/content/docs/program/operations.md` の時間調整の方針も合わせて直す
- スライドの構成を変えたら、タイムテーブルの「道具・準備」列にあるスライド名も合わせて直す

## サイトの構成

- 公開ページは Astro + Starlight。`main` へのpushで GitHub Actions（`.github/workflows/deploy.yml`）が GitHub Pages に公開する
- 文章は `src/content/docs/` に Markdown で書く。frontmatter の `title` と `description` は必須
- スライド（`public/slides/`）と印刷用教材（`public/materials/`）は手書きの HTML。ビルドで加工されず、そのまま公開される
- サイトは `/invisible-traffic-workshop` の下で公開される。Markdown の中のリンクは相対パスで書く（`/` で始めると base が付かず、リンク切れになる）
- 変更したら `npm run build` が通ることを確かめてから push する
