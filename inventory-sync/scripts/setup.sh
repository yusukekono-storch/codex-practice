#!/bin/bash
# Setup script for inventory sync tool

set -e

echo "=========================================="
echo "RMS Inventory Sync - Setup Script"
echo "=========================================="

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

cd "$PROJECT_DIR"

echo ""
echo "Step 1: Creating Python virtual environment..."
python3 -m venv venv
source venv/bin/activate

echo ""
echo "Step 2: Installing Python dependencies..."
pip install --upgrade pip
pip install -r requirements.txt

echo ""
echo "Step 3: Installing Playwright browsers..."
playwright install chromium
playwright install-deps chromium

echo ""
echo "Step 4: Creating directory structure..."
mkdir -p logs
mkdir -p credentials
mkdir -p browser_data

echo ""
echo "Step 5: Setting up environment file..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "Created .env file from template"
    echo "IMPORTANT: Please edit .env with your actual credentials"
else
    echo ".env file already exists"
fi

echo ""
echo "Step 6: Making scripts executable..."
chmod +x scripts/*.sh

echo ""
echo "=========================================="
echo "Setup complete!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Edit .env file with your RMS credentials"
echo "2. Set up Google Sheets API:"
echo "   - Create a service account in Google Cloud Console"
echo "   - Download the JSON key file"
echo "   - Save it to: credentials/service_account.json"
echo "   - Share your spreadsheet with the service account email"
echo ""
echo "3. Initial RMS login setup (saves session):"
echo "   python src/main.py --setup-login"
echo ""
echo "4. Test Google Sheets connection:"
echo "   python src/main.py --test-sheets"
echo ""
echo "5. Test full sync:"
echo "   python src/main.py --run-once --debug"
echo ""
echo "6. Start scheduler (runs at 7:00 AM daily):"
echo "   python src/main.py"
echo ""
