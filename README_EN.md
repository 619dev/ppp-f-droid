# PaperPhonePlus — Android Client

🌐 **其他语言 / Other Languages:** [中文](README.md)

> This repository is the **Android native client** (Capacitor-wrapped) of [PaperPhonePlus](https://github.com/619dev/Paperphone-plus), built from the upstream frontend codebase for F-Droid distribution.

[![Upstream](https://img.shields.io/badge/Upstream-619dev%2FPaperphone--plus-blue?logo=github)](https://github.com/619dev/Paperphone-plus)
[![React](https://img.shields.io/badge/React-19-blue)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](#)
[![Capacitor](https://img.shields.io/badge/Capacitor-8-green)](#)
[![Version](https://img.shields.io/badge/Version-2.8.5-orange)](package.json)
[![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-blue.svg)](LICENSE)


---

## 📖 Overview

PaperPhonePlus is a WeChat-style end-to-end encrypted instant messaging application. This repository contains the Android native client, which uses [Capacitor](https://capacitorjs.com/) to package the React + TypeScript frontend into an Android APK/AAB.

### Key Features

| Feature | Description |
|---------|-------------|
| 🔐 End-to-End Encryption | X25519 + XSalsa20-Poly1305, per-message ephemeral keys and Ed25519 signatures |
| ✅ Identity Verification | Mutual verification using a shared text-appearance password, identity-change warnings and signature status |
| 🗝️ Secure Local Keys | Identity and group Sender Keys are protected by Android Keystore; chat caches use a device-bound AES-256-GCM key |
| 📹 Video/Voice Calls | LiveKit SFU for both direct and group calls (up to 100 participants), with discussion and lecture modes |
| 🎙️ Real-time Voice Changer | Voice messages & calls support 3 modes (0.8x / 1.0x / 1.2x) |
| 📱 Session Persistence | Keeps users signed in through network loss, ordinary authorization failures, and server URL changes; signs out only on an explicit server revocation |
| 📴 Offline Access | Account-isolated caching for contacts, groups, chats, Moments, Timeline, and media keeps previously loaded content available offline |
| 👥 Group Chat | Up to 2,000 members; new messages use Sender Key encryption and identity signatures with historical key epochs |
| 💬 Rich Messaging | Text, images, video, files, voice messages, message replies, emoji panel, Telegram sticker packs, read receipts |
| 🌐 Moments | Post updates (text + images/video), likes, comments, tag-based visibility |
| 📰 Timeline | Local masonry feed, anonymous posting, per-post public sharing and read-only federated timelines |
| 🔔 Push Notifications | ntfy free-software notifications without Google Play Services |
| 🌐 Multi-language | Chinese, English, Japanese, Korean, French, German, Russian, Spanish |
| 🔑 Two-Factor Auth | Google Authenticator-compatible TOTP with 8 recovery codes |
| 📷 QR Code Scanning | Scan to add friends or join groups |

### Changelog

The complete release history has moved to [changelog.md](changelog.md).

Version 2.6.7 syncs shared frontend `43cca72`. Profile → Account deletion offers automatic deletion after 3, 6, 12, 24, or 36 months without signing in (default 12 months) and password-confirmed immediate deletion. Accounts with two-factor authentication can reset their password from sign-in with an authenticator code, revoking existing sessions. Both features require server version 2.6.7 or later.

Version 2.6.6 syncs shared frontend `79746d7`, adding persistent media caching and offline image reuse, and improving timeline scroll restoration and upload progress. Media caches store original bytes; private keys and message caches retain Android Keystore protection.

Version `2.6.5` refreshes friends after connecting or receiving a friendship change, adds friend controls to user profiles, and uses published group member keys for signed Sender Key distribution.

Version 2.6.8 syncs shared frontend `9cc5486`. Standardized Lucide icons for identity verification, group message status, calls, QR scanning, settings and the emoji picker. Emoji insertion, recent emoji and stickers remain available.

### 2.8.5 Account Identity Repair

Synced shared client `e77042e`. After an administrator resets an account’s identity on a compatible server, sign in on one trusted device to enroll fresh keys. Verify contacts again. Messages encrypted to the previous identity may become unreadable.

### 2.8.4 End-to-End Encrypted Calls

Synced shared client `fae4b11`. Direct voice and video calls and group meetings require end-to-end encrypted media. The app shows encryption status and stops setup when the encrypted connection cannot be established. Upgrade the server and every participating client. Android WebView needs Web Crypto, Workers and WebRTC encoded transforms.

### 2.8.3 Cross-server Chats and Profiles

Synced shared client `77fe11f`. Cross-server contacts now have profiles, private aliases, presence, signed identity verification and safety numbers. Cross-server private chats use the standard conversation screen and support encrypted media, replies, typing indicators, read receipts and synchronized expiry. Upgrade both servers and clients to use the new features. Calls remain local to each server.

### 2.8.0 Video Covers and Message Privacy

Synced shared client `2b58260`. Timeline and Moments skip black video frames when generating covers. Videos can still be published with a placeholder if no usable frame is found. Profile highlights locked text appearance with a dismissible reminder. When the server enables federated publishing, new Timeline drafts have public sharing selected by default.

### 2.7.7 Timeline and Media Cache

Synced shared client `baeb638`. Timeline back navigation restores scroll position. Feed and detail snapshots can be reused for five minutes, with manual refresh available. Media is reused after reconnect, with IndexedDB as a fallback. Unlock text appearance from Message privacy.

### 2.7.6 Voice and Video Dependency Update

Updated the shared LiveKit client to 2.26.3 for voice and video calls.

### 2.7.3 Federated Friends, Groups and Timelines

Synced shared client `131b20d`. Added federated friends, encrypted cross-server private text, and cross-server group invitations and QR admission. Group attachments are encrypted before upload. The timeline automatically shows sources enabled by the administrator. Voice and video calls remain local. Federation requires the matching server APIs (upstream 2.7.2 or later) and HTTPS domains and sources configured by administrators. Existing groups retain signed Sender Keys and a shared roster of up to 2,000 members.


### Account and Friendship Upgrade Checks

Deploy upstream server version 2.6.7 or later, which includes friendship fixes `d3e95fe` and `0d65d79`. Starting with 2.7.0, administrators repair reciprocal friendships in the dashboard for one user or all users. The server still supports the friend APIs and `friendship_changed` notifications. The updated group key distribution is supported from Android client version 2.6.5. Group members using earlier clients should upgrade.

```bash
npm run test:security
npm run test:attachments
npm run test:media-cache
npm run test:i18n
npm run build
```

---

## 🔐 Extra-encrypted text appearance: design and security boundary

This feature is **extra insurance on top of the existing end-to-end encryption (E2EE)**. It does not replace E2EE with a visual encoding, and it never bypasses or weakens the original encryption. Signed private messages use X25519 key agreement, XSalsa20-Poly1305 encryption and Ed25519 signatures; groups use Sender Key encryption and Ed25519 signatures. Identity private keys and group Sender Keys remain protected by Android Keystore.

When enabled, outgoing private messages use the following steps. New group messages use Sender Key encryption and Ed25519 signatures directly. Earlier group messages with text-appearance encryption can still be read with their original password.

1. The sender first protects the message body with the extra password shared by both private-chat participants. PBKDF2-SHA-256 (210,000 iterations and a random salt) derives an AES-256-GCM key; every message has an independent random IV and an authentication tag for integrity.
2. The complete extra-encryption frame (version, salt, IV, and ciphertext) is then encoded with one of eight selectable text appearances. This is not merely decorative character substitution: the visible characters carry the extra encrypted ciphertext.
3. The client encrypts the appearance ciphertext through the private-chat E2EE path and sends the resulting ciphertext with delivery metadata.
4. The recipient reverses the order: first decrypt the original private-chat E2EE layer, then decode the text-appearance frame and decrypt the body with the extra password.

The extra password is never uploaded, synchronized automatically, or distributed by the server. Both people in a private chat must set the same password. Text appearances do not need to match: every message carries its own appearance identifier, so the recipient automatically detects and decodes the sender's choice. For example, one person may send Buddhist text while another sends Hangul; if the extra password matches, both decrypt normally. A user's appearance setting controls only the ciphertext appearance of messages they send. If the password is missing, locked, or different, messages are still sent and received normally and the original E2EE layer still decrypts successfully, but the app can display only the appearance ciphertext—not the original text.

The app does not persist the extra password. While unlocked it exists only in the current process memory; locally, the app stores only a random salt and AES-GCM verification data used to check whether an entered password is correct. Users can lock immediately or automatically 5, 15, 30, or 60 minutes after the app leaves the foreground. After sign-in, open Message privacy to enter the password and unlock text appearance. Protected text appears as appearance ciphertext while locked. This layer adds an independent shared secret beyond E2EE; it does not replace a strong password, device lock, or system secure storage, and it cannot provide absolute protection on a fully compromised device while the password remains in memory.

## 🏗️ Architecture

```
ppp-f-droid/
├── android/                  # Capacitor Android native project
├── src/                      # React + TypeScript frontend source
│   ├── App.tsx               # Router + auth guard
│   ├── index.css             # PaperPhone design system (light/dark and accessibility preferences)
│   ├── main.tsx              # React entry point
│   ├── api/                  # HTTP client + WebSocket client
│   ├── components/           # UI components (TabBar, call overlay, QR code, etc.)
│   ├── contexts/             # React contexts
│   ├── crypto/               # Encryption modules
│   │   ├── ratchet.ts        # ECDH + XSalsa20-Poly1305 encryption
│   │   ├── keystore.ts       # Android Keystore-backed private key persistence
│   │   └── groupCrypto.ts    # Group encryption (Sender Key protocol)
│   ├── hooks/                # Custom hooks
│   │   └── useGroupCall.ts   # LiveKit group meetings and host controls
│   ├── i18n/                 # Internationalization
│   ├── pages/                # Page components
│   ├── store/                # Zustand state management
│   └── utils/                # Utility functions
│       ├── messagePayload.ts # Compatible message body and reply metadata encoding
│       ├── offlineCache.ts   # Account-isolated offline data and media cache
│       ├── stickerCache.ts   # Persistent Telegram sticker cache
│       └── session.ts        # Session termination detection and safe sign-out
├── capacitor.config.ts       # Capacitor configuration
├── vite.config.ts            # Vite build configuration
├── package.json              # Dependency management
└── scripts/                  # F-Droid source checks and unsigned build
```

### Tech Stack

- **Frontend Framework**: React 19 + TypeScript 5.7
- **Build Tool**: Vite 6
- **State Management**: Zustand 5
- **Native Bridge**: Capacitor 8 (Android)
- **Crypto Library**: libsodium-wrappers-sumo (WebAssembly, Curve25519 / XSalsa20-Poly1305)
- **Compatibility Crypto Dependency**: crystals-kyber-js remains available; the signed path uses X25519. The current registration field `kem_pub` carries an Ed25519 signing public key, not a working post-quantum registration key.
- **Video Calls**: LiveKit SFU with end-to-end encrypted media for direct and group calls
- **Push Notifications**: ntfy (free software, without Google Play Services)
- **UI Icons**: Lucide React
- **Animations**: Lottie Web
- **QR Code**: qrcode + jsqr

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 22
- [Android Studio](https://developer.android.com/studio) + Android SDK
- JDK 21 (set `JAVA_HOME` in the build environment or select the Gradle JDK in Android Studio)
- Android SDK Platform 36; `minSdkVersion 24`, `targetSdkVersion 36`

### Installation & Build

```bash
# 1. Clone the repository
git clone https://github.com/619dev/ppp-f-droid.git && cd ppp-f-droid

# 2. Install dependencies
npm ci

# 3. Build the frontend
npm run build

# 4. Sync to Android project
npx cap sync android

# 5. Open in Android Studio
npx cap open android
```

### Development Mode

Develop the frontend in a browser.

```bash
npm run dev
```

Run the current frontend build on an Android device or emulator.

```bash
npm run build
npx cap run android
```

> **Note**: The browser development server proxies `/api` and `/ws` to local port 3000 by default. To use another backend, enter its HTTPS URL on the sign-in screen.

---

## 🔧 Configuration

### Capacitor Configuration

Core settings are in [capacitor.config.ts](capacitor.config.ts):

| Setting | Value | Description |
|---------|-------|-------------|
| `appId` | `com.fm619.paperphoneplus` | Android application package name |
| `appName` | `PaperPhonePlus` | App display name |
| `webDir` | `dist` | Frontend build output directory |
| `server.androidScheme` | `https` | Required for WebRTC and crypto APIs |

### ntfy Notifications

Use a free-software ntfy client with a compatible server configuration. After sign-in, the app attempts to register the topic provided by the server. Find the topic in Profile and subscribe to it in the ntfy client.

### Build Release APK/AAB

```bash
# Build the frontend
npm run build

# Sync to Android project
npx cap sync android

# Validate native code and build a test APK
cd android
./gradlew --no-daemon assembleDebug lintRelease

# Build an unsigned release APK; F-Droid builds and signs from source
./gradlew --no-daemon assembleRelease

# Build an unsigned Android App Bundle if needed
./gradlew --no-daemon bundleRelease
```

### F-Droid Build

Version `2.8.5` (`versionCode 28005`) retains only ntfy notifications, without FCM, Google Services plugins, OneSignal or release signing secrets. Release builds use R8 and restrict native libraries to `arm64-v8a`. Run `npm run check:fdroid` for source checks and `sh scripts/build-fdroid.sh` for an unsigned release APK.

The F-Droid build metadata in this repository targets `2.8.5` (`28005`), pinned to the source for `v2.8.5`. GitHub Releases provide a locally release-signed APK and an unsigned build. F-Droid builds from source and signs independently; APKs from these channels cannot update each other directly.

Download: [GitHub Release v2.8.5](https://github.com/619dev/ppp-f-droid/releases/tag/v2.8.5). Original F-Droid inclusion: [GitLab MR !44373](https://gitlab.com/fdroid/fdroiddata/-/merge_requests/44373). Automatic update checks use Git tags.

---

## 🔗 Related Projects

| Project | Description |
|---------|-------------|
| [Paperphone-plus](https://github.com/619dev/Paperphone-plus) | Upstream main repository (frontend + backend) |
| [ppp-win](https://github.com/619dev/ppp-win) | Windows desktop client |
| [ppp-mac](https://github.com/619dev/ppp-mac) | Mac desktop client |

---

## 🔒 Security Model

- Identity private keys, group Sender Keys and identity trust records use Android Keystore-backed native storage. Chat caches are encrypted per account; decrypted message bodies remain in process memory.
- Private messages use per-message ephemeral X25519 keys and XSalsa20-Poly1305 encryption. Ed25519 signatures bind sender, recipient, message type and ciphertext; group signatures also bind the group, key epoch and message context.
- Mutual private-chat verification uses password-protected challenges and receipts. Group signatures are checked against server-published public keys. Membership changes rotate Sender Keys.
- The server sees ciphertext, public identity/signing keys and delivery metadata. The updated client encrypts group images, video, voice messages and files before upload. Legacy group attachments and private attachments continue to use the existing upload path.
- See [tests/README.md](tests/README.md) for the protocol, boundaries and manual acceptance checks.

---

## 📄 License

This project is licensed under the [GNU Affero General Public License v3.0 (AGPL-3.0)](LICENSE), consistent with the upstream repository [619dev/Paperphone-plus](https://github.com/619dev/Paperphone-plus).

In summary:
- ✅ Free to deploy and use by individuals and enterprises
- ✅ Modification is permitted
- ⚠️ If you provide a modified version as a network service, you must release the modified source code
- ⚠️ Derivative works must use the same license (AGPL-3.0)
- ⚠️ Original copyright notices and license information must be preserved

See the full license text in the [LICENSE](LICENSE) file.

---

## 🤝 Contributing

Contributions via Issues and Pull Requests are welcome!

1. Fork this repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📬 Contact

- Telegram Group: https://t.me/+vHJtvWJY_gEyMTUx
- Upstream Issues: https://github.com/619dev/Paperphone-plus/issues
