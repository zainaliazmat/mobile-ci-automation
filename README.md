# MobileCI

A small React Native app whose UI is tested automatically on an **Android emulator** and an **iOS simulator** by GitHub Actions on every push to `main` and every pull request.

## What the pipeline does

```
push / pull request
        │
        ▼
 checks (Ubuntu): Prettier · ESLint · TypeScript · Jest
        │ (only if green)
        ├──────────────────────────────┐
        ▼                              ▼
 Android (Ubuntu + KVM)          iOS (macOS 15)
 build release APK               build Release .app for simulator
 boot emulator (cached AVD)      boot newest iPhone simulator
 run Maestro flows               run Maestro flows
        │                              │
        └──────── results ─────────────┘
  JUnit summary on the run · screenshots · screen recording (artifacts, 14 days)
```

- Both device jobs run in parallel on free GitHub-hosted runners (free for public repos).
- A newer push cancels the older run on the same branch.
- Every third-party action is pinned to a commit SHA.

## The app

| Screen             | What the tests check                                                                 |
| ------------------ | ------------------------------------------------------------------------------------ |
| Login              | Empty email, invalid email, wrong password errors; demo login works                  |
| Sign up            | Mismatched passwords and an existing email are rejected; a new account can log in    |
| Home list → Detail | List shows, tapping an item opens its detail, Back returns, Log out returns to Login |

Demo account (test-only): `demo@mobileci.test` / `demo1234`. Accounts made on Sign up are kept in app memory only and disappear when the app closes (demo, no backend).

## Tests

- **Unit (Jest):** `__tests__/` — login and signup validation rules and the first screen.
- **UI (Maestro):** `.maestro/*.yaml` — the same flows run on Android and iOS. Elements are found by `testID`.

## Run it locally

```bash
npm ci
npm test
```

iOS (needs Xcode, CocoaPods, [Maestro](https://docs.maestro.dev)):

```bash
cd ios && bundle install && bundle exec pod install && cd ..
xcodebuild -workspace ios/MobileCI.xcworkspace -scheme MobileCI -configuration Release -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' -derivedDataPath ios/build CODE_SIGNING_ALLOWED=NO build
scripts/e2e-ios.sh
```

Android (start an emulator first):

```bash
(cd android && ./gradlew assembleRelease)
scripts/e2e-android.sh
```

Results land in `e2e-results/<platform>/`: `report.xml`, screenshots and `recording.mp4`.

## Adding a test

1. Give the element a `testID` in the screen.
2. Add or extend a flow in `.maestro/` (`tapOn: { id: ... }`, `assertVisible: ...`).
3. Run it locally with `maestro test .maestro/<flow>.yaml`, then push.
