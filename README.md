# Classic Snake

[Play online on GitHub Pages](https://noki8188.github.io/game/)

Repository: [https://github.com/noki8188/game](https://github.com/noki8188/game)

## 日本語

### 概要

クラシックな Snake を、依存関係なしの静的フロントエンド作品として実装したミニプロジェクトです。  
日本でのフロントエンド就職活動を意識し、機能を絞りつつ、コードの読みやすさ・ロジック分離・テスト・GitHub Pages での公開しやすさを重視しました。

公開 URL:

```text
https://noki8188.github.io/game/
```

### このプロジェクトを作った理由

- 小さくても最後まで完成させる力を示すため
- UI とゲームロジックを分離して、保守しやすい構成を示すため
- キーボード操作とモバイル向け操作を両立した、実際に触れる作品を公開するため

### 機能

- 16x16 グリッドのクラシック Snake
- 矢印キー / `WASD` による操作
- モバイル向けの画面ボタン操作
- 食べ物取得による成長とスコア加算
- 壁・自分自身との衝突でゲームオーバー
- Restart ボタンによる再スタート

### 技術的なポイント

- 依存関係なしの静的構成で GitHub Pages に載せやすい
- ゲームロジックを `src/game.js` の純関数として分離
- `node:test` を使った最小構成のロジックテスト
- UI は最小限にして、機能と読みやすさを優先

### ファイル構成

```text
.
├── index.html
├── styles.css
├── src
│   ├── game.js
│   └── main.js
└── tests
    └── game.test.js
```

### ローカル実行方法

```bash
python3 -m http.server 8000
```

ブラウザで以下にアクセスします。

```text
http://localhost:8000
```

Node.js が入っていれば、テストは以下で実行できます。

```bash
node --test
```

### GitHub Pages で公開する方法

GitHub の `Settings` -> `Pages` で以下を設定します。

- Source: `Deploy from a branch`
- Branch: `main`
- Folder: `/ (root)`

公開後の URL は以下です。

```text
https://noki8188.github.io/game/
```

2026-03-19 時点ではこの URL は 404 を返していたため、README のリンク自体ではなく GitHub Pages の公開設定が未完了の状態です。  
Pages を有効化した後、反映まで数分かかる場合があります。

### 操作方法

- `Arrow Keys` または `WASD`: 移動
- `Restart`: 最初からやり直し

### 手動確認チェックリスト

- キーボード操作が正しく反応する
- モバイル向けボタンでも操作できる
- 食べ物を取るとスコアと長さが増える
- 壁にぶつかるとゲームオーバーになる
- 自分の体にぶつかるとゲームオーバーになる
- `Restart` で初期状態に戻る
- GitHub Pages 公開後も正しく表示・操作できる

### スクリーンショット

公開前にゲーム画面のスクリーンショットを追加すると、ポートフォリオとして見やすくなります。

### 今後の改善案

- ハイスコア保存
- 難易度切り替え
- 一時停止機能

## English

### Overview

This is a small classic Snake project built as a dependency-free static frontend app.  
It is designed to work well as a GitHub portfolio piece for frontend job hunting in Japan: compact scope, clean code, separated game logic, basic tests, and easy GitHub Pages deployment.

Live URL:

```text
https://noki8188.github.io/game/
```

### Why I built this

- To show the ability to finish a small project with clear scope
- To demonstrate separation between UI code and deterministic game logic
- To publish an interactive project that works on both keyboard and touch controls

### Features

- Classic Snake on a 16x16 grid
- Keyboard controls with arrow keys and `WASD`
- Simple on-screen controls for mobile users
- Food spawning, score tracking, and snake growth
- Game-over on wall collision or self collision
- Restart button for a fresh run

### Technical highlights

- No external dependencies
- Pure game logic in `src/game.js`
- Basic logic coverage with the built-in `node:test` runner
- GitHub Pages friendly static file structure

### Run locally

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

If Node.js is installed, run tests with:

```bash
node --test
```

### How to publish on GitHub Pages

In GitHub, open `Settings` -> `Pages` and use:

- Source: `Deploy from a branch`
- Branch: `main`
- Folder: `/ (root)`

The expected public URL is:

```text
https://noki8188.github.io/game/
```

As of 2026-03-19, that URL was still returning a 404 GitHub Pages screen, which means the repository has not finished Pages setup yet.  
After enabling Pages, it may take a few minutes for the site to become available.

### Manual verification checklist

- Keyboard controls respond correctly
- Touch controls work on mobile
- Score and snake length increase after eating food
- Hitting the wall causes game over
- Hitting the snake body causes game over
- Restart resets the board and score
- The game still works after GitHub Pages deployment

### Future improvements

- High score persistence
- Difficulty settings
- Pause support
