# GKD 自用去广告规则 (小米 / HyperOS 优化)

基于官方 [gkd-kit/subscription-template](https://github.com/gkd-kit/subscription-template) 规范编写，面向**日常均衡防误触**场景的 GKD 订阅工程。

## 规则构成

### 1. 默认开关策略（均衡日常）
- **默认开启**：
  - `开屏广告`（含全局开屏识别 + 小米音乐开屏）
  - `全屏广告`（含主流广告 SDK 插屏弹窗 + 小米生态全屏弹窗）
  - `青少年模式`（全局青少年/未成年弹窗关闭）
- **默认关闭（可在 GKD 订阅分类中按需一键开启）**：
  - `更新提示`、`局部广告`、`分段广告`、`评价提示`、`通知提示`、`权限提示`、`功能类`、`其他`

### 2. 全局规则 (`src/globalGroups.ts`)
- **开屏广告-全局**：识别常见「跳过 / Skip / 互动广告」按钮、字节/穿山甲无字开屏，以及穿山甲（`tt_splash_skip_btn`）、快手联盟（`ksad_*`）、优量汇（`gdt_*`）、百青藤（`baidu_mobads_*`）、倍孜（`beizi_ad_skip`）等 SDK 专属跳过控件；内置搜索框、隐私协议、片头跳过等防误触黑名单与排他规则。
- **全屏广告-主流SDK插屏广告-全局**：自动关闭穿山甲、快手联盟、优量汇、百青藤、Sigmob、TopOn 等第三方广告 SDK 的插屏弹窗。
- **青少年模式-全局** / **更新提示-全局**：跨应用通用弹窗清理，默认排除易误触 App 与系统安装器。

### 3. 小米 / Redmi (MIUI / HyperOS) 专项规则 (`src/apps/`)
已覆盖 19 个常见系统与生态应用：
- 智能服务 (`com.miui.systemAdSolution`)、小米应用商店 (`com.xiaomi.market`)、小米浏览器 (`com.android.browser`)
- 小米音乐 (`com.miui.player`)、小米视频 (`com.miui.video`)、主题壁纸 (`com.android.thememanager`)
- 小米日历 (`com.android.calendar`)、安全服务/手机管家 (`com.miui.securitycenter`)、应用包管理组件 (`com.miui.packageinstaller`)
- 系统服务组件 (`com.miui.securityadd`)、小米云服务 (`com.miui.cloudservice`)、下载管理 (`com.android.providers.downloads.ui`)
- 系统更新 (`com.android.updater`)、小米社区 (`com.xiaomi.vipaccount`)、小米商城 (`com.xiaomi.shop`)
- 小米有品 (`com.xiaomi.youpin`)、小米游戏中心 (`com.xiaomi.gamecenter`)、米家 (`com.xiaomi.smarthome`)、小米运动健康 (`com.mi.health`)

> 提示：若开启了浏览器/日历/主题壁纸/小米视频的「分段广告」，建议同步在 GKD 中开启 **智能服务 (`com.miui.systemAdSolution`)** 的规则以完成第二段「不感兴趣」点击。

---

## 导入手机 GKD 使用

### 方式 A：直接导入本地编译好的文件（最省心）
1. 将本仓库的 `dist/gkd.json5` 发送到手机存储。
2. 打开手机端 **GKD** -> 底部 **订阅** -> 右下角 **`+`** -> **从本地文件导入** -> 选择 `gkd.json5`。

### 方式 B：推送到 GitHub 作为在线订阅（推荐长期维护）
1. 在 GitHub 新建一个仓库并推送本项目代码。
2. 在 GitHub 仓库的 **Settings -> Actions -> General -> Workflow permissions** 中开启 **Read and write permissions**。
3. 在 **Actions -> `build_release`** 点击 **Run workflow**，会自动生成新版本并提交 `dist/`。
4. 在手机 GKD 中导入订阅链接：
   - GitHub Raw：`https://raw.githubusercontent.com/Hastur0451/GKDSelf/main/dist/gkd.json5`
   - 国内加速镜像：`https://fastly.jsdelivr.net/gh/Hastur0451/GKDSelf@main/dist/gkd.json5`

---

## 本地开发与校验命令

环境要求：Node.js `>= 22`（WasmGc 选择器校验依赖）。

```powershell
# 安装依赖
npm.cmd install

# 校验 TypeScript 类型与所有 GKD 选择器语法
npm.cmd run check

# ESLint + Prettier 格式检查与自动修复
npm.cmd run lint

# 编译生成 dist/gkd.json5 与 dist/gkd.version.json5
npm.cmd run build
```

---

## 自己新增 App 规则速查

1. 在手机 GKD 开启悬浮窗/音量键抓快照，在广告页抓取快照并分享或连接电脑打开 [i.gkd.li](https://i.gkd.li/device) 查看控件属性（`vid`、`text`、`desc`、`activityId`）。
2. 在 `src/apps/<应用包名>.ts` 新建文件（直接复制现有文件改包名和规则即可，`scripts/build.ts` 会自动批量导入）。
3. 常用选择器速查：
   - 属性匹配：`[vid="close_btn"][visibleToUser=true]`、`[text="跳过"]`、`[text^="关闭"]`、`[text*="广告"]`
   - 关系匹配：`>`（直接子元素）、空格（后代）、`+`（紧邻后兄弟）、`-`（前兄弟）、`<`（向上查找祖先）
   - 指定点击目标：`@[clickable=true] > [text="关闭"]`（通过文字定位并点击外层可点击容器）
   - 性能优化：尽量使用 `[vid="..."]` 或 `[text="..."]` 并开启 `fastQuery: true`。
4. 修改后执行 `npm.cmd run check && npm.cmd run build`，重新导入 `dist/gkd.json5` 即可。
