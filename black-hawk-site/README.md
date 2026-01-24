# Black Hawk - ブランドサイト

オーストラリアのプレミアムドッグフード「Black Hawk」の日本向けブランドサイトです。

## 技術スタック

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**

## 主要ページ

1. **トップページ** (`/`)
   - ヒーローセクション
   - ブランドの特徴紹介
   - 製品ハイライト
   - CTA（Call to Action）

2. **ブランドストーリー** (`/story`)
   - ブランドの歴史
   - 企業理念と価値観
   - オーストラリアの恵み
   - タイムライン

3. **製品ラインナップ** (`/products`)
   - 製品カタログ
   - カテゴリー別フィルター
   - 詳細な製品情報
   - 栄養成分表示

## デザインコンセプト

- **カラーパレット**: オーストラリアの自然を感じるアースカラー
  - グリーン系: 自然、健康、信頼
  - ベージュ系: 温かみ、親しみやすさ
  - ブラウン系: 大地、安定感、プレミアム感

- **レイアウト**: モダンで洗練されたデザイン
  - レスポンシブ対応（モバイル、タブレット、デスクトップ）
  - スムーススクロール
  - ホバーエフェクト

## セットアップ

### 前提条件

- Node.js 18以上

### インストール

```bash
# 依存関係のインストール
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてサイトを確認できます。

### ビルド

```bash
# 本番用ビルド
npm run build

# ビルドしたサイトの起動
npm start
```

## プロジェクト構造

```
black-hawk-site/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # ルートレイアウト
│   ├── page.tsx           # トップページ
│   ├── globals.css        # グローバルスタイル
│   ├── story/             # ブランドストーリーページ
│   │   └── page.tsx
│   └── products/          # 製品ラインナップページ
│       └── page.tsx
├── components/            # 再利用可能なコンポーネント
│   ├── Header.tsx        # ヘッダーナビゲーション
│   └── Footer.tsx        # フッター
├── public/               # 静的ファイル
│   └── images/          # 画像ファイル
├── tailwind.config.ts   # Tailwind CSS設定
├── tsconfig.json        # TypeScript設定
└── next.config.ts       # Next.js設定
```

## カスタマイズ

### カラーテーマの変更

`tailwind.config.ts` で定義されているカスタムカラーを編集できます:

- `earth-green`: グリーン系カラー
- `earth-beige`: ベージュ系カラー
- `earth-brown`: ブラウン系カラー

### グローバルスタイル

`app/globals.css` でサイト全体のスタイルをカスタマイズできます。

## ライセンス

このプロジェクトは Black Hawk ブランドサイトのデモンストレーションです。
