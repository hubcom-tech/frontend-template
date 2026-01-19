#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../" && pwd)"

WORKSPACE_PATH="${WORKSPACE_PATH:-$ROOT_DIR/ios/<APP_NAME>.xcworkspace}"
SCHEME="${SCHEME:-<APP_NAME>}"
CONFIGURATION="${CONFIGURATION:-Release}"
ARCHIVE_PATH="${ARCHIVE_PATH:-$ROOT_DIR/ios/build/<APP_NAME>.xcarchive}"
DEVELOPMENT_TEAM="${DEVELOPMENT_TEAM:-<TEAM_ID>}"
DESTINATION="${DESTINATION:-generic/platform=iOS}"

export NODE_BINARY="${NODE_BINARY:-$(command -v node || which node || echo node)}"

echo "🔍 Environment check:"
echo "   ROOT_DIR: $ROOT_DIR"
echo "   WORKSPACE_PATH: $WORKSPACE_PATH"
echo "   NODE_BINARY: $NODE_BINARY"
echo "   Node version: $($NODE_BINARY --version 2>/dev/null || echo 'not found')"

# Verify critical paths exist
if [ ! -f "$ROOT_DIR/package.json" ]; then
  echo "❌ ERROR: package.json not found at $ROOT_DIR"
  exit 1
fi

if [ ! -d "$ROOT_DIR/node_modules" ]; then
  echo "❌ ERROR: node_modules not found at $ROOT_DIR"
  exit 1
fi

echo "✅ Project structure verified"

# Test that node can resolve required packages
echo "🧪 Testing node module resolution:"
"$NODE_BINARY" -e "console.log('✅ Node works:', process.version)" || { echo "❌ Node execution failed"; exit 1; }
"$NODE_BINARY" -e "require.resolve('expo/package.json')" && echo "✅ expo found" || echo "⚠️  expo not found"
"$NODE_BINARY" -e "require.resolve('@expo/cli')" && echo "✅ @expo/cli found" || echo "⚠️  @expo/cli not found"

# Check .xcode.env files
echo "📋 Checking .xcode.env files:"
if [ -f "$ROOT_DIR/ios/.xcode.env" ]; then
  echo "✅ ios/.xcode.env exists"
else
  echo "⚠️  ios/.xcode.env missing"
fi

if [ -f "$ROOT_DIR/ios/.xcode.env.local" ]; then
  echo "✅ ios/.xcode.env.local exists"
  cat "$ROOT_DIR/ios/.xcode.env.local"
else
  echo "⚠️  ios/.xcode.env.local missing"
fi

mkdir -p "$(dirname "$ARCHIVE_PATH")"

echo "🏗️  Building archive at $ARCHIVE_PATH"
echo "   Running from: $(pwd)"

# Change to ROOT_DIR to ensure relative paths work
cd "$ROOT_DIR" || { echo "❌ Failed to cd to $ROOT_DIR"; exit 1; }
echo "   Now in: $(pwd)"

xcodebuild \
  -workspace "$WORKSPACE_PATH" \
  -scheme "$SCHEME" \
  -configuration "$CONFIGURATION" \
  -archivePath "$ARCHIVE_PATH" \
  -allowProvisioningUpdates \
  -destination "$DESTINATION" \
  CODE_SIGN_STYLE=Automatic \
  DEVELOPMENT_TEAM="$DEVELOPMENT_TEAM" \
  NODE_BINARY="$NODE_BINARY" \
  clean archive 2>&1 | tee "$ROOT_DIR/ios-build.log"

BUILD_EXIT_CODE=${PIPESTATUS[0]}

if [ $BUILD_EXIT_CODE -eq 0 ]; then
  echo "✅ Archive created at $ARCHIVE_PATH"
else
  echo "❌ Build failed with exit code $BUILD_EXIT_CODE"
  echo "Last 50 lines of build log:"
  tail -50 "$ROOT_DIR/ios-build.log"
  exit $BUILD_EXIT_CODE
fi