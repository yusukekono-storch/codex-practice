"""
RMS (Rakuten Merchant Server) client for automated login and CSV download.
Handles two-factor authentication using TOTP or saved session.
"""
import time
import glob
from pathlib import Path
from typing import Optional

import pyotp
from playwright.sync_api import sync_playwright, Browser, Page, BrowserContext
from loguru import logger

import sys
sys.path.insert(0, str(Path(__file__).parent.parent))
from config import settings


class RMSClient:
    """Client for interacting with RMS (Rakuten Merchant Server)."""

    def __init__(self):
        self.browser: Optional[Browser] = None
        self.context: Optional[BrowserContext] = None
        self.page: Optional[Page] = None
        self.playwright = None

    def __enter__(self):
        self.start()
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        self.close()

    def start(self):
        """Start the browser instance."""
        self.playwright = sync_playwright().start()

        # Ensure user data directory exists
        settings.USER_DATA_DIR.mkdir(parents=True, exist_ok=True)

        # Launch browser with persistent context to maintain login session
        self.context = self.playwright.chromium.launch_persistent_context(
            user_data_dir=str(settings.USER_DATA_DIR),
            headless=settings.HEADLESS,
            accept_downloads=True,
            downloads_path=str(settings.DOWNLOAD_DIR),
            locale='ja-JP',
            timezone_id='Asia/Tokyo',
        )

        self.page = self.context.new_page()
        logger.info("Browser started successfully")

    def close(self):
        """Close browser and cleanup resources."""
        if self.context:
            self.context.close()
        if self.playwright:
            self.playwright.stop()
        logger.info("Browser closed")

    def _generate_totp(self) -> str:
        """Generate TOTP code for 2FA."""
        if not settings.RMS_TOTP_SECRET:
            raise ValueError("RMS_TOTP_SECRET is not configured")
        totp = pyotp.TOTP(settings.RMS_TOTP_SECRET)
        return totp.now()

    def _is_logged_in(self) -> bool:
        """Check if already logged into RMS."""
        try:
            # Navigate to a page that requires login
            self.page.goto(settings.RSL_REPORT_URL, timeout=30000)
            self.page.wait_for_load_state('networkidle', timeout=10000)

            current_url = self.page.url
            # If redirected to login page, not logged in
            if 'glogin' in current_url or 'login' in current_url.lower():
                logger.info("Not logged in - redirected to login page")
                return False

            # Check if we can see the report page content
            if 'rsl/report' in current_url or 'info.rms.rakuten.co.jp' in current_url:
                logger.info("Already logged in")
                return True

            return False
        except Exception as e:
            logger.warning(f"Error checking login status: {e}")
            return False

    def login(self) -> bool:
        """
        Login to RMS with 2-factor authentication.

        Returns:
            bool: True if login successful, False otherwise
        """
        # Check if already logged in
        if self._is_logged_in():
            return True

        logger.info("Starting RMS login process...")

        try:
            # Navigate to login page
            self.page.goto(settings.RMS_LOGIN_URL, timeout=30000)
            self.page.wait_for_load_state('networkidle')

            # Step 1: Enter shop URL
            logger.info("Step 1: Entering shop URL...")
            shop_url_input = self.page.wait_for_selector(
                'input[name="login_shop_url"], input[id="login_shop_url"], input[placeholder*="ショップURL"]',
                timeout=10000
            )
            if shop_url_input:
                shop_url_input.fill(settings.RMS_SHOP_URL)

            # Enter user ID
            user_id_input = self.page.wait_for_selector(
                'input[name="login_user_id"], input[id="login_user_id"], input[name="user_id"]',
                timeout=5000
            )
            if user_id_input:
                user_id_input.fill(settings.RMS_USER_ID)

            # Enter password
            password_input = self.page.wait_for_selector(
                'input[name="login_user_passwd"], input[id="login_user_passwd"], input[type="password"]',
                timeout=5000
            )
            if password_input:
                password_input.fill(settings.RMS_PASSWORD)

            # Click login button
            login_button = self.page.wait_for_selector(
                'input[type="submit"], button[type="submit"], input[value*="ログイン"], button:has-text("ログイン")',
                timeout=5000
            )
            if login_button:
                login_button.click()

            self.page.wait_for_load_state('networkidle')
            time.sleep(2)  # Wait for any redirects

            # Step 2: Handle 2FA if required
            logger.info("Step 2: Checking for 2FA...")

            # Check if 2FA page is shown
            totp_input = self.page.query_selector(
                'input[name="totp"], input[name="otp"], input[name="verification_code"], '
                'input[placeholder*="認証コード"], input[placeholder*="ワンタイム"]'
            )

            if totp_input:
                logger.info("2FA required - entering TOTP code...")
                totp_code = self._generate_totp()
                totp_input.fill(totp_code)

                # Submit 2FA
                submit_button = self.page.query_selector(
                    'input[type="submit"], button[type="submit"], button:has-text("認証"), button:has-text("確認")'
                )
                if submit_button:
                    submit_button.click()

                self.page.wait_for_load_state('networkidle')
                time.sleep(2)

            # Verify login success
            current_url = self.page.url
            if 'glogin' not in current_url and 'login' not in current_url.lower():
                logger.info("Login successful!")
                return True
            else:
                logger.error("Login failed - still on login page")
                # Take screenshot for debugging
                self.page.screenshot(path=str(settings.LOG_DIR / 'login_failed.png'))
                return False

        except Exception as e:
            logger.error(f"Login error: {e}")
            try:
                self.page.screenshot(path=str(settings.LOG_DIR / 'login_error.png'))
            except:
                pass
            return False

    def download_aging_report(self) -> Optional[Path]:
        """
        Download the latest inventory aging report CSV.

        Returns:
            Path: Path to downloaded CSV file, or None if failed
        """
        logger.info("Navigating to RSL report page...")

        try:
            # Navigate to the report page
            self.page.goto(settings.RSL_REPORT_URL, timeout=30000)
            self.page.wait_for_load_state('networkidle')
            time.sleep(3)  # Wait for page to fully load

            # Take screenshot for debugging
            self.page.screenshot(path=str(settings.LOG_DIR / 'report_page.png'))

            # Look for the latest date's CSV download link
            # The page typically shows a list of dates with download links

            # Try different selector patterns for download link
            download_selectors = [
                'a[href*=".csv"]',
                'a[href*="download"]',
                'a:has-text("ダウンロード")',
                'a:has-text("CSV")',
                'button:has-text("ダウンロード")',
                'input[value*="ダウンロード"]',
                # Look for links in a table (first row usually has latest)
                'table tr:first-child a',
                'table tbody tr:first-child a',
                '.download-link',
                '[data-action="download"]',
            ]

            download_element = None
            for selector in download_selectors:
                try:
                    elements = self.page.query_selector_all(selector)
                    if elements:
                        # Get the first (latest) download link
                        download_element = elements[0]
                        logger.info(f"Found download element with selector: {selector}")
                        break
                except:
                    continue

            if not download_element:
                # If no direct download link, try to find and click on the latest date entry
                logger.info("Looking for date entries...")
                date_entries = self.page.query_selector_all('tr, li, .report-item')
                if date_entries:
                    # Click on the first entry (usually latest)
                    date_entries[0].click()
                    self.page.wait_for_load_state('networkidle')
                    time.sleep(2)

                    # Now look for download button again
                    for selector in download_selectors:
                        download_element = self.page.query_selector(selector)
                        if download_element:
                            break

            if not download_element:
                logger.error("Could not find download link")
                self.page.screenshot(path=str(settings.LOG_DIR / 'no_download_link.png'))
                return None

            # Setup download handler
            with self.page.expect_download(timeout=60000) as download_info:
                download_element.click()

            download = download_info.value

            # Save the file
            timestamp = time.strftime('%Y%m%d_%H%M%S')
            filename = f"aging_report_{timestamp}.csv"
            save_path = settings.DOWNLOAD_DIR / filename
            download.save_as(str(save_path))

            logger.info(f"CSV downloaded successfully: {save_path}")
            return save_path

        except Exception as e:
            logger.error(f"Error downloading report: {e}")
            try:
                self.page.screenshot(path=str(settings.LOG_DIR / 'download_error.png'))
            except:
                pass
            return None

    def get_latest_csv(self) -> Optional[Path]:
        """
        Get the most recently downloaded CSV file.

        Returns:
            Path: Path to the latest CSV file, or None if not found
        """
        csv_files = list(settings.DOWNLOAD_DIR.glob('aging_report_*.csv'))
        if not csv_files:
            return None
        return max(csv_files, key=lambda p: p.stat().st_mtime)


def manual_login_setup():
    """
    Interactive function to help set up login session manually.
    Run this once to save login cookies/session for automated runs.
    """
    print("=" * 60)
    print("RMS Manual Login Setup")
    print("=" * 60)
    print("\nThis will open a browser window for you to log in manually.")
    print("After logging in, the session will be saved for automated runs.\n")

    # Temporarily disable headless mode
    original_headless = settings.HEADLESS
    settings.HEADLESS = False

    with RMSClient() as client:
        client.page.goto(settings.RMS_LOGIN_URL)

        print("Please log in to RMS in the browser window.")
        print("After successful login, press Enter here to save the session...")
        input()

        # Check if login was successful
        current_url = client.page.url
        if 'glogin' not in current_url and 'login' not in current_url.lower():
            print("\nLogin session saved successfully!")
            print("You can now run the automated sync.")
        else:
            print("\nWarning: Still on login page. Session may not be saved properly.")

    settings.HEADLESS = original_headless


if __name__ == '__main__':
    # Run manual login setup
    manual_login_setup()
