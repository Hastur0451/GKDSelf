import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.miui.packageinstaller',
  name: '应用包管理组件',
  groups: [
    {
      key: 7,
      name: '功能类-放弃开启安全守护',
      desc: '安装界面提示开启安全守护时勾选30天不再提示并放弃',
      fastQuery: true,
      actionMaximum: 1,
      activityIds:
        'com.miui.packageInstaller.ui.normalmode.InstallProgressActivity',
      rules: [
        {
          key: 0,
          matches: '[text="30天内不再提示"][checked=false]',
        },
        {
          preKeys: [0],
          key: 1,
          matches: '[text="放弃"]',
        },
      ],
    },
    {
      key: 13,
      name: '功能类-自动安装/更新应用',
      desc: '自动点击继续安装/更新并在完成后点击完成（关闭安全验证后风险自负）',
      matchRoot: true,
      fastQuery: true,
      actionMaximum: 1,
      rules: [
        {
          key: 0,
          name: '点击[继续安装]/[继续更新]',
          activityIds: [
            'com.miui.packageInstaller.NewInstallerPrepareActivity',
            'com.miui.packageInstaller.ui.InstallPrepareAlertActivity',
          ],
          excludeMatches:
            '[text="已了解此应用存在风险"][checked=false][visibleToUser=true]',
          matches:
            '@FrameLayout[clickable=true] > LinearLayout[childCount=1] > [text^="继续" || text^="仍然"][text.length=4][visibleToUser=true]',
        },
        {
          preKeys: [0],
          key: 1,
          name: '点击[完成]',
          activityIds:
            'com.miui.packageInstaller.ui.normalmode.InstallProgressActivity',
          excludeMatches: '[text*="安装失败"]',
          matches: '[text="完成"]',
        },
      ],
    },
    {
      key: 14,
      name: '功能类-自动允许应用安装软件',
      desc: '自动勾选记住选择并允许应用安装软件',
      fastQuery: true,
      actionMaximum: 1,
      activityIds: [
        'com.miui.packageInstaller.ui.InstallPrepareAlertActivity',
        'com.miui.packageInstaller.NewInstallerPrepareActivity',
      ],
      rules: [
        {
          key: 0,
          name: '点击[记住我的选择]',
          matches: [
            '[text^="是否允许"][text*="安装应用"][visibleToUser=true]',
            'CheckBox[text="记住我的选择"][checked=false][visibleToUser=true]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '点击[允许]',
          matches: '[text="允许"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 16,
      name: '功能类-关闭备案信息弹窗',
      desc: '未备案应用提示弹窗自动点击[继续安装]',
      actionMaximum: 1,
      rules: [
        {
          fastQuery: true,
          activityIds: [
            'com.miui.packageInstaller.ui.InstallPrepareAlertActivity',
            'com.miui.packageInstaller.NewInstallerPrepareActivity',
          ],
          matches: ['[text$="备案信息"]', '[text="继续安装"]'],
        },
      ],
    },
    {
      key: 17,
      name: '功能类-无视风险继续安装',
      desc: '风险应用提示页自动选择无视风险继续安装并授予单次安装授权',
      fastQuery: true,
      actionMaximum: 1,
      activityIds: 'com.miui.packageInstaller.NewInstallerPrepareActivity',
      rules: [
        {
          key: 0,
          matches: '@[clickable=true] >2 [text="无视风险继续安装"]',
        },
        {
          preKeys: [0],
          key: 1,
          matches: '[text="继续"]',
        },
        {
          preKeys: [1],
          key: 2,
          matches:
            '@[clickable=true][desc="更多"] > [vid="action_menu_item_child_icon"]',
        },
        {
          preKeys: [2],
          key: 3,
          matches: '@[clickable=true] >(1,2) [text="单次安装授权"]',
        },
      ],
    },
    {
      key: 18,
      name: '功能类-自动勾选[已了解此应用存在风险]',
      desc: '风险应用安装准备页自动勾选风险确认框',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.miui.packageInstaller.NewInstallerPrepareActivity',
          matches:
            '[text="已了解此应用存在风险"][checked=false][visibleToUser=true]',
        },
      ],
    },
  ],
});
