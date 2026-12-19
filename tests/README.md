# Android client security and localization tests

Run from this repository root after `npm ci`:

```bash
npm run test:security
npm run test:attachments
npm run test:media-cache
npm run test:i18n
npm run test:timeline
npm run test:federated-chat
npm run build
```

## Android build validation

```bash
npx cap sync android
cd android
./gradlew --no-daemon assembleRelease lintRelease
```

F-Droid builds are unsigned locally and signed by F-Droid after building from source. No Google Play signing credentials are required. Run the commands above to validate this checkout; physical-device acceptance is separate.

Verified for this F-Droid port: all eleven regression suites, TypeScript/Vite build, Capacitor sync, R8-enabled `assembleRelease` with the `arm64-v8a` ABI filter, `lintRelease`, and F-Droid source checks passed. The release runtime dependency report contains no Google Play Services, Firebase, OneSignal or Capacitor push-notification SDK. Gradle generates an unsigned APK, version 2.8.5 (28005). The GitHub release also provides a copy signed outside the source tree with the local release key; F-Droid signs its own builds independently.

## Cryptographic and synchronization coverage

The client security tests use the real sodium signatures,
X25519/secretbox encryption, PBKDF2 and AES-GCM. HTTP, WebSocket, identity-key
loading and encrypted-secret persistence are replaced with in-memory adapters.
They cover both copies of signed messages, message/context/signature tampering,
exact identity plaintext and AEAD binding, missing/wrong passwords, the complete
three-message mutual handshake, repeated proofs, stale challenges, unsigned
messages after pinning and substituted identity keys.

The group suite additionally covers signed key distribution using published member keys,
message type/sender/group/epoch/nonce/ciphertext tampering, authenticated nickname
display, concurrent key publication, revoked-member exclusion, old-key failure on
new ciphertext, multi-epoch catch-up, unsigned history labelling and account
isolation. The sync suite covers more than 100 pages, ciphertext persistence
before cursor advancement, storage/network failures and account changes.

The attachment suite checks authenticated downloads, access-token refresh, external URL rejection, legacy R2 URL mapping, relative avatar normalization and same-origin fallback.

## Protocol and trust model

Both contacts need a client build incorporating these changes. Older clients cannot parse the signed
header. Legacy unsigned messages are explicitly labelled before identity
verification; once a peer is pinned, unsigned messages are refused, including
old unsigned history. Pins are local, account-scoped Android Keystore-backed secrets.
A changed identity requires a new offline password check and explicit initiation
from the contact's identity-verification action.

The existing 12-group safety-number algorithm is retained. It uses the local
identity key and the peer identity key; the password-authenticated verification
transcript also binds both identities, the sender signing key, the safety
number, a fresh challenge and the receipt of the other party's challenge.
AES-GCM encrypts exactly `paperphone.app`, with the full transcript as AAD.
Ed25519 signs the resulting encrypted private-message envelope. A green badge
requires a valid peer proof and a password-authenticated receipt for the local
challenge. A signature alone is not evidence that a previously unknown key
belongs to the intended person.

The existing registration API's `kem_pub` field actually contains an Ed25519
signing public key. The signed path uses that field as a signing key and uses
X25519 encryption rather than passing it to ML-KEM and silently falling back.
This change does not introduce working post-quantum key registration. A future
migration must add a separate signing-key field and publish real ML-KEM keys.


## Group protocol and upgrade behavior
Both the server and every client must be upgraded together. New group messages
require signatures and sender-key encryption. Existing unencrypted groups are
migrated once, and encryption cannot be disabled through the API. Available
legacy history remains readable with an explicit unsigned warning and no badge.
Existing encrypted history whose sender key was already lost before this change
cannot be recovered cryptographically.

Sender Key distribution uses server-published member keys and signed envelopes.
Live message verification uses the current membership and key epoch. History
and offline messages use the sender’s published identity. Private password
verification remains independent. New group messages bypass the text-appearance
layer, and older group ciphertext can still be opened with its original password. The group message signature covers group ID, sender ID, key epoch,
client message ID, message type, identity/signing keys, nonce, nickname and
ciphertext. Only successful signature verification produces a green message badge;
missing decryption keys keep the content locked and eligible for retry. Badges are not loaded as trusted state from the encrypted message cache.

Membership changes advance a server-enforced monotonic epoch under a group row
lock. Old sender-key publications cannot authorize sends in a new epoch. Uploads
must cover exactly the current recipients, including an encrypted self copy,
and each sender can publish only once per epoch. The same lock serializes sends
and uploads against leave/kick/join. Online clients rotate on notification;
offline clients discover the durable epoch when reconnecting and before sending.
Missing or inconsistent member public keys can block key distribution.

