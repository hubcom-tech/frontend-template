#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"

ARCHIVE_PATH="${ARCHIVE_PATH:-$ROOT_DIR/ios/build/<APP_NAME>.xcarchive}"
EXPORT_PATH="${EXPORT_PATH:-$ROOT_DIR/ios/build/ios}"
EXPORT_OPTIONS_PLIST="${EXPORT_OPTIONS_PLIST:-$ROOT_DIR/ios-export/ExportOptions.plist}"

if [[ ! -d "$ARCHIVE_PATH" ]]; then
  echo "❌ Archive not found at $ARCHIVE_PATH"
  echo "Set ARCHIVE_PATH to the location of your .xcarchive bundle and retry."
  exit 1
fi

rm -rf "$EXPORT_PATH"
mkdir -p "$EXPORT_PATH"

echo "📦 Exporting archive $ARCHIVE_PATH"

xcodebuild -exportArchive \
  -archivePath "$ARCHIVE_PATH" \
  -exportPath "$EXPORT_PATH" \
  -allowProvisioningUpdates \
  -exportOptionsPlist "$EXPORT_OPTIONS_PLIST"

echo "✅ Export finished. Contents:"
ls -al "$EXPORT_PATH"