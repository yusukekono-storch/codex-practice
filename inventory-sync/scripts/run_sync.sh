#!/bin/bash
# Shell script wrapper for running inventory sync
# This script handles environment setup and virtual environment activation

# Script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

# Change to project directory
cd "$PROJECT_DIR"

# Load environment variables
if [ -f "$PROJECT_DIR/.env" ]; then
    export $(grep -v '^#' "$PROJECT_DIR/.env" | xargs)
fi

# Activate virtual environment
if [ -f "$PROJECT_DIR/venv/bin/activate" ]; then
    source "$PROJECT_DIR/venv/bin/activate"
fi

# Set display for headless Chrome (if running on server without display)
export DISPLAY=:99

# Run the sync
echo "$(date '+%Y-%m-%d %H:%M:%S') - Starting inventory sync..."
python src/main.py --run-once
EXIT_CODE=$?

echo "$(date '+%Y-%m-%d %H:%M:%S') - Sync completed with exit code: $EXIT_CODE"
exit $EXIT_CODE
