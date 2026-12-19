# Changelog / 更新日志

All notable changes and new features are recorded here. Historical entries below were migrated from the repository documentation.

所有重要版本改动和新特性统一记录于此。下方历史条目由仓库原有文档迁移而来。

## 2.8.5

- After an administrator resets an account’s identity on a compatible server, sign in on one trusted device to enroll fresh keys. Verify contacts again. Messages encrypted to the previous identity may become unreadable.
- Updated Android, the profile footer and F-Droid metadata to 2.8.5 (28005).

- 管理员在兼容服务端重置单个账号的身份后，可在一台受信设备上登录并登记新密钥。请重新验证联系人，使用旧身份加密的消息可能无法读取。
- Android、个人信息页底部和 F-Droid 元数据更新至 2.8.5（28005）。

## 2.8.4 — 2026-12-17

- Direct voice and video calls and group meetings require end-to-end encrypted media. The app shows encryption status and stops setup when the encrypted connection cannot be established.
- Updated Android, the profile footer and F-Droid metadata to 2.8.4 (28004).

- 本服语音、视频通话和群会议要求媒体端到端加密。应用显示加密状态，无法建立加密连接时停止接入。
- Android、个人信息页底部和 F-Droid 元数据更新至 2.8.4（28004）。

## 2.8.3 — 2026-12-15

- Cross-server contacts now have profiles, private aliases, presence, signed identity verification and safety numbers. Cross-server private chats use the standard conversation screen and support encrypted media, replies, typing indicators, read receipts and synchronized expiry.
- Updated Android, the profile footer and F-Droid metadata to 2.8.3 (28003).

- 跨服好友新增资料页、本服私有备注、在线状态、签名身份验证和安全号码。跨服私聊沿用统一会话界面，支持加密媒体、引用、输入提示、已读回执和同步自动删除。
- Android、个人信息页底部和 F-Droid 元数据更新至 2.8.3（28003）。

## 2.8.0 — 2026-12-14

- Timeline and Moments skip black video frames when generating covers. Videos can still be published with a placeholder if no usable frame is found. Profile highlights locked text appearance with a dismissible reminder. When the server enables federated publishing, new Timeline drafts have public sharing selected by default.
- Updated Android and F-Droid metadata and the profile footer to 2.8.0 (28000).

- 时间线和朋友圈生成视频封面时跳过黑屏画面，找不到可用画面时仍可发布并显示占位图。文本外观锁定时，个人信息页显示可关闭的提醒。服务端开启跨服发布时，新建时间线贴文默认勾选跨服公开。
- Android、F-Droid 元数据和个人信息页底部更新至 2.8.0（28000）。

## 2.7.7 — 2026-12-13

- Timeline back navigation restores scroll position. Feed and detail snapshots can be reused for five minutes, with manual refresh available. Media is reused after reconnect, with IndexedDB as a fallback. Unlock text appearance from Message privacy.
- Updated Android and F-Droid metadata to 2.7.7 (27007). The profile footer reads the app package version.

- 返回时间线时恢复阅读位置，列表与详情缓存可复用五分钟，也可手动刷新。重连后复用媒体缓存，Cache Storage 不可用时使用 IndexedDB。在「消息隐私」中手动解锁文本外观。
- Android 与 F-Droid 元数据更新至 2.7.7（27007），个人信息页底部读取应用包版本。

## 2.7.6 — 2026-12-12

- Updated the shared LiveKit client to 2.26.3 for voice and video calls.
- Updated Android, the profile footer and F-Droid metadata to 2.7.6 (27006).

- 同步公共客户端，将用于音视频通话的 LiveKit 客户端更新至 2.26.3。
- Android、个人信息页底部及 F-Droid 元数据更新至 2.7.6（27006）。

## 2.7.4 — 2026-12-10

- Fixed the npm dependency lockfile used by F-Droid builds.
- 修复 F-Droid 构建使用的 npm 依赖锁文件。

## 2.7.3 — 2026-12-09

- Added federated friends, encrypted cross-server private text, and cross-server group invitations and QR admission. Group attachments are encrypted before upload. The timeline automatically shows sources enabled by the administrator. Voice and video calls remain local.
- Updated Android, the profile footer, and F-Droid metadata to 2.7.3 (27003).

- 新增跨服好友、端到端加密跨服文字私聊及跨服群邀请和扫码入群。群附件上传前加密，时间线自动显示管理员启用的来源，音视频通话仍限本服。
- Android、个人信息页底部和 F-Droid 元数据更新为 2.7.3（27003）。

