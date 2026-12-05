// 全局规则基础黑名单（无广告工具、浏览器、系统核心工具及易误触应用）
export const blackListAppIDs: string[] = [
  // 基础高频工具 & 通信
  'com.tencent.mm', // 微信
  'li.songe.gkd', // GKD
  'com.eg.android.AlipayGphone', // 支付宝
  'com.tencent.wetype', // 微信输入法
  'com.tmri.app.main', // 交管12123
  'com.github.android', // GitHub
  'org.telegram.messenger', // Telegram
  'com.twitter.android', // X (Twitter)
  'com.openai.chatgpt', // ChatGPT
  'com.deepseek.chat', // DeepSeek

  // 浏览器（网页内容包含“跳过”“更新”等字样极易误触）
  'com.android.chrome', // Chrome
  'com.microsoft.emmx', // Edge
  'org.mozilla.firefox', // Firefox
  'org.mozilla.firefox_beta', // Firefox Beta
  'org.mozilla.fenix', // Firefox Nightly
  'org.mozilla.focus', // Firefox Focus
  'com.quark.browser', // 夸克浏览器
  'mark.via', // Via 浏览器
  'mark.via.gp', // Via 浏览器 Google Play 版
  'com.mmbox.xbrowser', // X 浏览器
  'com.mmbox.xbrowser.pro', // X 浏览器 Google Play 版
  'com.mycompany.app.soulbrowser', // Soul 浏览器

  // 开源工具 / 代理 / 文件 / 权限工具
  'moe.shizuku.privileged.api', // Shizuku
  'com.termux', // Termux
  'bin.mt.plus', // MT 管理器
  'ru.zdevs.zarchiver', // ZArchiver
  'ru.zdevs.zarchiver.pro', // ZArchiver Pro
  'me.zhanghai.android.files', // 质感文件
  'org.localsend.localsend_app', // LocalSend
  'com.x8bit.bitwarden', // Bitwarden
  'com.github.kr328.clash', // Clash for Android
  'com.github.metacubex.clash.meta', // Clash Meta for Android
  'com.v2ray.ang', // v2rayNG
  'com.v2ray.v2fly', // v2flyNG
  'moe.nb4a', // NekoBox
  'io.nekohasekai.sfa', // sing-box
  'com.adguard.android', // AdGuard
  'com.rosan.installer.x', // installerX
  'com.rosan.installer.x.revived', // installerX Revived
  'io.legado.app.release', // 阅读
  'com.valvesoftware.android.steam.community', // Steam
  'com.google.android.youtube', // YouTube
  'com.spotify.music', // Spotify
  'com.xunmeng.pinduoduo', // 拼多多

  // 小米 / HyperOS 内置无广告或易误触工具组件
  'com.android.settings', // 系统设置
  'com.android.camera', // 相机
  'com.android.mms', // 短信
  'com.android.deskclock', // 时钟
  'com.android.fileexplorer', // 文件管理
  'com.android.soundrecorder', // 录音机
  'com.android.email', // 电子邮件
  'com.android.calendar', // 小米日历
  'com.miui.video', // 小米视频
  'com.miui.gallery', // 小米相册
  'com.miui.mediaeditor', // 小米相册-编辑
  'com.miui.notes', // 小米笔记
  'com.miui.weather2', // 小米天气
  'com.miui.calculator', // 小米计算器
  'com.miui.screenrecorder', // 屏幕录制
  'com.miui.compass', // 指南针
  'com.miui.cleanmaster', // 垃圾清理
  'com.miui.huanji', // 小米换机
  'com.miui.newmidrive', // 小米云盘
  'com.miui.voiceassist', // 小爱同学
  'com.miui.securitymanager', // 手机管家权限组件
  'com.miui.creation', // 小米创作
  'com.xiaomi.scanner', // 小米扫一扫
  'com.duokan.phone.remotecontroller', // 万能遥控
  'com.mfashiongallery.emag', // 小米画报
  'cn.wps.moffice_eng.xiaomi.lite', // 小米文档查看器
];

// 开屏广告黑名单
export const openAdBlackListAppIDs = new Set([
  ...blackListAppIDs,
  'com.taptap', // TapTap
  'com.sankuai.meituan', // 美团（存在页面元素误触）
]);

// 主流广告 SDK 插屏弹窗黑名单
export const sdkAdBlackListAppIDs = new Set([
  ...blackListAppIDs,
  'com.miui.packageinstaller', // 应用包管理组件
  'com.android.packageinstaller', // 软件包安装程序
  'com.google.android.packageinstaller', // Google 软件包安装程序
]);

// 更新提示黑名单
export const updateBlackListAppIDs = new Set([
  ...blackListAppIDs,
  'com.miui.packageinstaller', // 应用包管理组件
  'com.android.packageinstaller', // 软件包安装程序
  'com.google.android.packageinstaller', // Google 软件包安装程序
  'com.oplus.appdetail', // 应用安装器
  'com.jingdong.app.mall', // 京东
  'com.netease.uuremote', // UU 远程（不更新会强制退出）
  'com.zhjy.study', // 智慧职教（不更新会强制退出）
]);

// 青少年模式黑名单
export const youthBlackListAppIDs = new Set([
  ...blackListAppIDs,
  'com.netease.cloudmusic', // 网易云音乐（易误触）
  'com.zhihu.android', // 知乎（易误触）
  'com.luna.music', // 汽水音乐（易误触）
  'com.baidu.tieba', // 百度贴吧
  'com.android.bankabc', // 中国农业银行
  'com.autonavi.minimap', // 高德地图
  'com.baidu.netdisk', // 百度网盘
  'com.jingdong.app.mall', // 京东
  'com.max.xiaoheihe', // 小黑盒
  'com.MobileTicket', // 铁路 12306
  'com.sinovatech.unicom.ui', // 中国联通
  'com.sdu.didi.psnger', // 滴滴出行
  'com.sankuai.meituan', // 美团
  'com.taobao.idlefish', // 闲鱼
  'com.tencent.mobileqq', // QQ
  'com.alibaba.android.rimet', // 钉钉
  'com.taptap', // TapTap
  'com.coolapk.market', // 酷安
  'com.xunlei.downloadprovider', // 迅雷
  'com.taobao.taobao', // 淘宝
  'com.xingin.xhs', // 小红书
  'com.ct.client', // 中国电信
  'me.ele', // 饿了么
  'com.tencent.qqmusic', // QQ 音乐
]);

// 系统应用默认不启用全局规则，下列白名单可按需让全局规则对特定系统应用生效
export const whiteListAppIDs: string[] = [];

// 开屏广告白名单（小米系统带广告应用）
export const openAdWhiteListAppIDs = new Set([
  ...whiteListAppIDs,
  'com.miui.systemAdSolution', // 智能服务
  'com.xiaomi.market', // 小米应用商店
  'com.android.browser', // 小米浏览器
  'com.android.thememanager', // 主题壁纸
  'com.xiaomi.gamecenter', // 小米游戏中心
  'com.xiaomi.shop', // 小米商城
  'com.xiaomi.youpin', // 小米有品
  'com.xiaomi.vipaccount', // 小米社区
]);

// SDK 广告白名单
export const sdkAdWhiteListAppIDs = new Set([
  ...whiteListAppIDs,
  'com.miui.systemAdSolution', // 智能服务
]);

// 更新提示白名单
export const updateWhiteListAppIDs = new Set([...whiteListAppIDs]);

// 青少年模式白名单
export const youthWhiteListAppIDs = new Set([...whiteListAppIDs]);
