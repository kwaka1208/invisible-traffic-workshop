# invisible-traffic-workshop

Raspberry PiとPi-holeを使って、ふだんは見えない通信を「見える化」する90分の研修キットです。

**公開ページ：<https://kwaka1208.github.io/invisible-traffic-workshop/>**

プログラム、セットアップ手順、スライド、印刷用教材は、すべて公開ページから見られます。

| ページ | 内容 |
|---|---|
| [プログラム](https://kwaka1208.github.io/invisible-traffic-workshop/program/overview/) | ねらい、タイムテーブル、進め方、準備と運営、ログカード |
| [Pi-hole セットアップ手順](https://kwaka1208.github.io/invisible-traffic-workshop/setup/pihole-setup/) | 研修用Wi-FiとPi-holeの準備 |
| [スライド](https://kwaka1208.github.io/invisible-traffic-workshop/slides/) | 研修で映すスライド |
| [印刷用教材](https://kwaka1208.github.io/invisible-traffic-workshop/materials/) | ログカード、仕分けシート、ルールシートなど |

## リポジトリの構成

公開ページは [Astro](https://astro.build/) と [Starlight](https://starlight.astro.build/) でつくっています。`main` にpushすると、GitHub Actions が自動でビルドして公開します。

| 場所 | 中身 |
|---|---|
| `src/content/docs/` | 公開ページの文章（Markdown） |
| `public/slides/` | スライド（reveal.js の HTML） |
| `public/materials/` | 印刷用教材（A4・A3 の HTML） |
| `astro.config.mjs` | サイトの設定とサイドバーの並び |

手元で確認するときは、Node.js 22.12 以上を入れて次を実行します。

```bash
npm install
npm run dev     # http://localhost:4321/invisible-traffic-workshop/ で確認できる
npm run build   # dist/ に公開用のファイルができる
```

## ライセンス

© crossroads inc.

このリポジトリの内容は [クリエイティブ・コモンズ 表示 - 継承 4.0 国際（CC BY-SA 4.0）](https://creativecommons.org/licenses/by-sa/4.0/deed.ja) で提供しています。クレジットを表示し、同じライセンスで公開する限り、改変・再配布・商用利用ができます。全文は [`LICENSE`](LICENSE) を見てください。

クレジット表記の例：「見えない通信を見てみよう」crossroads inc.（CC BY-SA 4.0）