## 2.7.0 — 2026-12-08

- Added read-only federated timeline tabs, per-post public sharing and support for administrator-enabled HTTPS sources. Federation requires server version 2.7.0 or later.
- Updated Android, package, profile footer and F-Droid metadata to 2.7.0 (27000).

- 新增只读跨服时间线、按帖公开和管理员授权的 HTTPS 来源。跨服功能需 2.7.0 或更新服务端。
- Android、包元数据、个人信息页底部和 F-Droid 元数据更新为 2.7.0（27000）。

## 2.6.8 — 2026-11-25

- Standardized shared frontend controls and status indicators on Lucide, including the green check mark for mutual identity verification.
- Updated the emoji picker’s category icons while preserving emoji insertion, recent emoji, and stickers.

- 共享前端统一使用 Lucide 界面图标，涵盖双方身份验证后的绿色对勾、群消息状态、通话、扫码及设置。
- 更新表情选择器的分类图标，保留 Emoji 输入、最近使用记录和贴纸功能。

- Android, package and profile footer version: 2.6.8 (26008).
- Android、包元数据及个人信息页底部更新为 2.6.8（26008）。

## 2.6.7 — 2026-11-20

- Added automatic account deletion after 3 months, 6 months, 1 year, 2 years, or 3 years without signing in. The default is 1 year. Each successful sign-in restarts the countdown.
- Moved password-confirmed immediate deletion to the same account deletion page and localized the settings and confirmation in eight languages.
- Added a startup MySQL migration that backfills the initial timestamp from account and session activity. The server checks for expired accounts at startup and hourly thereafter.
- Added password recovery on the sign-in screen for accounts with existing two-factor authentication. A valid authenticator code allows the user to set a new password and signs out existing devices. The recovery flow supports all eight interface languages.

- 新增连续 3 个月、6 个月、1 年、2 年或 3 年未登录时自动删除账号，默认 1 年。成功登录后重新计时。
- 将原有删除功能合并至「账号删除」页面，保留密码确认，设置和确认文案覆盖八种语言。
- 服务端启动时自动迁移 MySQL 并根据已有活动记录补齐时间基准，启动后及此后每小时检查到期账号。
- 登录页新增「忘记密码？」。已启用双因素验证的账号可使用验证器应用的六位验证码设置新密码，成功后撤销原有设备会话。找回流程支持八种界面语言。

- Android, package and profile footer version: 2.6.7 (26007).
- Android、包元数据及个人信息页底部更新为 2.6.7（26007）。

## 2.6.6

- Synced shared frontend `79746d7`: persistent media caching, cached image components, reconnect revalidation and offline reuse.
- Improved timeline scroll restoration and upload progress. Retained F-Droid ntfy notifications, Android Keystore storage, native safe areas and release R8/arm64-v8a settings.
- Updated application metadata, profile footer, Android and F-Droid metadata to 2.6.6 (26006).

- 同步公共前端 `79746d7`：新增持久化媒体缓存、缓存图片组件、重连刷新与离线复用。
- 改进动态滚动位置恢复和上传进度，保留 F-Droid ntfy 通知、Android Keystore、安全区适配及 R8/arm64-v8a 正式构建配置。
- 应用、个人信息页面底部、Android 与 F-Droid metadata 统一更新为 2.6.6（26006）。

---

## 2.6.5

- Added friend requests and mutual removal from user profiles. Refresh friends on WebSocket authentication and friendship changes, and refresh pending requests when the relationship changes.
- Group messages use signed Sender Key encryption with server-published member keys. New group messages no longer use the text-appearance password layer. Earlier group messages still support their original appearance password.
- Updated Android, package metadata, and the profile footer to `2.6.5` (`versionCode 26005`). Release builds restrict native libraries to `arm64-v8a`.

- 用户资料页支持发送好友申请和双向删除好友。连接认证或好友关系变更时刷新好友列表，关系变更时也刷新待处理申请。
- 群聊使用服务端公布的成员公钥分发 Sender Key，并校验消息签名。新群消息直接走群加密，旧文本外观密文仍可用原密码读取。
- Android 原生版本、包元数据和个人信息页底部统一为 `2.6.5`（`versionCode 26005`）。正式构建的原生库仅允许 `arm64-v8a`。

---

## 2.6.2

