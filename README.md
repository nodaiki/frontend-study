# Frontend Study — ゼロからわかるフロントエンド

フロントエンド未経験者向けの勉強会で使う、インタラクティブな学習用 Web アプリです。
**このアプリ自体が React で作られた「教材」**になっていて、画面で学んだあと、実際にファイルを編集して確かめられます。

## 🚀 起動方法（Docker）

必要なのは [Docker Desktop](https://www.docker.com/products/docker-desktop/) だけです。

```bash
git clone https://github.com/nodaiki/frontend-study.git
cd frontend-study
docker compose up --build
```

`--build` は「Dockerfile をもとにイメージを作り直してから起動する」という意味です。
`up` だけでも初回は自動でビルドされますが、2回目以降は前回のイメージを使い回すため、Dockerfile や package.json の変更が反映されません。迷ったら `--build` を付けておけば安全です。

`Local: http://localhost:5173` と表示されたら、ブラウザで <http://localhost:5173> を開きます。

- 5173番が使用中なら：`PORT=5174 docker compose up --build`（http://localhost:5174）
- 停止：`Ctrl + C`
- 片付け：`docker compose down`
- ライブラリを追加・更新したとき：`docker compose up --build -V`
  （`node_modules` はコンテナ側の匿名ボリュームに置いているため、`-V` で作り直さないと古いまま残ります）

> Node.js が入っている場合は `npm install && npm run dev` でも起動できます。

## 📚 学習コンテンツ

| # | ページ | 内容 |
|---|---|---|
| 00 | はじめに | 起動方法・学習ロードマップ |
| 01 | Webが映る仕組み | リクエストの流れ / HTML・CSS・JS を ON/OFF できるデモ / 素のJS vs React / Docker 開発環境の図解 |
| 02 | フォルダ構成を探検 | このプロジェクト自身のファイルツリー。クリックすると役割と**実際のファイル内容**を表示 |
| 03 | コンポーネント解剖 | カードの文字を変えると、対応するコード行が光る。各行に日本語訳つき |
| 04 | Reactの基本ワザ | 画面を書く / { } で値をはめこむ / クリックに反応 / 数を覚える の4つを、日本語訳つきコード＋デモで |
| 05 | ハンズオン | `src/workshop/` のファイルを編集 → 保存すると即プレビューに反映（4ミッション） |
| 06 | 用語集 | ひらがな読みでも検索できる用語集 |

## 🗂 フォルダ構成

```
frontend-study/
├── Dockerfile            # コンテナの設計図
├── docker-compose.yml    # コンテナの起動設定（ポート・フォルダ共有）
├── package.json          # 使うライブラリとコマンド
├── vite.config.js        # 開発サーバーの設定
├── index.html            # ブラウザが最初に読むHTML
└── src/
    ├── main.jsx          # JavaScript の入口
    ├── App.jsx           # アプリ全体のレイアウト
    ├── routes.js         # ページ一覧
    ├── pages/            # 各ページ（1ページ = 1ファイル）
    ├── components/       # 使い回す部品
    ├── workshop/         # ★ ハンズオンで編集するファイル
    ├── styles/           # CSS
    └── lib/              # 便利関数（コードの色付け）
```

## 🧑‍🏫 進行役の方へ

- 目安時間は合計 80 分（説明 50 分 + ハンズオン 30 分）。
- ハンズオンは `src/workshop/` だけを触るので、教材本体を壊す心配はありません。
- 各ページの最後に **チェックポイント**（書き換え課題）があり、自動判定でクリアするとサイドバーに ✓ が付きます。用語集は対象外です。
  - エディタで書き換える課題：`src/checkpoints/`（00・03）、`src/routes.js` と `src/styles/global.css`（02）、`src/workshop/`（05）
  - 画面上で書き換える課題：HTML/CSS/JS のミニエディタ（01）、コードの穴埋め（04）
- 進み具合はブラウザの localStorage に保存されます。サイドバーの「↺ 進み具合をリセット」で消せます。
- ハンズオンのファイルを初期状態に戻したいときは、Git で管理しておき `git checkout src/workshop src/checkpoints src/routes.js src/styles` するのがおすすめです（チェックポイント 02 で routes.js と global.css も書き換えるため）。
- 起動中に**新しく作ったファイル**は、Docker 越しのファイル監視に乗らないことがあります。反映されないときは `docker compose restart`。
