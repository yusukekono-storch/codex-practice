"""
Configuration settings for the inventory sync tool.
"""
import os
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables
env_path = Path(__file__).parent.parent / '.env'
load_dotenv(env_path)

# RMS Settings
RMS_SHOP_URL = os.getenv('RMS_SHOP_URL', '')
RMS_USER_ID = os.getenv('RMS_USER_ID', '')
RMS_PASSWORD = os.getenv('RMS_PASSWORD', '')
RMS_TOTP_SECRET = os.getenv('RMS_TOTP_SECRET', '')

# RMS URLs
RMS_LOGIN_URL = 'https://glogin.rms.rakuten.co.jp/'
RSL_REPORT_URL = os.getenv('RSL_REPORT_URL', 'https://info.rms.rakuten.co.jp/rsl/report/download/daily/6901')

# Google Sheets Settings
GOOGLE_SPREADSHEET_ID = os.getenv('GOOGLE_SPREADSHEET_ID', '1psdqUyN9iKeWACzHKtMgBfeImosZlxO2Gp6pS1-sL20')
GOOGLE_SHEET_NAME = os.getenv('GOOGLE_SHEET_NAME', 'Sheet1')
GOOGLE_CREDENTIALS_PATH = Path(__file__).parent.parent / 'credentials' / 'service_account.json'

# Download Settings
DOWNLOAD_DIR = Path(os.getenv('DOWNLOAD_DIR', '/tmp/rms_downloads'))
DOWNLOAD_DIR.mkdir(parents=True, exist_ok=True)

# Browser Settings
HEADLESS = os.getenv('HEADLESS', 'true').lower() == 'true'
USER_DATA_DIR = Path(__file__).parent.parent / 'browser_data'

# Schedule Settings
RUN_TIME = os.getenv('RUN_TIME', '07:00')

# Logging
LOG_DIR = Path(__file__).parent.parent / 'logs'
LOG_DIR.mkdir(parents=True, exist_ok=True)
