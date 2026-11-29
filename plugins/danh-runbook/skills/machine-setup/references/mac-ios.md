# Mac setup for iOS and iPadOS work

Check each item; install only what is missing. Read versions from the repo (see step 4 of the skill). Ask before a large download or anything that needs the administrator password.

## Tools

| Item | Check | Notes |
|---|---|---|
| Xcode | `xcodebuild -version` | From the App Store or Apple's developer downloads. Open it once to accept the licence and install components. |
| Command line tools | `xcode-select -p` | `xcode-select --install` if missing. |
| Simulators | `xcrun simctl list devices available` | Need the reference devices the design system names: at least one small iPhone, one large iPhone and one iPad. Add runtimes in Xcode's settings. |
| Homebrew | `brew --version` | Used for the rest. |
| Git and the Git host CLI | `git --version`, `gh auth status` | |
| Node and the package manager | `node -v`, and the manager `packageManager` names | Use the version the repo pins. |
| Flutter | `flutter --version`, then `flutter doctor -v` | Use the version the repo pins (`.fvmrc` or the README). Resolve every item `flutter doctor` reports for Xcode and, if Android is built here too, for the Android toolchain. |
| Ruby and CocoaPods | `ruby -v`, `pod --version` | Use the Ruby version in `.ruby-version` through a version manager, not the system Ruby. |
| Java | `java -version` | Only when Android is built on this Mac; the version in `.java-version`. |
| Docker | `docker info` | Only for repos whose tests start containers. |

## First iOS build of a Flutter app

1. `flutter pub get`
2. `cd ios && pod install` (through the repo's Ruby). A failure here is usually the Ruby or CocoaPods version, or a stale `Podfile.lock`; do not delete the lock file without asking.
3. Open `ios/Runner.xcworkspace` in Xcode once. Under Signing and Capabilities, sign in with the Apple ID that belongs to the developer team and select the team. Prefer automatic signing unless the repo's deploy runbook says otherwise.
4. Check the firebase or other service files the repo expects under `ios/Runner/` are present; they may be among the files carried by hand.
5. Build and run on a simulator with the repo's flavor and defines, exactly as its docs give them.
6. Build and run on a real iPhone and a real iPad before calling the machine ready for release work.

## iPad readiness of the app itself

These are product checks, not machine checks; note them as tickets when they fail.

- The target supports iPad (`TARGETED_DEVICE_FAMILY` includes 2) and the store listing says so.
- Both orientations and multitasking sizes are either supported or deliberately excluded in `Info.plist`.
- Screens have a wide layout decided in the design system; none is a stretched phone layout.
- Launch screen, app icon sizes and screenshots exist for iPad.
- In-app purchases, restore and ads behave the same as on iPhone.

## Android on the Mac

Optional. If Android is built here too: Android Studio or the command line SDK, the SDK and build-tools versions the repo's Gradle files name, and an emulator image for the low-end reference device. The Android signing files are carried by hand.

## Record

Add the machine to the repo's setup record (`docs/sdlc/setup.md` or the README section on machines): model, OS version, tool versions, and which checks can run on it. The visual check and the deploy runbook refer to machines by this record.
