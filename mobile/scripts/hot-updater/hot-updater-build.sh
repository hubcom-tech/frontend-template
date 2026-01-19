#!/usr/bin/env bash
set -e

echo ""
echo "========================================================"
echo "🚀 Hot-Updater Build Script"
echo "========================================================"
echo ""

# -----------------------------------------
# 1. Parse Arguments / Environment Variables
# -----------------------------------------

PLATFORM="$1"      # ios / android
CHANNEL="$2"       # staging / production
APP_VERSION="$3"   # e.g. 0.1.7

if [ -z "$PLATFORM" ]; then
  echo "❌ ERROR: Missing platform argument"
  echo "   Usage: ./hot-updater-build.sh ios|android"
  exit 1
fi

if [[ "$PLATFORM" != "ios" && "$PLATFORM" != "android" ]]; then
  echo "❌ ERROR: Invalid platform '$PLATFORM'"
  echo "   Allowed: ios, android"
  exit 1
fi

echo "👉 Platform: $PLATFORM"
echo "👉 Channel: $CHANNEL"
echo "👉 Version: $APP_VERSION"
echo "" 
echo "🔥 Running hot-updater deploy..."
echo ""

# -----------------------------------------
# 2. Environment Check
# -----------------------------------------

echo "🧪 Checking environment..."
echo "Node: $(node -v)"
echo "NPM:  $(npm -v)"
echo "Bun:  $(bun -v 2>/dev/null || echo 'not installed')"
echo ""

# -----------------------------------------
# 3. Verify babel.config.js exists
# -----------------------------------------

if [ ! -f "babel.config.js" ]; then
  echo "❌ ERROR: Missing babel.config.js in $(pwd)"
  exit 1
fi

echo "📄 Found babel.config.js"
echo ""

# -----------------------------------------
# 4. Verify Babel Plugin Exists
# -----------------------------------------

echo "🔍 Checking babel-plugin 'hot-updater/babel-plugin'..."
node -e "
try {
  console.log('✔ Resolved plugin at:', require.resolve('hot-updater/babel-plugin'))
} catch (e) {
  console.error('❌ Cannot resolve plugin: hot-updater/babel-plugin')
  process.exit(1)
}
"
echo ""

# -----------------------------------------
# 5. Ensure Expo Prebuild has run
# -----------------------------------------

if [ "$PLATFORM" = "ios" ]; then
  if [ ! -d "ios" ]; then
    echo "⚠️ ios folder missing → running expo prebuild"
    npx expo prebuild --clean --platform ios
  fi
fi

if [ "$PLATFORM" = "android" ]; then
  if [ ! -d "android" ]; then
    echo "⚠️ android folder missing → running expo prebuild"
    npx expo prebuild --clean --platform android
  fi
fi

echo ""

# -----------------------------------------
# 6. Run Hot-Updater bundle build
# -----------------------------------------

echo "🔥 Building Hot Update Bundle..."
bunx hot-updater deploy -p "$PLATFORM" -c "$CHANNEL" -t "$APP_VERSION"

if [ $? -ne 0 ]; then
  echo "❌ Hot-Updater build failed!"
  exit 1
fi

echo ""
echo "🎉 Hot-Updater bundle build finished!"
echo "========================================================"
echo ""

exit 0
