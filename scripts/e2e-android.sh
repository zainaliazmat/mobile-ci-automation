#!/usr/bin/env bash
# Install the release APK on the running emulator, record the screen and run every Maestro flow.
# Usage: scripts/e2e-android.sh [path/to/app.apk]
set -uo pipefail

APK="${1:-android/app/build/outputs/apk/release/app-release.apk}"
OUT="e2e-results/android"
rm -rf "$OUT" && mkdir -p "$OUT"

adb install -r "$APK" || exit 1

adb shell screenrecord --time-limit 180 /sdcard/e2e.mp4 &
REC=$!

maestro test .maestro --format junit --output "$OUT/report.xml" --test-output-dir "$OUT/maestro"
STATUS=$?

adb shell pkill -INT screenrecord || true
wait "$REC" 2>/dev/null
sleep 2 # let the device finish writing the mp4
adb pull /sdcard/e2e.mp4 "$OUT/recording.mp4" || true

exit "$STATUS"