- Fixed login and registration scrolling on Xiaomi 12 Pro and other constrained or enlarged-display phone viewports. Tall forms now remain fully reachable while short forms stay vertically centred.
- Enabled R8 shrinking, optimization, and obfuscation for Android release builds.
- Updated the application, profile footer, Android, Fastlane, and F-Droid metadata to `2.6.2` (`versionCode 26002`).

- 修复小米 12 Pro 及其他受限视口、放大显示模式手机上登录与注册页面无法滚动的问题；长表单现在可完整触达，短表单仍保持垂直居中。
- 为 Android 正式构建启用 R8 代码压缩、优化与混淆。
- 应用、个人信息页底部、Android、Fastlane 与 F-Droid 元数据统一更新为 `2.6.2`（`versionCode 26002`）。

---

## 2.6.1

- Added responsive layout coverage for recent Xiaomi/Redmi, OPPO/OnePlus, and vivo/iQOO compact, standard, Pro/Ultra, and foldable cover-screen viewports.
- Unified native Android WindowInsets handling across image preview, direct/group calls, notification toasts, and the profile footer to support HyperOS, ColorOS, and OriginOS WebViews.
- Added stable/dynamic viewport-height fallbacks for software keyboards, split-screen, short viewports, and landscape use.
- Updated the application, profile footer, Android, Fastlane, and F-Droid metadata to `2.6.1` (`versionCode 26001`).

- 新增近三年小米/Redmi、OPPO/一加、vivo/iQOO 紧凑屏、标准屏、Pro/Ultra 大屏及折叠屏外屏的响应式适配。
- 图片预览、单人/群组通话、通知浮层及个人信息页统一使用 Android 原生 WindowInsets，兼容 HyperOS、ColorOS 与 OriginOS WebView。
- 增加稳定/动态视口高度兜底，改善软键盘、分屏、短视口及横屏场景。
- 应用、个人信息页底部、Android、Fastlane 与 F-Droid 元数据统一更新为 `2.6.1`（`versionCode 26001`）。

---

## 2.6.0 (F-Droid)

- GitHub release includes a release-signed APK, an unsigned APK and SHA-256 checksums. F-Droid metadata targets 26000 and MR !44373 pins the release source. The profile footer displays 2.6.0.
- GitHub 发布包含签名 APK、未签名 APK 及 SHA-256 校验值；F-Droid metadata 更新至 26000，MR !44373 固定发布源码，个人信息页面底部同步显示 2.6.0。

- Synced upstream `bc1d6e0` shared frontend: signed private/group messages, mutual identity verification, identity-change detection, and localized security status in eight languages.
- Retained historical sender-key epochs, authenticated key distribution, group rotation, and complete offline/history synchronization.
- Added authenticated attachment downloads and recursive avatar URL normalization.
- Preserved Android ntfy (no FCM), native file export, keep-awake, safe areas, Keystore secrets, and encrypted message cache. Identity trust records use native secure storage; cached signature status is discarded and reverified.
- Await encrypted cache persistence before advancing sync cursors; added asynchronous persistence regression coverage.
- Fixed native directory permission flag handling and declared camera hardware optional for Google Play device compatibility.
- Updated application/package/native versions and the profile footer to `2.6.0` (`versionCode 26000`); refreshed Chinese/English documentation and test/build guidance.

- 同步上游 `bc1d6e0` 共享前端：私聊/群聊消息签名、双向身份验证、身份变化检测及八语言安全提示。
- 保留历史群密钥版本，支持签名密钥分发、群密钥轮换及完整离线/历史消息同步。
- 新增携带鉴权的附件下载，并统一规范化嵌套头像 URL。
- 保留 Android ntfy 推送（无 FCM）、原生文件导出、保持唤醒、安全区域、Keystore 与加密消息缓存；身份信任记录存入系统安全存储，缓存签名状态重新校验。
- 同步游标等待加密缓存持久化完成，补充异步写入回归验证。
- 修复原生目录授权标志的 lint 检查问题，并将相机硬件声明为可选以支持无相机设备。
- 应用、包元数据、Android 原生版本及个人信息页面底部统一为 `2.6.0`（`versionCode 26000`），同步更新中英文说明与测试/构建指引。

- Retained the F-Droid dependency lock and unsigned build configuration; no proprietary push SDK or signing secrets imported.
- 保留 F-Droid 依赖锁定及无签名构建配置，未引入专有推送 SDK 或签名凭据。

---

## 2.5.2

