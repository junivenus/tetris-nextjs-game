# CLAUDE.md
必ず日本語で回答してください。
This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

Next.jsとTypeScriptで作成されたテトリスゲーム

## 開発コマンド

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# プロダクションビルド
npm run build

# プロダクションサーバーの起動
npm start

# リンターの実行
npm run lint
```

## アーキテクチャ

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **ゲームロジック**: React hooks (useState, useEffect, useCallback)

### ディレクトリ構造

- `app/`: Next.js App Router のページとレイアウト
- `components/`: Reactコンポーネント（メインのTetrisGameコンポーネント）
- `types/`: TypeScript型定義（ゲームの状態、テトリミノの定義など）
- `utils/`: ユーティリティ関数（ゲームロジック、衝突判定、ライン消去など）

### ゲーム機能

- 7種類のテトリミノ（T, O, I, S, Z, J, L）
- 回転、移動、ハードドロップ機能
- ライン消去とスコア計算
- レベルアップシステム
- 一時停止機能
- ゲームオーバー検知
- 次のピース表示

### 操作方法

- ← → : 左右移動
- ↓ : 下降
- ↑ : 回転
- スペース : ハードドロップ
- P : 一時停止
- R : リスタート（ゲームオーバー時）