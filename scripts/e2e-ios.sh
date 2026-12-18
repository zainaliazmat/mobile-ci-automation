#!/usr/bin/env bash
# Boot an iPhone simulator, install the app, record the screen and run every Maestro flow.
# Usage: scripts/e2e-ios.sh [path/to/MobileCI.app]   (SIM_NAME="iPhone 17" to choose a device)
set -uo pipefail

APP="${1:-ios/build/Build/Products/Release-iphonesimulator/MobileCI.app}"
OUT="e2e-results/ios"
rm -rf "$OUT" && mkdir -p "$OUT"

# Newest iOS runtime first; first iPhone (or SIM_NAME) on it.
UDID=$(xcrun simctl list devices available -j | SIM_NAME="${SIM_NAME:-}" python3 -c '
import json, os, re, sys
devices = json.load(sys.stdin)["devices"]
version = lambda r: [int(n) for n in re.findall(r"\d+", r)]
want = os.environ["SIM_NAME"]
for runtime in sorted((r for r in devices if ".iOS-" in r), key=version, reverse=True):
    for d in devices[runtime]:
        if d["name"] == want or (not want and d["name"].startswith("iPhone")):
            print(d["udid"]); sys.exit()
sys.exit("No matching iPhone simulator found")
') || exit 1
echo "Using simulator $UDID"

xcrun simctl boot "$UDID" 2>/dev/null || true # already booted is fine
xcrun simctl bootstatus "$UDID" -b || exit 1
xcrun simctl install "$UDID" "$APP" || exit 1

xcrun simctl io "$UDID" recordVideo --codec=h264 --force "$OUT/recording.mp4" &
REC=$!

maestro --device "$UDID" test .maestro --format junit --output "$OUT/report.xml" --test-output-dir "$OUT/maestro"
STATUS=$?

kill -INT "$REC" 2>/dev/null
wait "$REC" 2>/dev/null

exit "$STATUS"
