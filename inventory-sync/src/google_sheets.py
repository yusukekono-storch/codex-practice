"""
Google Sheets integration module for updating spreadsheet data.
Uses service account authentication for automated access.
"""
import csv
from pathlib import Path
from typing import List, Optional

import gspread
from google.oauth2.service_account import Credentials
from loguru import logger

import sys
sys.path.insert(0, str(Path(__file__).parent.parent))
from config import settings


# Google Sheets API scopes
SCOPES = [
    'https://www.googleapis.com/auth/spreadsheets',
    'https://www.googleapis.com/auth/drive',
]


class GoogleSheetsClient:
    """Client for interacting with Google Sheets."""

    def __init__(self):
        self.client: Optional[gspread.Client] = None
        self.spreadsheet: Optional[gspread.Spreadsheet] = None
        self.worksheet: Optional[gspread.Worksheet] = None

    def __enter__(self):
        self.connect()
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        pass  # No explicit cleanup needed

    def connect(self):
        """Connect to Google Sheets using service account credentials."""
        credentials_path = settings.GOOGLE_CREDENTIALS_PATH

        if not credentials_path.exists():
            raise FileNotFoundError(
                f"Google credentials file not found at: {credentials_path}\n"
                "Please download your service account JSON file from Google Cloud Console "
                "and save it to the credentials folder."
            )

        logger.info(f"Authenticating with Google Sheets using: {credentials_path}")

        credentials = Credentials.from_service_account_file(
            str(credentials_path),
            scopes=SCOPES
        )

        self.client = gspread.authorize(credentials)

        # Open the spreadsheet
        try:
            self.spreadsheet = self.client.open_by_key(settings.GOOGLE_SPREADSHEET_ID)
            logger.info(f"Connected to spreadsheet: {self.spreadsheet.title}")
        except gspread.SpreadsheetNotFound:
            raise ValueError(
                f"Spreadsheet not found with ID: {settings.GOOGLE_SPREADSHEET_ID}\n"
                "Make sure the spreadsheet exists and the service account has access."
            )

        # Get the worksheet
        try:
            self.worksheet = self.spreadsheet.worksheet(settings.GOOGLE_SHEET_NAME)
            logger.info(f"Using worksheet: {settings.GOOGLE_SHEET_NAME}")
        except gspread.WorksheetNotFound:
            # Use the first sheet if specified sheet not found
            self.worksheet = self.spreadsheet.sheet1
            logger.warning(
                f"Worksheet '{settings.GOOGLE_SHEET_NAME}' not found, using first sheet"
            )

    def read_csv_column_a(self, csv_path: Path) -> List[str]:
        """
        Read column A (SKU) from a CSV file.

        Args:
            csv_path: Path to the CSV file

        Returns:
            List of SKU values from column A
        """
        skus = []

        # Try different encodings (Japanese CSVs often use Shift-JIS)
        encodings = ['utf-8', 'shift_jis', 'cp932', 'utf-8-sig']

        for encoding in encodings:
            try:
                with open(csv_path, 'r', encoding=encoding) as f:
                    reader = csv.reader(f)
                    for row in reader:
                        if row:  # Skip empty rows
                            skus.append(row[0])  # Column A is index 0
                logger.info(f"CSV read successfully with encoding: {encoding}")
                break
            except UnicodeDecodeError:
                continue
            except Exception as e:
                logger.warning(f"Error reading CSV with {encoding}: {e}")
                continue

        if not skus:
            raise ValueError(f"Could not read CSV file: {csv_path}")

        logger.info(f"Read {len(skus)} SKUs from CSV")
        return skus

    def update_column_a(self, values: List[str], include_header: bool = True):
        """
        Update column A of the spreadsheet with new values.

        Args:
            values: List of values to write to column A
            include_header: If True, assumes first value is header
        """
        if not self.worksheet:
            raise RuntimeError("Not connected to worksheet. Call connect() first.")

        logger.info(f"Updating column A with {len(values)} values...")

        # Clear existing column A data
        # Get the current number of rows to clear
        current_data = self.worksheet.col_values(1)  # Column A
        if current_data:
            # Clear the range
            clear_range = f'A1:A{max(len(current_data), len(values))}'
            self.worksheet.batch_clear([clear_range])
            logger.info(f"Cleared existing data in {clear_range}")

        # Prepare data for batch update (each value needs to be in a list)
        cells = [[value] for value in values]

        # Update column A starting from A1
        self.worksheet.update(
            range_name='A1',
            values=cells,
            value_input_option='RAW'
        )

        logger.info(f"Successfully updated {len(values)} rows in column A")

    def update_from_csv(self, csv_path: Path) -> int:
        """
        Read SKUs from CSV and update spreadsheet column A.

        Args:
            csv_path: Path to the CSV file

        Returns:
            Number of SKUs updated
        """
        # Read SKUs from CSV
        skus = self.read_csv_column_a(csv_path)

        # Update spreadsheet
        self.update_column_a(skus)

        return len(skus)


def test_connection():
    """Test Google Sheets connection."""
    print("Testing Google Sheets connection...")

    try:
        with GoogleSheetsClient() as client:
            # Read current data
            current_data = client.worksheet.col_values(1)[:5]
            print(f"Current first 5 values in column A: {current_data}")

            print("\nConnection test successful!")
            print(f"Spreadsheet: {client.spreadsheet.title}")
            print(f"Worksheet: {client.worksheet.title}")

    except FileNotFoundError as e:
        print(f"\nError: {e}")
        print("\nSetup instructions:")
        print("1. Go to Google Cloud Console")
        print("2. Create a service account")
        print("3. Download the JSON key file")
        print("4. Save it to: inventory-sync/credentials/service_account.json")
        print("5. Share the spreadsheet with the service account email")

    except Exception as e:
        print(f"\nError: {e}")


if __name__ == '__main__':
    test_connection()