- Synchronized the upstream 2.5.2 shared frontend while preserving the F-Droid-specific ntfy-only notification path, secure storage, keep-awake, and safe-area integrations.
- Added private/group chat batch downloads for up to 20 image, video, voice, or file messages, including progress and partial-failure reporting.
- Classified avatars, group avatars, Moments, and Timeline uploads as permanent while keeping chat attachments temporary for server-side retention cleanup.
- Added compatibility mapping for file URLs migrated from legacy R2 storage.
- Fixed migrated user and group avatars across chat lists, contacts, profiles, calls, notifications, Moments, and Timeline by normalizing every avatar URL.
- Added an Android native batch-file exporter that writes selected attachments into a user-chosen local directory through the system document picker.
- Updated the application, profile-page display, package metadata, and Android native version to `2.5.2` (`versionCode 25002`).

- 同步上游 2.5.2 共享前端，同时保留 F-Droid 专用的纯 ntfy 通知方案、系统安全存储、保持唤醒及安全区域适配。
- 私聊和群聊新增批量下载，最多选择 20 条图片、视频、语音或普通文件消息，并显示下载进度及部分失败结果。
- 用户头像、群头像、朋友圈和时间线媒体标记为永久文件，聊天附件保持临时分类以供服务端按保留期清理。
- 新增旧 R2 存储迁移后的文件 URL 兼容映射。
- 修复聊天列表、联系人、个人资料、通话、通知、朋友圈及时间线中的迁移后用户与群组头像显示，所有头像 URL 统一进行规范化。
- 新增 Android 原生批量文件导出，通过系统目录选择器将所选附件真正写入用户选择的本地目录。
- 应用版本、个人信息页显示版本、包元数据及 Android 原生版本统一更新为 `2.5.2`（`versionCode 25002`）。

---

## 2.5.1

- Synchronized the upstream client's native-only direction and version display.
- Removed the retired Web Push subscription code, notification settings, iOS PWA installation guide, and Service Worker push handlers.
- Kept the F-Droid-specific Android Keystore, encrypted offline cache, safe-area handling, and ntfy notification path.
- Did not introduce FCM, OneSignal, Google Play Services, proprietary SDKs, or remotely loaded fonts.
- Updated package, Android, Fastlane, and F-Droid metadata to `2.5.1` (`versionCode 25001`).

- 同步上游客户端的纯原生端定位与版本显示。
- 移除已停用的 Web Push 订阅代码、通知设置、iOS PWA 安装引导及 Service Worker 推送处理。
- 保留 F-Droid 专用的 Android Keystore、加密离线缓存、安全区适配与 ntfy 通知方案。
- 未引入 FCM、OneSignal、Google Play 服务、专有 SDK 或远程字体。
- 应用包、Android、Fastlane 与 F-Droid 元数据统一更新为 `2.5.1`（`versionCode 25001`）。

---

## 2.4.9

- Adopted the refined PaperPhone mobile design system with platform-native typography, calmer solid message surfaces, restrained gold actions, and reduced glass effects.
- Added support for reduced motion, reduced transparency, and increased contrast preferences while retaining Android/Capacitor safe-area handling.
- After sign-in and secure-state hydration, prompt for the text-appearance encryption password when extra encryption is enabled but locked.
- Added localized startup unlock and incorrect-password messages in all eight supported languages; cancellation keeps ciphertext-only viewing available.
- Updated the application, profile-page display, package metadata, and Android native version to `2.4.9` (`versionCode 24009`).

- 采用新版 PaperPhone 移动端设计系统：使用平台原生字体、稳定清晰的消息表面、克制的金色主操作，并减少不必要的玻璃与高光效果。
- 新增减少动态效果、减少透明度和增强对比度偏好支持，同时保留 Android/Capacitor 安全区域适配。
- 登录并恢复账户安全状态后，若文本外观额外加密已启用但仍锁定，主动提示输入文本外观加密密码。
- 为启动解锁及密码错误提示补齐全部 8 种语言；取消后仍可继续仅查看外观密文。
- 应用版本、个人信息页面显示版本、包元数据及 Android 原生版本统一更新为 `2.4.9`（`versionCode 24009`）。

---

## 2.4.7

