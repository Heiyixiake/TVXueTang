# TV学堂（中文版 · 简洁版）

TV学堂是一个面向家庭的**儿童学习电视应用**：孩子在电视上做题、背题来赚取看电视的时间，家长用手机管理题目、查看学习记录和错题、修复电视权限。

这是从 LearnOnTV 精简而来的版本：**界面更简单、没有大模型 API 配置、不需要任何接口密钥**。题目由家长自己导入，或用 App 内置的一键提示词让豆包 / ChatGPT 等任意 AI 生成后粘贴导入。

> 仓库为 Public，安装包发布在固定 Release 标签 `xuetang-latest`，手机扫码即可下载。许可见 [LICENSE](./LICENSE)（个人非商业家庭使用）。

---

## 一、三端安装包

每次推送到 `main` 由 GitHub Actions 自动构建，覆盖发布到固定标签 `xuetang-latest`：

| 安装包 | 安装位置 | 固定直链 |
|---|---|---|
| `TVXueTang-TV.apk` | 智能电视 / 盒子 / 投影仪 | `https://github.com/Heiyixiake/TVXueTang/releases/download/xuetang-latest/TVXueTang-TV.apk` |
| `TVXueTang-Mobile.apk` | 安卓手机 / 平板（做题端） | `.../xuetang-latest/TVXueTang-Mobile.apk` |
| `TVXueTang-Parent.apk` | 安卓手机（家长端） | `.../xuetang-latest/TVXueTang-Parent.apk` |

包名与其它版本不同，可共存：`com.tvxuetang.tv` / `com.tvxuetang.mobile` / `com.tvxuetang.parent`。电视端二维码内容 = 家长端 apk 固定直链（集中在 `AppLinks.kt`）。应用内检查更新读 `main` 分支的 `update.json`。

---

## 二、快速开始

1. 把 `TVXueTang-TV.apk` 拷到 U 盘，插到电视上安装并打开。
2. 首次启动进入欢迎页，右侧二维码用手机扫码安装**家长端**。
3. 打开家长端，用无线 ADB 帮电视一键开启权限（悬浮窗 / 无障碍 / 使用情况等）。不同电视品牌操作一致：按提示输入电视 IP，点「开始修复」，电视弹框时用遥控器选「一律允许」。
4. 回到电视点「直接开始学习」，孩子即可答题。

完整交互层级见 [docs/interaction-flow.md](./docs/interaction-flow.md)。

---

## 三、核心功能

### 1. 两种奖励时间机制（家长端「奖励设置」可切换）

- **做题赚时长（默认）**：按题目难度奖励观看分钟数（默认简单 2 分钟、中等 3 分钟、难 5 分钟，可自定义），多学多赚，每天有观看上限（默认 40 分钟）。
- **每日配额**：每天完成固定轮次（默认 3 轮 × 5 题）即解锁当天固定观看时长。

还可以设置孩子练习的**年级**（一到六年级，不选则全部），以及是否自动朗读题目。

### 2. 内置题库

内置**语文、数学、英语 1–6 年级共 610 道题**（含 98 道填空题），打开即可按年级答题。题库源在 [`data/banks/`](./data/banks)，题库市场仓库为 `Heiyixiake/TVXueTang-banks`。

### 3. 题目导入（无需任何 API）

家长端「题库 → 导入」支持三种方式：

1. **AI 生成（推荐）**：点「复制出题提示词」→ 粘贴到豆包 / ChatGPT / DeepSeek 等任意 AI → 把生成的 JSON 粘贴回来 → 导入。
2. **粘贴 JSON 文本**：直接把符合格式的 JSON 粘进输入框。
3. **导入文件**：支持 `.json` / `.docx` / `.pdf` / `.txt` 或拖拽文件。

导入字段很宽容，支持 `q/题目`、`a/选项`、`k/答案序号`、`tip/讲解` 等中文或英文键名。

### 4. 学习记录与错题本

- **学习记录**：每天的做题数、正确率、观看时长统计。
- **错题本**：自动收集做错的题，支持反复复习。

---

## 四、精简说明

相比原版 LearnOnTV，本版本刻意**去掉**了以下复杂功能，界面更清爽：

- 大模型 API 配置与 App 内 AI 出题对话（改为「复制提示词 → 外部 AI → 粘贴导入」）
- AI 作文批改、多设备管理、第三方集成（Home Assistant / Telegram / n8n）、网课时段、大人豁免、应用黑白名单、强制休息等高级规则

底层代码保留完整以保证稳定性，只是不再作为入口呈现。

---

## 五、目录结构

