# invisible-traffic-workshop

Raspberry PiとPi-holeを使って、ふだんは見えない通信を「見える化」する90分の研修キットです。

ニュースサイトを1ページ開くだけで、たくさんの通信が起きています。参加者はそれを画面で見て驚き、架空のオフィスの通信ログを「止める・通す」に仕分けて、チームの通信ルールをつくります。セキュリティを「詳しい人が決めること」から「自分も判断に関われること」へ近づけるのがねらいです。

**公開ページ：<https://kwaka1208.github.io/invisible-traffic-workshop/>**

| ページ | 内容 |
|---|---|
| [スライド](https://kwaka1208.github.io/invisible-traffic-workshop/slides/) | 研修で映すスライド。ブラウザで開くだけで使える |
| [印刷用教材（A4）](https://kwaka1208.github.io/invisible-traffic-workshop/materials/a4.html) | ログカード、観点カード、班番号の札、アンケート |
| [印刷用教材（A3）](https://kwaka1208.github.io/invisible-traffic-workshop/materials/a3.html) | 仕分けシート、ルールシート |

## 対象

- 企業・団体の全社員向け研修（ITの前提知識は問わない）
- 10名前後、90分

## 中身

| フォルダ | 内容 |
|---|---|
| [`program/`](program/timetable.md) | プログラム案（タイムテーブル、進め方、道具リスト、ログカード、セルフレビュー） |
| [`setup/`](setup/pihole-setup.md) | Pi-holeと研修用Wi-Fiのセットアップ手順 |
| [`slides/`](slides/index.html) | 研修で映すスライド |
| [`materials/`](materials/README.md) | 印刷して使う教材と、印刷部数の目安 |

## 必要な機材

- Raspberry Pi（Pi-hole設定済み）1台
- モバイルルーター 1台（会社のネットワークとは切り離す）
- 研修用タブレット 4台（班用3台＋予備）
- 投影用PCとプロジェクター

詳しくは [`program/timetable.md`](program/timetable.md) の道具リストを参照してください。

## 注意

- ログカードのドメイン名はすべて架空です。例示用に予約されている `.example` を使っています
- 研修では参加者の私物や会社支給の端末をつなぎません。画面に映るのは研修用端末の通信だけです

## ライセンス

© crossroads inc.

このリポジトリの内容は [クリエイティブ・コモンズ 表示 - 継承 4.0 国際（CC BY-SA 4.0）](https://creativecommons.org/licenses/by-sa/4.0/deed.ja) で提供しています。クレジットを表示し、同じライセンスで公開する限り、改変・再配布・商用利用ができます。全文は [`LICENSE`](LICENSE) を見てください。

クレジット表記の例：「見えない通信を見てみよう」crossroads inc.（CC BY-SA 4.0）