- Fixed E2EE safety-number mismatches by deriving both views from the same pair of published identity keys; text appearance and its extra password remain independent of the E2EE safety number.
- Fixed one-to-one video calls that could play audio while leaving the remote video black; remote LiveKit tracks now use native track attachment and explicit mobile playback.
- Fixed the call-duration race that could leave an established call at `00:00`.
- Added ordered multi-image sending with a maximum of 20 images per selection and per-image upload progress.
- Added per-account, per-conversation scroll-position memory and a one-tap button to jump to the latest message.
- Updated the application and native platform versions to `2.4.7`.

- 修复 E2EE 安全号码不一致：双方现在基于服务器发布的同一对身份公钥计算；文本外观及其额外密码仍与 E2EE 安全号码相互独立。
- 修复私聊视频通话只有声音、远端画面黑屏的问题；远端 LiveKit 媒体改用原生轨道绑定，并显式兼容移动端播放。
- 修复通话已经接通但计时器停留在 `00:00` 的事件竞态。
- 新增多图片发送：一次最多选择 20 张，保持选择顺序并显示逐张上传进度。
- 新增按账号、按会话保存屏幕滚动位置，以及一键跳到最新消息按钮。
- 应用及原生平台版本统一更新为 `2.4.7`。

---

# Historical entries from README.md

### 最近更新（v2.4.6）

- 文本外观现已明确定位为原有端对端加密之上的额外保险：消息正文先由共享额外密码加密并转换为所选外观，再进入私聊 E2EE（X25519 / ML-KEM-768）或群聊 Sender Key 加密链路。
- 私聊双方或群内所有成员需要自行约定并设置相同的额外密码；密码不会上传服务器或自动同步。
- 密码不一致时，原有 E2EE 和消息送达仍正常，但接收方只能看到文本外观密文，无法查看原文。
- 该功能不会替代、绕过或降级原有 E2EE；个人信息 > 消息隐私页面的 8 种语言说明已同步更新。

### 最近更新（v2.4.4）

- 修复额外加密锁定状态下错误显示“设置密码”的问题；现在显示“输入解锁密码”，并同步全部 8 种语言。

- 修复关闭额外文本外观加密时未验证密码的安全问题；现在即使已解锁，也必须重新输入正确的额外密码才能关闭。
- 文本外观现已隐藏协议元数据，发送中的本地缓存不再保留消息原文。
- 额外聊天记录加密已移至个人信息 > 消息隐私，并全局应用于所有聊天。

- 加密发送改为失败即停止，不再因加密或密钥分发错误回退为明文；消息会显示实际采用的 `PQ v2`、`X25519 ↓` 或 `SK vN`。
- 新增可选聊天记录额外密码、8 种文本外观编码，以及应用离开前台 5/15/30/60 分钟后的自动锁定。
- 未解锁或密码错误时仅显示文本外观密文；身份私钥与 Sender Key 由 Android Keystore 保护，并补齐 8 种语言界面。

#### v2.3.9

- 当服务端确认双方已是好友时，立即刷新好友列表并显示正确提示，兼容修复后的好友请求接口。

#### v2.3.8

- 修复扫码启动摄像头后左上角返回按钮无法退出的问题，退出时会立即停止并释放摄像头。
- 修复向已有好友重复发送添加请求会破坏好友关系的问题；搜索结果现在会明确标记“已是好友”。

- 新增本地聊天记录静态加密：使用 Android Keystore 中的设备专属密钥和 AES-256-GCM 加密，密文保存至独立 IndexedDB。
- 身份私钥及群聊 Sender Keys 迁移至系统安全存储，密钥无法随应用备份迁移到其他设备。
- 聊天明文仅保留在运行内存中，持久化前强制移除解密字段；私聊发送中的消息也不会短暂写入明文。
- 自动迁移并删除旧版 localStorage、sessionStorage 和 IndexedDB 中的明文密钥与聊天缓存，同时清理旧的未加密媒体缓存。
- 加密缓存按账号隔离并进行完整性验证，检测到损坏或篡改时安全丢弃，不回退到明文存储。

#### v2.3.3

- 发送语音消息录音期间保持屏幕唤醒，防止自动熄屏、锁屏后出现录音界面无法操作的问题。
- 语音消息最长限制为 120 秒，到达上限后自动停止；变声后的最终音频同样不会超过 120 秒。
- 离开聊天页面时自动释放录音器、计时器和麦克风资源，提高录音流程稳定性。

