---
title: ログカード（20枚）
description: 仕分けに使う架空の通信ログと、カードの設計意図
sidebar:
  order: 5
---

公開リポジトリに載せるため、ドメイン名はすべて架空です。例示用に予約されている `.example` を使っています。

| # | ドメイン名 | カードに書く説明 |
|---|---|---|
| 1 | mail.office-suite.example | 会社のメール |
| 2 | meet.video-call.example | Web会議 |
| 3 | kintai.hr-cloud.example | 勤怠の打刻 |
| 4 | cdn.fontbox.example | Webページの文字の形（フォント）を配る。多くのサイトが使っている |
| 5 | update.os-vendor.example | PCのセキュリティ更新 |
| 6 | ads.adnet-one.example | 広告の配信。ニュースサイトを開くたびに通信する |
| 7 | track.pixel-tag.example | どのページを見たかを記録し、広告会社に送る |
| 8 | retarget.shopads.example | 一度見た商品の広告を、別のサイトでも表示する |
| 9 | analytics.our-site-stats.example | 自社サイトのアクセス解析。マーケティング部が毎週使っている |
| 10 | share.social-button.example | 「いいね」ボタン。押さなくても閲覧が記録される |
| 11 | telemetry.os-vendor.example | PCの利用状況をメーカーに送る。不具合の改善に使われる |
| 12 | crash.app-report.example | アプリが落ちたときに報告を送る |
| 13 | video.stream-tube.example | 動画サイト。研修動画にも、息抜きにも使われる |
| 14 | sns.chirp.example | SNS。広報部が公式アカウントを運用している |
| 15 | game.casual-play.example | ブラウザゲーム。昼休みに通信が増える |
| 16 | ai.chat-assist.example | 生成AIサービス。業務で使ってよいかは社内で決まっていない |
| 17 | cloud.file-share.example | 個人向けのファイル共有。社外とのやり取りに便利だが、会社の許可はない |
| 18 | secure-login-office-suite.example | 会社のメールとそっくりの名前。昨日初めて現れ、3人がアクセスした |
| 19 | x7f9q2.example | 意味のわからない名前。深夜2時に、1台のPCから定期的に通信している |
| 20 | free-coupon-get.example | 「当選しました」メールのリンク先 |

**カードの設計意図**：1〜5は「止めると仕事が困る」、6〜10は「広告・追跡」、11〜17は「立場によって判断が分かれる」、18〜20は「怪しい」通信です。とくに4（フォント）と9（自社のアクセス解析）は、「追跡は止めたいが、止めると自分たちが困る」というジレンマを生むために入れています。

印刷用のカードは[印刷用教材](../../materials/)にあります。
