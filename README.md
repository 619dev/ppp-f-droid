# PaperPhonePlus — Android 客户端

🌐 **其他语言 / Other Languages:** [English](README_EN.md)

> 本仓库是 [PaperPhonePlus](https://github.com/619dev/Paperphone-plus) 的 **Android 原生客户端**（Capacitor 打包），基于上游前端代码构建，用于 F-Droid 自由软件分发。

[![Upstream](https://img.shields.io/badge/上游仓库-619dev%2FPaperphone--plus-blue?logo=github)](https://github.com/619dev/Paperphone-plus)
[![React](https://img.shields.io/badge/React-19-blue)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](#)
[![Capacitor](https://img.shields.io/badge/Capacitor-8-green)](#)
[![Version](https://img.shields.io/badge/版本-2.8.5-orange)](package.json)
[![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-blue.svg)](LICENSE)


---

## 📖 项目简介

PaperPhonePlus 是一款微信风格的端对端加密即时通讯应用。本仓库为其 Android 原生客户端，使用 [Capacitor](https://capacitorjs.com/) 将 React + TypeScript 前端打包为 Android APK/AAB。

### 核心特性

| 功能 | 说明 |
|------|------|
| 🔐 端对端加密 | X25519 + XSalsa20-Poly1305，逐消息临时密钥及 Ed25519 签名 |
| ✅ 身份验证 | 基于共享文本外观密码的双向验证、身份变化提示及签名状态标记 |
| 🗝️ 安全本地密钥 | 身份私钥和群聊 Sender Keys 由 Android Keystore 保护，聊天缓存使用设备专属 AES-256-GCM 密钥加密 |
| 📹 视频/语音通话 | 私聊与群组会议统一使用 LiveKit SFU（最多 100 人），支持自由讨论与讲课模式 |
| 🎙️ 实时变声 | 语音消息 / 通话支持 3 档变声（0.8x / 1.0x / 1.2x） |
| 📱 会话保持 | 网络中断、普通鉴权失败或服务器地址变化时保留登录状态，仅在服务器明确撤销会话时退出 |
| 📴 离线访问 | 按账户缓存联系人、群组、聊天记录、朋友圈、时间线及媒体，断网时仍可浏览已缓存内容 |
| 👥 群聊 | 最多 2000 人群组，新消息使用 Sender Key 加密和身份签名，保留历史密钥版本 |
| 💬 消息功能 | 文字、图片、视频、文件、语音消息、消息引用、Emoji 面板、Telegram 贴纸包、已读状态 |
| 🌐 朋友圈 | 发动态（文字+图片/视频）、点赞、评论、标签可见性控制 |
| 📰 时间线 | 本服双列瀑布流、匿名发帖、按帖公开及只读跨服时间线 |
| 🔔 消息推送 | ntfy 自由软件通知，不依赖 Google Play 服务 |
| 🌐 多语言 | 中文、英文、日语、韩语、法语、德语、俄语、西班牙语 |
| 🔑 两步验证 | Google Authenticator 兼容 TOTP，8 个恢复码 |
| 📷 扫码 | 扫二维码添加好友、加入群聊 |

### 更新日志

完整版本更新记录已迁移至 [changelog.md](changelog.md)。

2.6.7 同步公共前端 `43cca72`。个人信息 → 账号删除中可设置连续 3、6、12、24 或 36 个月未登录后自动删除账号，默认 12 个月，也可输入密码立即删除。已启用双因素验证的用户可在登录页用验证器验证码重设密码，成功后撤销原有设备会话。两项功能均需部署 2.6.7 或更新的服务端。

2.6.6 同步公共前端 `79746d7`，新增持久化媒体缓存和离线图片复用，改进动态滚动位置恢复与上传进度。缓存保存媒体原始字节；私钥与消息缓存继续使用 Android Keystore 保护。

2.6.5 在连接和收到好友关系变更时刷新好友列表，在用户资料页提供添加和删除好友入口，并使用群成员公钥分发带签名的 Sender Key。

2.6.8 同步公共前端 `9cc5486`。统一使用 Lucide 界面图标，覆盖身份验证标记、群消息状态、通话、扫码、设置和表情面板。保留 Emoji 输入、最近使用记录和贴纸功能。

### 2.8.5 账号身份修复

同步公共客户端 `e77042e`。管理员在兼容服务端重置单个账号的身份后，可在一台受信设备上登录并登记新密钥。请重新验证联系人，使用旧身份加密的消息可能无法读取。

### 2.8.4 音视频端到端加密

同步公共客户端 `fae4b11`。本服语音、视频通话和群会议要求媒体端到端加密。应用显示加密状态，无法建立加密连接时停止接入。 请升级服务端和所有参会客户端。Android WebView 需要支持 Web Crypto、Worker 和 WebRTC 编码帧转换。

### 2.8.3 跨服会话和好友资料

同步公共客户端 `77fe11f`。跨服好友新增资料页、本服私有备注、在线状态、签名身份验证和安全号码。跨服私聊沿用统一会话界面，支持加密媒体、引用、输入提示、已读回执和同步自动删除。 请同步升级两端的服务端和客户端。跨服通话按钮仍隐藏。

### 2.8.0 视频封面与消息隐私

同步公共客户端 `2b58260`。时间线和朋友圈生成视频封面时跳过黑屏画面，找不到可用画面时仍可发布并显示占位图。文本外观锁定时，个人信息页显示可关闭的提醒。服务端开启跨服发布时，新建时间线贴文默认勾选跨服公开。

### 2.7.7 时间线与媒体缓存

同步公共客户端 `baeb638`。返回时间线时恢复阅读位置，列表与详情缓存可复用五分钟，也可手动刷新。重连后复用媒体缓存，Cache Storage 不可用时使用 IndexedDB。在「消息隐私」中手动解锁文本外观。

### 2.7.6 音视频通话依赖更新

同步公共客户端，将用于音视频通话的 LiveKit 客户端更新至 2.26.3。

### 2.7.3 跨服好友、群聊和时间线

同步公共客户端 `131b20d`。新增跨服好友、端到端加密跨服文字私聊及跨服群邀请和扫码入群。群附件上传前加密，时间线自动显示管理员启用的来源，音视频通话仍限本服。跨服功能需要部署支持相应接口的服务端（上游 2.7.2 或更新版本），并在管理后台配置 HTTPS 域名和来源。跨服群沿用原群聊、签名 Sender Key 和最多 2,000 人的成员名单。


### 账号与好友升级验证

请部署 2.6.7 或更新的上游服务端，其中包含好友修复 `d3e95fe` 和 `0d65d79`。从 2.7.0 起，管理员在后台按用户或全量修复双向好友记录。服务端继续提供好友接口和 `friendship_changed` 通知。群聊的新版密钥分发机制从本客户端 2.6.5 开始支持。使用更早版本的成员应升级客户端。

```bash
npm run test:security
npm run test:attachments
npm run test:media-cache
npm run test:i18n
npm run build
```

---

## 🔐 额外加密文本外观：工作原理与安全边界

这项功能是**建立在原有端到端加密（E2EE）之上的额外保险**，不是用文本外观代替 E2EE，也不会绕过或降低原有加密。私聊签名消息使用 X25519 密钥协商、XSalsa20-Poly1305 加密及 Ed25519 签名；群聊使用 Sender Key 加密及 Ed25519 签名。身份私钥和群聊 Sender Key 继续由 Android Keystore 保护。

启用后，发送的私聊消息按以下顺序处理。新群消息直接使用 Sender Key 加密和 Ed25519 签名。旧群消息如使用了文本外观加密，仍可用原密码读取。

1. 发送方先用私聊双方约定的额外密码处理消息正文。密码通过 PBKDF2-SHA-256（210,000 次迭代及随机盐）派生 AES-256-GCM 密钥；每条消息使用独立随机 IV，并通过认证标签校验完整性。
2. 额外加密后的完整数据帧（版本、盐、IV 和密文）再转换成所选的 8 种文本外观之一。这不是单纯替换字符的装饰效果，外观字符实际承载的是额外加密密文。
3. 客户端通过私聊端到端加密链路加密外观密文，并将结果与投递所需元数据一同发送。
4. 接收端执行相反流程：先用原有私聊 E2EE 解密消息，再还原文本外观数据，并用额外密码解密出正文。

额外密码不会上传、自动同步或由服务器分发。私聊双方必须设置相同密码。文本外观不需要一致：每条消息都会携带自己的外观类型标记，接收端会自动识别并还原发送方选择的外观。例如一方发送“与佛论禅”、另一方发送“韩文”，只要额外密码相同，双方都能正常解密；每个人的外观设置只决定自己发出的密文样式。密码缺失、仍处于锁定状态或密码不一致时，消息依然能够正常发送、接收并完成原有 E2EE 解密，但应用只能显示文本外观密文，无法显示原文。

应用不会持久保存额外密码：解锁后密码只保留在当前运行内存中，本地仅保存随机盐和用于验证密码是否正确的 AES-GCM 验证数据。用户可以立即锁定，也可在应用离开前台 5、15、30 或 60 分钟后自动锁定。登录后可在「消息隐私」中手动输入密码解锁。锁定期间显示外观密文。此额外层用于在原有 E2EE 之外增加一个独立的共享秘密；它不能替代强密码、设备锁、系统安全存储，也不能在设备已被完全控制且密码仍驻留内存时提供绝对保护。

## 🏗️ 技术架构

```
ppp-f-droid/
├── android/                  # Capacitor Android 原生工程
├── src/                      # React + TypeScript 前端源码
│   ├── App.tsx               # 路由 + 鉴权守卫
│   ├── index.css             # PaperPhone 设计系统（亮色/暗色与无障碍偏好）
│   ├── main.tsx              # React 入口
│   ├── api/                  # HTTP 客户端 + WebSocket 客户端
│   ├── components/           # UI 组件（TabBar、通话覆盖层、QR码等）
│   ├── contexts/             # React Context
│   ├── crypto/               # 加密模块
│   │   ├── ratchet.ts        # ECDH + XSalsa20-Poly1305 加密
│   │   ├── keystore.ts       # Android Keystore 私钥持久化
│   │   └── groupCrypto.ts    # 群组加密（Sender Key 协议）
│   ├── hooks/                # 自定义 Hooks
│   │   └── useGroupCall.ts   # LiveKit 群组会议与主持控制
│   ├── i18n/                 # 多语言支持
│   ├── pages/                # 页面组件
│   ├── store/                # Zustand 状态管理
│   └── utils/                # 工具函数
│       ├── messagePayload.ts # 消息正文与引用信息的兼容编码
│       ├── offlineCache.ts   # 按账户隔离的数据与媒体离线缓存
│       ├── stickerCache.ts   # Telegram 贴纸持久化缓存
│       └── session.ts        # 会话终止信号识别与安全退出
├── capacitor.config.ts       # Capacitor 配置
├── vite.config.ts            # Vite 构建配置
├── package.json              # 依赖管理
└── scripts/                  # F-Droid source checks and unsigned build
```

### 技术栈

- **前端框架**：React 19 + TypeScript 5.7
- **构建工具**：Vite 6
- **状态管理**：Zustand 5
- **原生桥接**：Capacitor 8（Android）
- **加密库**：libsodium-wrappers-sumo（WebAssembly，Curve25519 / XSalsa20-Poly1305）
- **兼容加密依赖**：保留 crystals-kyber-js；签名消息路径使用 X25519，当前注册接口的 `kem_pub` 实际承载 Ed25519 签名公钥，不代表已启用抗量子密钥注册。
- **视频通话**：LiveKit SFU（私聊与群组会议，媒体端到端加密）
- **推送通知**：ntfy（自由软件，不依赖 Google Play 服务）
- **UI 图标**：Lucide React
- **动画**：Lottie Web
- **二维码**：qrcode + jsqr

---

## 🚀 快速开始

### 前置要求

- [Node.js](https://nodejs.org/) ≥ 22
- [Android Studio](https://developer.android.com/studio) + Android SDK
- JDK 21（通过构建环境的 `JAVA_HOME` 或 Android Studio 的 Gradle JDK 设置指定）
- Android SDK Platform 36；当前 `minSdkVersion 24`、`targetSdkVersion 36`

### 安装与构建

```bash
# 1. 克隆仓库
git clone https://github.com/619dev/ppp-f-droid.git && cd ppp-f-droid

# 2. 安装依赖
npm ci

# 3. 构建前端
npm run build

# 4. 同步到 Android 工程
npx cap sync android

# 5. 在 Android Studio 中打开
npx cap open android
```

### 开发模式

在浏览器中开发前端。

```bash
npm run dev
```

在 Android 设备或模拟器上运行当前前端构建。

```bash
npm run build
npx cap run android
```

> **注意**：浏览器开发服务器默认将 `/api` 和 `/ws` 转发到本机 3000 端口。使用其他后端时，可在登录页填写兼容服务端的 HTTPS 地址。

---

## 🔧 配置说明

### Capacitor 配置

核心配置位于 [capacitor.config.ts](capacitor.config.ts)：

| 配置项 | 值 | 说明 |
|--------|-----|------|
| `appId` | `com.fm619.paperphoneplus` | Android 应用包名 |
| `appName` | `PaperPhonePlus` | 应用显示名称 |
| `webDir` | `dist` | 前端构建输出目录 |
| `server.androidScheme` | `https` | WebRTC 和 crypto API 需要 HTTPS |

### ntfy 通知配置

F-Droid 版通过 ntfy 接收通知；请使用自由软件 ntfy 客户端及兼容服务端配置。登录后应用会尝试注册服务器提供的通知主题。请在「个人信息」中查看主题，并在 ntfy 客户端订阅。

### 构建 Release APK/AAB

```bash
# 构建前端
npm run build

# 同步到 Android 工程
npx cap sync android

# 检查 Android 原生代码并构建测试包
cd android
./gradlew --no-daemon assembleDebug lintRelease

# 构建未签名发布包，由 F-Droid 从源码构建并签名
./gradlew --no-daemon assembleRelease

# 如需未签名的 Android App Bundle
./gradlew --no-daemon bundleRelease
```

### F-Droid 构建

版本为 `2.8.5`（`versionCode 28005`）。仅保留 ntfy 通知，不包含 FCM、Google 服务插件、OneSignal 或发布签名密钥。正式构建启用 R8，原生库仅允许 `arm64-v8a`。运行 `npm run check:fdroid` 检查源码，运行 `sh scripts/build-fdroid.sh` 构建未签名 APK。

本仓库的 F-Droid 构建元数据指定 `2.8.5`（`28005`），构建固定到 `v2.8.5` 对应源码。GitHub 发布页提供本机发布密钥签名的 APK 和未签名构建；F-Droid 从源码独立构建并使用自己的签名，两种渠道不能直接覆盖安装。

下载：[GitHub Release v2.8.5](https://github.com/619dev/ppp-f-droid/releases/tag/v2.8.5)。F-Droid 原收录记录见 [GitLab MR !44373](https://gitlab.com/fdroid/fdroiddata/-/merge_requests/44373)。自动更新检查以 Git 标签为依据。

---

## 🔗 相关项目

| 项目 | 说明 |
|------|------|
| [Paperphone-plus](https://github.com/619dev/Paperphone-plus) | 上游主仓库（前端 + 后端） |
| [ppp-win](https://github.com/619dev/ppp-win) | Windows 桌面客户端 |
| [ppp-mac](https://github.com/619dev/ppp-mac) | Mac 桌面客户端 |

---

## 🔒 安全模型

- 身份私钥、群组 Sender Key 和身份信任记录由 Android Keystore 支持的原生安全存储保护；聊天缓存按账户加密，解密正文仅保留在运行内存中。
- 私聊使用逐消息临时 X25519 密钥和 XSalsa20-Poly1305 加密，Ed25519 签名绑定发件人、收件人、消息类型及密文；群聊签名还绑定群组、密钥版本及消息上下文。
- 私聊双向验证使用共享文本外观密码保护挑战和回执。群消息签名以服务端公布的公钥为校验依据，成员变更时轮换 Sender Key。
- 服务器可见密文、公开身份/签名密钥及投递元数据。新版客户端在上传前加密群图片、视频、语音和文件。旧群附件和私聊附件沿用原有上传方式。
- 详细协议、安全边界和人工验收步骤见 [tests/README.md](tests/README.md)。

---

## 📄 开源许可

本项目基于 [GNU Affero General Public License v3.0 (AGPL-3.0)](LICENSE) 开源，与上游仓库 [619dev/Paperphone-plus](https://github.com/619dev/Paperphone-plus) 保持一致。

简而言之：
- ✅ 个人和企业均可自由部署和使用
- ✅ 允许修改代码
- ⚠️ 修改后通过网络提供服务时，必须公开修改后的源代码
- ⚠️ 衍生作品必须使用相同协议（AGPL-3.0）
- ⚠️ 必须保留原始版权声明和许可信息

完整协议文本请参阅 [LICENSE](LICENSE) 文件。

---

## 🤝 贡献

欢迎通过 Issue 和 Pull Request 参与贡献！

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/your-feature`)
3. 提交更改 (`git commit -m 'Add your feature'`)
4. 推送到分支 (`git push origin feature/your-feature`)
5. 创建 Pull Request

---

## 📬 联系方式

- Telegram 群组：https://t.me/+vHJtvWJY_gEyMTUx
- 上游仓库 Issues：https://github.com/619dev/Paperphone-plus/issues
