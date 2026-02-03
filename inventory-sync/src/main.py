"""
Main script for inventory sync automation.
Downloads aging report from RMS and updates Google Spreadsheet.
"""
import sys
import time
import argparse
from pathlib import Path
from datetime import datetime

import schedule
from loguru import logger

# Add parent directory to path for imports
sys.path.insert(0, str(Path(__file__).parent.parent))

from config import settings
from src.rms_client import RMSClient, manual_login_setup
from src.google_sheets import GoogleSheetsClient


def setup_logging():
    """Configure logging with loguru."""
    log_file = settings.LOG_DIR / 'inventory_sync_{time:YYYY-MM-DD}.log'

    # Remove default handler and add custom one
    logger.remove()
    logger.add(
        sys.stderr,
        format="<green>{time:YYYY-MM-DD HH:mm:ss}</green> | <level>{level: <8}</level> | <cyan>{message}</cyan>",
        level="INFO"
    )
    logger.add(
        str(log_file),
        format="{time:YYYY-MM-DD HH:mm:ss} | {level: <8} | {message}",
        rotation="1 day",
        retention="30 days",
        level="DEBUG"
    )


def run_sync() -> bool:
    """
    Main sync function that downloads CSV and updates spreadsheet.

    Returns:
        bool: True if sync successful, False otherwise
    """
    logger.info("=" * 60)
    logger.info(f"Starting inventory sync at {datetime.now()}")
    logger.info("=" * 60)

    csv_path = None

    try:
        # Step 1: Login to RMS and download CSV
        logger.info("Step 1: Connecting to RMS...")

        with RMSClient() as rms:
            # Login
            if not rms.login():
                logger.error("Failed to login to RMS")
                return False

            # Download the aging report
            logger.info("Downloading aging report CSV...")
            csv_path = rms.download_aging_report()

            if not csv_path or not csv_path.exists():
                logger.error("Failed to download aging report")
                return False

            logger.info(f"CSV downloaded: {csv_path}")

        # Step 2: Update Google Spreadsheet
        logger.info("Step 2: Updating Google Spreadsheet...")

        with GoogleSheetsClient() as sheets:
            num_skus = sheets.update_from_csv(csv_path)
            logger.info(f"Updated {num_skus} SKUs in spreadsheet")

        logger.info("=" * 60)
        logger.info("Inventory sync completed successfully!")
        logger.info("=" * 60)

        return True

    except Exception as e:
        logger.error(f"Sync failed with error: {e}")
        logger.exception("Full traceback:")
        return False


def run_scheduler():
    """Run the sync job on a schedule."""
    logger.info(f"Scheduler started. Job will run daily at {settings.RUN_TIME}")

    # Schedule the job
    schedule.every().day.at(settings.RUN_TIME).do(run_sync)

    # Also run immediately on start (optional - comment out if not needed)
    # logger.info("Running initial sync...")
    # run_sync()

    logger.info("Waiting for scheduled time...")

    while True:
        schedule.run_pending()
        time.sleep(60)  # Check every minute


def main():
    """Main entry point with CLI argument parsing."""
    parser = argparse.ArgumentParser(
        description='RMS Inventory Sync Tool - Syncs aging report to Google Sheets'
    )

    parser.add_argument(
        '--run-once',
        action='store_true',
        help='Run sync once and exit (do not start scheduler)'
    )

    parser.add_argument(
        '--setup-login',
        action='store_true',
        help='Interactive setup for RMS login (run once to save session)'
    )

    parser.add_argument(
        '--test-sheets',
        action='store_true',
        help='Test Google Sheets connection'
    )

    parser.add_argument(
        '--debug',
        action='store_true',
        help='Enable debug mode (non-headless browser)'
    )

    args = parser.parse_args()

    # Setup logging
    setup_logging()

    # Debug mode
    if args.debug:
        settings.HEADLESS = False
        logger.info("Debug mode enabled - browser will be visible")

    # Handle different modes
    if args.setup_login:
        logger.info("Starting RMS login setup...")
        manual_login_setup()
        return

    if args.test_sheets:
        logger.info("Testing Google Sheets connection...")
        from src.google_sheets import test_connection
        test_connection()
        return

    if args.run_once:
        logger.info("Running sync once...")
        success = run_sync()
        sys.exit(0 if success else 1)

    # Default: run scheduler
    try:
        run_scheduler()
    except KeyboardInterrupt:
        logger.info("Scheduler stopped by user")


if __name__ == '__main__':
    main()
