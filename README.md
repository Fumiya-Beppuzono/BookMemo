# Book Memo　アプリ

![アプリイメージ](./AppImage/App_image.png)

## 概要

このアプリは読書メモを付け、他のユーザーと共有できるアプリです。  
本を読むのが好きだけど、すぐに内容を忘れてしまう、人におすすめするために簡単に共有したいといったニーズに答えるために開発しています。  
また、読書中に簡単に調べ物をできるようにAIへのチャット機能も実装予定です。  
操作方法は出来るだけ直感的に、シンプルにしています。  
※現状、本の登録や削除、メモ公開機能などまだ実装できていませんが、随時実装していきます。

## ディレクトリ構成

```
.
├── AppImage
│   └── App_image.png
├── back
│   ├── eslint.config.mjs
│   ├── knexfile.js
│   ├── package-lock.json
│   ├── package.json
│   ├── src
│   └── test
├── front
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── src
│   ├── test
│   └── vite.config.js
└── README.md
```

## セットアップ　（現状ローカル起動のみ）

バックエンドにnode.js、postgresqlを使用するので、それぞれインストールしてから下記の操作を行なってください。

### フロントエンド準備

```
cd front
npm install
```

### バックエンド準備

モジュールをインストールして、データベースにテーブルを作成します。  
postgresqlに.envで指定した名前でデータベースを作成してから下記コマンドを実行してください。

```
cd back
npm install
npm run migrate-latest
npm run seed-data
```

.env.smampleを参照して、自分の環境に合わせた.envファイルをbackフォルダー直下に作成してください。

### サーバー立ち上げ

```
cd back
npm run dev

cd ..front
npm run dev
```

## フロントのサーバーが立ち上がったらブラウザでアクセスしてください