Historical distributions for continuing recipients are retained by epoch,
including distributions authored by members who later leave. All distributions
addressed to a departed member are removed, and membership checks prevent further
message/key downloads or sending. Rejoining starts a new membership interval.
Already-held old keys and already-read messages cannot be remotely erased from
a departed member's device; rotation prevents those keys decrypting future
messages. Group membership and ordering remain server-authoritative; this is
not an MLS membership-consensus implementation and cannot prevent an authorized
member from sharing plaintext or keys.

Catch-up uses server_seq, not session.last_active. A short database barrier
serializes message allocation/commit with sync reads so a global cursor cannot
skip an uncommitted lower sequence. The client paginates to completion, retains
ciphertexts awaiting keys, selects exact historical key versions, retries after
key/identity recovery, deduplicates replays and saves its ciphertext cache before
advancing the account-scoped cursor. Group history also paginates by immutable sequence rather than timestamps,
with no fixed total-history cap. The existing auto-delete retention remains
in effect; already-expired messages are intentionally unavailable.

## Automatic trust refresh

Opening a private profile refreshes published identity keys, rechecks the pin,
and replays relevant signed verification receipts from history. An unlocked
presentation password resumes or initiates a pending handshake automatically.
Repeated opens share an in-flight refresh and preserve the existing challenge;
automatic retries are throttled. Key changes revoke trust without replacing the
pin. Opening the group member list refreshes membership and published
keys. Both views refresh on focus or visibility changes.

## Eight-language validation

Run `npm run test:i18n` from the repository root to validate the security, account deletion and password recovery text keys
in Chinese, English, Japanese, Korean, French, German, Russian and Spanish.
The suite checks explicit coverage (without fallback), duplicate keys,
placeholder consistency, current-language error rendering and verbatim handling
of protocol constants and user-supplied text.


## Manual acceptance and boundaries

Use two compatible native clients to verify password setup/unlock, both directions of the handshake, profile refresh, focus/visibility refresh and changed-key rejection. Reopen profiles while verification is pending to confirm that challenges survive and retries are throttled. Test two group members without private verification, with the text-appearance password locked. Exercise leave/kick, offline reconnect, pending-key recovery and reading older group messages with the original appearance password. Check all eight languages, especially interpolated errors, verification prompts and the green badge's meaning.

With a server containing upstream fixes `d3e95fe` and `0d65d79`, verify that startup repairs a one-sided accepted friendship on 2.6.7 or use the admin dashboard repair on 2.7.0 and later. On two Android clients, send and accept an invitation, remove the friendship from a user profile, and check that both contact lists and pending requests refresh. Repeat with one client offline and check the refreshed friend list after reconnecting.

The application and profile footer version is `2.8.5` (`versionCode 28005`). Tests of this shared source do not validate published native clients or Docker images. Local caches retain at most 2,000 messages per conversation; server-side auto-delete and attachment retention remain applicable. The updated client encrypts new group attachments before upload. Keep existing keys to read previously encrypted content.

See the [main README](../README_EN.md) and [中文说明](../README.md). These client suites use real cryptography with mocked transport and persistence. They provide regression coverage; native-device UI testing remains separate.

## 2.6.6 media cache validation

The media cache suite covers persistent original bytes, concurrent download deduplication, cache reuse on reconnect, offline fallback, account isolation and unavailable storage. Cached images are used across profiles, chats, groups, moments and the timeline. Android Keystore protection remains in place for private keys and encrypted message caches. Validate timeline scroll restoration and upload progress on native devices.

## 2.6.7 account deletion acceptance

Use an isolated MySQL instance to check migration of an existing account and restart the server to verify the selected period persists. In Profile → Account deletion, verify the default of one year and save each of the five options. Check that successful password, two-factor and recovery-code sign-ins update the last-login timestamp. An invalid password, a pending second factor and automatic token refresh should leave it unchanged.

Set a test account’s last-login timestamp beyond its selected period, restart the server to trigger the first sweep, and verify the account and its sessions are removed. Test a newer account that should survive the sweep. Exercise immediate deletion with an incorrect and a correct password, then verify the open session receives the deletion event and disconnects. Run `npm run test:i18n` to check explicit account deletion translations in all eight languages.

## 2.6.7 password recovery acceptance

