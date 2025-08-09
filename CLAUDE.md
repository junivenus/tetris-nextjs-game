# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.
必ず日本語で回答してください。

## プロジェクト概要

Next.js 14とTypeScriptで作成されたブラウザベースのテトリスゲーム。React hooksを使用したゲーム状態管理とTailwind CSSによるスタイリングが特徴。

## 開発コマンド

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動（ポート3000）
npm run dev

# プロダクションビルド
npm run build

# プロダクションサーバーの起動
npm start

# リンターの実行
npm run lint
```

## アーキテクチャ

### 技術スタック
- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS + PostCSS
- **状態管理**: React hooks (useState, useEffect, useCallback)

### 重要なアーキテクチャパターン

1. **ゲーム状態の集約管理**: `GameState` インターフェースで全てのゲーム状態を一つのオブジェクトで管理
2. **純粋関数によるゲームロジック**: `utils/tetrisUtils.ts` でゲームロジックを副作用のない関数として実装
3. **テトリミノの回転システム**: 各テトリミノは複数の回転パターンを配列で持ち、インデックスでアクセス
4. **イベントドリブンな入力処理**: keyboardイベントを直接処理してゲーム状態を更新

### 主要なデータ構造

- **GameState**: ボード、現在のピース、次のピース、スコア、レベル等の全ゲーム状態
- **Tetromino**: 個別のテトリミノの形状、位置、色、回転状態
- **TETROMINOES**: 7種類のテトリミノの回転パターンと色を定義した定数配列

### ゲームループ

1. `useEffect`でドロップタイマーを管理（レベルに応じて速度調整）
2. キーボード入力は別の`useEffect`でイベントリスナー登録
3. 衝突検知、ライン消去、スコア計算は純粋関数で処理
4. 状態更新は`setState`の関数更新パターンを使用

### 注意事項

- テトリミノの形状は文字列から文字配列に変換済み（`row.split('')`）
- ボードサイズは10x20で固定（`BOARD_WIDTH`, `BOARD_HEIGHT`）
- 色はTailwindのカラーパレットを使用するが、動的スタイルで直接指定
- `'use client'`ディレクティブでクライアントサイドレンダリング