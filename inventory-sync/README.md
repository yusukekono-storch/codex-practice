# RMS在庫エイジングレポート自動同期ツール

毎朝7時に楽天RMS/RSLから在庫エイジングレポートをダウンロードし、Google Spreadsheetに自動同期するツールです。

## 機能

- RMSへの自動ログイン（2段階認証対応）
- RSL在庫エイジングレポートCSVの自動ダウンロード
- CSVのA列（SKU）をGoogle Spreadsheetに自動上書き
- 毎朝7時の定期実行（cron/systemd対応）
- ログ出力とエラー通知

## ディレクトリ構造

```
inventory-sync/
├── config/
│   ├── __init__.py
│   └── settings.py          # 設定ファイル
├── src/
│   ├── __init__.py
│   ├── main.py              # メインスクリプト
│   ├── rms_client.py        # RMSログイン・ダウンロード
│   └── google_sheets.py     # Google Sheets連携
├── credentials/
│   └── service_account.json # Google APIキー（要設置）
├── scripts/
│   ├── setup.sh             # セットアップスクリプト
│   └── run_sync.sh          # 実行スクリプト
├── systemd/                 # systemdサービス設定
├── cron/                    # cronジョブ設定
├── logs/                    # ログ出力先
├── browser_data/            # ブラウザセッション保存
├── .env.example             # 環境変数テンプレート
├── .env                     # 環境変数（要作成）
├── requirements.txt         # Python依存関係
└── README.md
```

## セットアップ

### 1. 基本セットアップ

```bash
# リポジトリをクローン後、ディレクトリに移動
cd inventory-sync

# セットアップスクリプトを実行
chmod +x scripts/setup.sh
./scripts/setup.sh
```

または手動でセットアップ:

```bash
# Python仮想環境を作成
python3 -m venv venv
source venv/bin/activate

# 依存関係をインストール
pip install -r requirements.txt

# Playwrightブラウザをインストール
playwright install chromium
playwright install-deps chromium

# ディレクトリ作成
mkdir -p logs credentials browser_data
```

### 2. 環境変数の設定

`.env.example` をコピーして `.env` を作成し、実際の値を設定:

```bash
cp .env.example .env
nano .env  # または好みのエディタで編集
```

設定項目:

```env
# RMSログイン情報
RMS_SHOP_URL=your_shop_url      # 例: myshop
RMS_USER_ID=your_user_id
RMS_PASSWORD=your_password

# 2段階認証（TOTP）シークレット
# RMSで認証アプリを設定する際に表示されるシークレットキー
RMS_TOTP_SECRET=your_totp_secret_key

# Google Spreadsheet設定
GOOGLE_SPREADSHEET_ID=1psdqUyN9iKeWACzHKtMgBfeImosZlxO2Gp6pS1-sL20
GOOGLE_SHEET_NAME=Sheet1

# その他
HEADLESS=true     # 本番環境ではtrue、デバッグ時はfalse
RUN_TIME=07:00    # 実行時刻
```

### 3. Google Sheets API の設定

#### 3.1 Google Cloud Console でサービスアカウントを作成

1. [Google Cloud Console](https://console.cloud.google.com/) にアクセス
2. プロジェクトを作成（または既存のプロジェクトを選択）
3. 「APIとサービス」→「ライブラリ」から以下を有効化:
   - Google Sheets API
   - Google Drive API
4. 「APIとサービス」→「認証情報」→「認証情報を作成」→「サービスアカウント」
5. サービスアカウント名を入力して作成
6. 作成したサービスアカウントの「鍵」タブから「鍵を追加」→「新しい鍵を作成」→「JSON」
7. ダウンロードしたJSONファイルを `credentials/service_account.json` として保存

#### 3.2 スプレッドシートにアクセス権を付与

1. サービスアカウントのメールアドレスをコピー（例: `xxxxx@project-id.iam.gserviceaccount.com`）
2. Google Spreadsheet を開く
3. 「共有」ボタンをクリック
4. サービスアカウントのメールアドレスを追加（編集者権限）

### 4. RMS 2段階認証の設定

#### 方法A: TOTPシークレットを使用（推奨）

RMSで認証アプリ（Google Authenticator等）を設定する際に表示されるシークレットキーを `.env` の `RMS_TOTP_SECRET` に設定します。

#### 方法B: 手動ログインでセッション保存

TOTPシークレットが取得できない場合は、手動でログインしてセッションを保存:

```bash
source venv/bin/activate
python src/main.py --setup-login
```

ブラウザが開くので、手動でRMSにログインしてください。ログイン完了後、Enterキーを押すとセッションが保存されます。

**注意**: セッションは一定期間で期限切れになるため、定期的に再ログインが必要な場合があります。

## 使い方

### テスト実行

```bash
source venv/bin/activate

# Google Sheets接続テスト
python src/main.py --test-sheets

# 1回だけ実行（デバッグモード - ブラウザ表示）
python src/main.py --run-once --debug

# 1回だけ実行（本番モード - ヘッドレス）
python src/main.py --run-once
```

### スケジューラー起動

```bash
# フォアグラウンドで起動（テスト用）
python src/main.py

# バックグラウンドで起動
nohup python src/main.py > /dev/null 2>&1 &
```

### cron で定期実行

```bash
# crontab を編集
crontab -e

# 以下を追加（パスは適宜変更）
0 7 * * * cd /path/to/inventory-sync && /path/to/venv/bin/python src/main.py --run-once >> logs/cron.log 2>&1
```

### systemd で定期実行

```bash
# サービスファイルをコピー（パスを適宜編集）
sudo cp systemd/inventory-sync.timer /etc/systemd/system/
sudo cp systemd/inventory-sync-oneshot.service /etc/systemd/system/

# systemd を再読み込み
sudo systemctl daemon-reload

# タイマーを有効化・起動
sudo systemctl enable inventory-sync.timer
sudo systemctl start inventory-sync.timer

# 状態確認
sudo systemctl list-timers | grep inventory
```

## トラブルシューティング

### ログの確認

```bash
# 最新のログを確認
tail -f logs/inventory_sync_*.log

# エラー時のスクリーンショット確認
ls -la logs/*.png
```

### よくある問題

#### 1. RMSログインに失敗する

- `.env` のRMS認証情報を確認
- `--setup-login` で手動ログインを試す
- `logs/login_failed.png` スクリーンショットを確認

#### 2. CSVダウンロードに失敗する

- RMSセッションが期限切れの可能性 → `--setup-login` で再ログイン
- `logs/report_page.png` でページ状態を確認

#### 3. Google Sheets更新に失敗する

- `credentials/service_account.json` が存在するか確認
- スプレッドシートにサービスアカウントのアクセス権があるか確認
- `--test-sheets` でテスト

#### 4. Playwrightエラー

```bash
# ブラウザを再インストール
playwright install chromium
playwright install-deps chromium
```

## セキュリティに関する注意

- `.env` ファイルには認証情報が含まれるため、絶対にGitにコミットしないでください
- `credentials/` フォルダのサービスアカウントキーも同様です
- `browser_data/` にはログインセッションが保存されます

## ライセンス

Private use only.