Check that an account with enabled two-factor authentication can reset its password from sign-in with a valid authenticator code and then sign in with its new password. Test unknown accounts, disabled enrollment, incorrect or expired codes, repeated codes, and the attempt limit. Verify that old passwords, pre-reset pending sign-in tokens, and existing device sessions are rejected after a successful reset. The recovery flow returns users to sign-in and preserves their existing authenticator setup. Verify the prompt, validation, failure and success text in all eight languages with the localization suite.

## 2.6.8 shared frontend acceptance

- Open Profile and confirm the footer displays the installed release version. Complete mutual verification and confirm the green Lucide check appears on the contact profile. Open a signed group message and confirm its signature indicator.
- Open the chat emoji panel. Confirm the toolbar and category tabs use Lucide icons. Select and send an emoji, confirm it appears in Recent, then open the sticker tab and send a sticker.
- Check that the call speed control, QR scanner, language picker, and proxy controls display Lucide icons.

## 2.7.3 federation acceptance

- Confirm the Profile footer displays `PaperPhonePlus v2.8.5`.
- Deploy two test instances with public HTTPS. Enable publishing on the source and enable its domain in the reader’s admin dashboard. Verify both the default file list and a dashboard override that disables a file-configured source.
- Publish local, public named, and public anonymous posts on the source. In the reader, select the automatically listed source tab. Disable that source in the dashboard and verify it disappears after reload. Check that the named post shows `username@domain`, the anonymous post shows no author, and the local post is absent. Open post details and verify media and read-only controls. Load another page, delete a public post at the source, and reopen the tab to verify the updated feed.
- Verify all eight interface languages and check local timeline browsing with federation disabled.

- With two HTTPS instances, accept a federated friend request and exchange encrypted private text. Invite a remote friend to a group and join with a federated QR code. Verify local-only calls and confirm an existing local invitation still scans.
- Send group text and encrypted image, video, voice and file attachments in both directions. Check Android single-file and mixed batch export, including cancel and failed decryption. Verify the folder receives decrypted bytes for encrypted files.
- Run `npm run test:attachments` to cover encrypted upload, HTTPS download and tamper rejection.

## 2.7.6 LiveKit upgrade checks

Install with `npm ci --ignore-scripts --cache "$(mktemp -d)"` to verify all locked tarballs from a fresh cache. Confirm `livekit-client` resolves to 2.26.3 and both the package and profile footer match the installed app version. On two Android devices, exercise same-server direct and group calls, including mute, camera switching and reconnect.

## 2.7.7 timeline and unlock checks

Run `npm run test:timeline` with Chrome installed. Set `CHROME_BIN` if Chrome is outside its default macOS location. The loopback fixture verifies toolbar and browser back navigation, scroll restoration, request counts, IndexedDB fallback and cache clearing.

On Android, confirm the profile footer shows `PaperPhonePlus v2.8.5`. Open local and federated posts and use both the toolbar and Android system back. Reconnect, refresh manually and reopen after five minutes. Restart with text appearance enabled, unlock from Message privacy, and verify that the configured background lock still applies.

## 2.8.0 video covers and Profile reminder

In Timeline and Moments, upload a video with a black intro and check that a later frame becomes the cover. Publish an entirely black video and verify the placeholder and localized message. With text appearance locked, check that the Profile reminder is dismissible and that the opt-out persists for the same account. Verify the footer reads `PaperPhonePlus v2.8.5`. Test the Timeline public-sharing checkbox with server publishing enabled and disabled.

## 2.8.3 cross-server chats and profiles

Run `npm run test:federated-chat` with Chrome or `CHROME_BIN`. The browser fixture checks navigation, media, receipts, typing and remote contact profiles. On two upgraded HTTPS servers, verify private aliases stay on the local server, compare safety numbers, exchange signed identity proofs, and test Android single and batch media export for a cross-server conversation.

## 2.8.4 encrypted calls

Run `npm run test:security` to verify signed media-key exchange with mocked transport and exercise the LiveKit worker with synthetic frames, key changes and tampered ciphertext. Verify the worker is present in the APK.

With an upgraded server and compatible Android WebViews, verify direct audio and video calls, group meetings, a participant joining and leaving, and reconnects. Verify setup stops on an incompatible WebView or when the worker cannot load. Confirm the Profile footer displays `PaperPhonePlus v2.8.5`.

## 2.8.5 identity repair

Run `npm run test:security` to check candidate key reuse, enrollment and conflicting-device rejection. On a disposable compatible server, reset one test account and use Android to verify password sign-in, TOTP, interrupted enrollment and contact reverification. Confirm the Profile footer shows `PaperPhonePlus v2.8.5`.