- 新增通话防休眠功能：私聊及群组的语音、视频通话期间保持屏幕常亮。
- 覆盖来电、呼出、连接中和已接通状态；通话结束或失败后自动恢复系统锁屏策略。
- 使用 Android 原生窗口唤醒标志实现，无需申请额外的后台唤醒锁权限。
- 全面更新会话保持策略，加入短期访问令牌自动刷新与旧会话平滑升级。
- WebSocket 增加鉴权确认、心跳超时检测、指数退避重连，并在网络切换或应用恢复前台时主动重连。
- 新增消息补偿同步与本地发送队列，离线消息可在恢复连接后续传，并通过客户端消息 ID 去重、对账。
- 保持离线状态下的本地账号和缓存数据；只有服务端明确撤销会话时才自动退出。
- 保留 v2.3.0 的 Google Pixel 全系列 WindowInsets 与安全区域适配。
- 应用版本更新至 2.3.2。

---

---

# Historical entries from README_EN.md

### What's New in v2.4.6

- Text appearance is now clearly documented as extra insurance above the existing end-to-end encryption: the shared extra password encrypts and renders the body first, followed by private-chat E2EE (X25519 / ML-KEM-768) or group Sender Key encryption.
- Both private-chat participants, or every group member, must agree on and configure the same extra password; it is never uploaded or synchronized.
- If passwords differ, E2EE and delivery still work, but recipients see only styled ciphertext and cannot read the original body.
- This feature never replaces, bypasses, or downgrades the original E2EE; the Profile > Message privacy explanation is updated in all eight UI languages.

### What's New in v2.4.4

- Fixed the locked extra-encryption dialog so it requests the unlock password instead of asking users to set one, across all eight languages.

- Fixed a security issue that allowed extra text-appearance encryption to be disabled without password verification; the correct extra password must now be re-entered even while unlocked.
- Text appearance now hides protocol metadata and optimistic caches no longer retain original message bodies.
- Extra message-history encryption moved to Profile > Message privacy and applies globally to all chats.

- Encrypted sends now fail closed instead of falling back to plaintext, and each message reports its actual `PQ v2`, `X25519 ↓`, or `SK vN` protocol.
- Added an optional chat-history password, eight presentation codecs, and automatic locking 5/15/30/60 minutes after leaving the foreground.
- Locked or incorrectly unlocked histories show presentation ciphertext only; identity private keys and Sender Keys are protected by Android Keystore, with complete UI copy in all eight languages.

#### v2.3.9

- Refreshes the friends list and shows the correct message when the server confirms the users are already friends, matching the repaired friend-request API.

#### v2.3.8

- Fixed the unresponsive back button after the QR scanner starts the camera; closing now stops and releases the camera immediately.
- Fixed duplicate friend requests to existing friends corrupting the friendship; search results now clearly show “Already friends.”

- Added encryption at rest for local chat history using a device-bound Android Keystore key and AES-256-GCM, with ciphertext stored in a dedicated IndexedDB database.
- Moved identity private keys and group Sender Keys into secure system-backed storage that cannot be restored onto another device with an app backup.
- Chat plaintext now remains in memory only; decrypted fields are stripped before persistence, including optimistic outgoing private messages.
- Added one-time migration and removal of legacy plaintext keys and chat caches from localStorage, sessionStorage, and IndexedDB, plus cleanup of the former unencrypted media cache.
- Encrypted caches are isolated per account and authenticated against tampering; invalid data is discarded without falling back to plaintext storage.

#### v2.3.3

- Keeps the screen awake while recording voice messages, preventing the recording UI from becoming unresponsive after automatic locking.
- Limits voice messages to 120 seconds and stops automatically at the limit; processed voice effects are also capped at 120 seconds.
- Releases the recorder, timers, and microphone when leaving a chat to improve recording stability.

- Added call sleep prevention: the screen stays awake during direct and group voice/video calls.
- Covers incoming, outgoing, connecting, and connected states, then restores the system screen-timeout policy when the call ends or fails.
- Uses Android's native window keep-screen-on flag without requesting an additional background wake-lock permission.
- Overhauled session persistence with automatic short-lived access-token refresh and seamless upgrades for legacy sessions.
- Added authenticated WebSocket readiness, heartbeat timeout detection, exponential-backoff reconnects, and recovery after network changes or app resume.
- Added catch-up message synchronization and a durable local outbox so queued messages resume after reconnect and reconcile by client message ID.
- Preserved local accounts and cached data while offline; automatic sign-out now occurs only after explicit server-side session revocation.
- Retained the v2.3.0 Google Pixel lineup WindowInsets and safe-area adaptations.
- Updated the app version to 2.3.2.

---