```
app/native/app        Android TV / 手机平板端（Kotlin + 内置 WebView 学习页 app/web）
app/native/parent     家长端 App（无线 ADB 开启电视权限）
parent-ui             局域网家长管理面板（React → 构建产物输出到 admin/）
app/web               电视端内置学习页（严格 ES5，兼容老电视 WebView）
data/banks/           内置分级题库（语文/数学 1-6 年级）
data/seed.json        内置到 App 的 610 道题
update.json           应用内更新清单
```

本地构建需 JDK 17、Node.js 24、Gradle 8.14.3、Android SDK；先 `cd parent-ui && npm ci && npm test && npm run build`，再 `cd ../app/native && gradle assembleTvDebug assembleMobileDebug :parent:assembleDebug`。推送 `main` 后 CI 自动完成同样流程并发布安装包。

---

## 六、界面与流程改动记录

按时间倒序，记录已发布版本的界面 / 交互调整（完整交互层级仍见 [docs/interaction-flow.md](./docs/interaction-flow.md)）。

### 2026-12-17

- **答题与朗读标点按题目语言输出**：电视端学习脚本新增 `answerSeparator` / `speechSeparator`，`en-*` 英文题使用英文逗号与句号，中文题保持全角标点；修复英文题朗读仍混用中文标点的问题。
- **播放题目音频按钮文案入 i18n**：`app-quiz.js` 中硬编码的按钮文字改为读取 `quiz.playQuestionAudio`。
- **家长端导入提示词复制兼容局域网 HTTP**：改用 `copyText`（原生桥 → Clipboard API → `execCommand`），剪贴板不可用时弹出手动复制对话框；AI 出题卡片、规则页标题/副标题/提示与默认题库名全部走 `t()`（新增 `bank.t379`–`bank.t385`、`rules.t138`–`rules.t140`）。
- **家长端设置页拆包懒加载**：`SettingsPage` 改为独立异步分包，分组元数据抽到轻量 `settings-sections.ts` 留在入口包；入口体积由 ~880 KB 降至 ~729 KB，设置页独立分包 ~89 KB。
- **测试桩同步**：`feedback-flow.test.mjs` 补齐 `answerSeparator` / `speechSeparator` 模拟，`npm test` 全部通过。
- **家长端导航精简**：移除底部导航和「更多」弹层，所有入口整合进首页「常用管理」的 8 张卡片（奖励规则 / 题库管理 / 错题本 / 学情报告 / 弹窗提醒 / 权限修复 / 安全密码 / 设置）；子页面顶部提供返回按钮；页面切换增加淡出、淡入过渡动画。

### 2026-12-16

- **家长端首页重排**：从原先「孩子切换＋提示条＋双 tab＋数据卡＋功能列表＋近 7 天记录」全部堆叠，改为「状态卡为焦点 →『常用管理』2 列卡片网格（奖励规则 / 弹窗提醒 / 权限修复 / 题库管理 / 学情报告 / 安全密码）→ 学情速览单行 → 暂停管控」。删除与学情页重复的「近 7 天记录」长列表。题库页工具栏精简为「新增 / 导入 / 题库市场 / 更多」。
- **移除未接入的 AI 功能入口**：家长端删除「AI 出题 / 生成变式题 / AI 批改 / 自动补题」等需要模型 Key 的按钮与组件，改为纯本地功能（变式题入口改为跳转错题页）；底部导航的待批改红点、全局搜索的 AI 条目一并清除。题目导入仍支持「复制提示词 → 外部 AI → 粘贴导入」，不依赖任何 Key。
- **恢复填空题**：内置题库由 599 道全选择题重建为 610 道，其中恢复 98 道填空题（语文古诗接句、英语单词等）。电视端原本就有专门的填空作答页 `TvTextInputActivity`（支持系统输入法的语音输入），无需改动界面代码。英语题的 `en-US` 英文朗读标记保留。
- **遥控器焦点响应优化**：电视端焦点样式去掉 `scale()` 缩放与大范围阴影动画（老电视 WebView 软件渲染下会拖慢响应），改为即时内描边高亮；方向键移动焦点时缓存选项坐标，避免循环内重复触发布局重排。

### 2026-12-15

- **家长端下载源切国内**：电视端欢迎页 / 家长设置配对页的家长端 APK 二维码改为 Gitee 国内直链，GitHub Release 保留为备用文字链接，解决国内下载慢的问题。
- **配对页二维码可切换**：管理页支持在「家长端下载二维码」与「网页管理二维码」之间切换，并新增「重看新手引导」入口。
