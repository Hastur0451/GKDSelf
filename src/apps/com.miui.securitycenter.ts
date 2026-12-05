import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.miui.securitycenter',
  name: '安全服务/小米手机管家',
  groups: [
    {
      key: 10,
      name: '功能类-USB安装应用自动点击[继续安装]',
      desc: 'ADB/USB 安装应用确认弹窗自动点击继续安装',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.miui.permcenter.install.AdbInstallActivity',
          matches: '[text="继续安装"]',
        },
      ],
    },
    {
      key: 11,
      name: '功能类-禁止获取定位',
      desc: '手机管家请求获取位置信息时自动点击不同意',
      rules: [
        {
          fastQuery: true,
          activityIds: [
            'com.miui.securityscan.MainActivity',
            'com.miui.permcenter.permissions.SystemAppPermissionDialogActivity',
          ],
          matches: [
            '[id="com.miui.securitycenter:id/title"][text="获取位置信息"]',
            '[text="不同意"]',
          ],
        },
      ],
    },
    {
      key: 12,
      name: '功能类-使用返回退出时直接点击[退出]',
      desc: '退出手机管家时忽略体检优化或存储空间预警弹窗',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.miui.securityscan.MainActivity',
          matches: [
            '[text="体检优化" || text="存储空间预警"][visibleToUser=true]',
            '[text="退出"][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '功能类-电量已低于20%弹窗点击[知道了]',
      desc: '低电量提示弹窗自动点击知道了',
      rules: [
        {
          fastQuery: true,
          matches: '@[text="知道了"] + [text="省电模式"]',
        },
      ],
    },
    {
      key: 14,
      name: '功能类-高敏感权限自动确定',
      desc: '自动勾选[我已知晓可能存在的风险]并在倒计时后点击[确定]',
      fastQuery: true,
      activityIds: [
        'com.miui.permcenter.privacymanager.SpecialPermissionInterceptActivity',
        'com.miui.permcenter.privacymanager.DeviceManagerApplyActivity',
      ],
      rules: [
        {
          key: 0,
          matches: [
            '[text="我已知晓可能存在的风险，并自愿承担可能导致的后果"]',
            '@[vid="check_box"][checked=false]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          matches: '[text="确定"]',
        },
      ],
    },
    {
      key: 15,
      name: '功能类-应用信息页自启动提示',
      desc: '开启/关闭自启动确认弹窗自动处理',
      fastQuery: true,
      activityIds: 'com.miui.appmanager.ApplicationsDetailsActivity',
      rules: [
        {
          key: 0,
          action: 'back',
          matches: '[text^="开启自启动"]',
        },
        {
          key: 1,
          matches: ['[text^="关闭自启动后将导致"]', '[text="关闭"]'],
        },
      ],
    },
    {
      key: 16,
      name: '功能类-自动允许分享文件',
      desc: '允许应用通过分享获取手机文件',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.miui.wakepath.ui.ConfirmStartActivity',
          matches: ['[text="分享文件"]', '[text="允许"]'],
        },
      ],
    },
    {
      key: 17,
      name: '功能类-自动关闭SIM卡安全保护验证提示',
      desc: 'SIM卡安全保护验证成功弹窗自动点击确定',
      rules: [
        {
          fastQuery: true,
          activityIds: [
            'com.miui.simlock.activity.SuccessDialogActivity',
            'com.miui.simlock.activity.SuccessDialogNormalActivity',
          ],
          matches: ['[text="SIM卡安全保护验证成功"]', '[text="确定"]'],
        },
      ],
    },
  ],
});
