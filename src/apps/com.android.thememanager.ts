import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.android.thememanager',
  name: '主题壁纸',
  groups: [
    {
      key: 1,
      name: '分段广告-信息流广告',
      desc: '关闭主题/壁纸信息流广告（第二段需配合开启[智能服务]对应规则）',
      fastQuery: true,
      rules: [
        {
          activityIds: [
            '.ThemeResourceProxyTabActivity',
            '.module.detail.view.ThemeDetailActivity',
            '.module.detail.view.WidgetDetailActivity',
            '.v9.WallpaperSubjectActivity',
          ],
          matches: '[vid="ad_close_btn"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 2,
      name: '全屏广告-弹窗广告',
      desc: '关闭主题商店启动弹窗广告',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          action: 'clickCenter',
          activityIds: [
            'com.android.thememanager.ThemeResourceTabActivity',
            'com.android.thememanager.ThemeResourceProxyTabActivity',
          ],
          matches: 'ImageView[vid="cancel"][desc="关闭"]',
        },
      ],
    },
    {
      key: 3,
      name: '局部广告-右下角悬浮窗广告',
      desc: '关闭首页右下角悬浮活动广告',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          activityIds: [
            'com.android.thememanager.ThemeResourceTabActivity',
            'com.android.thememanager.ThemeResourceProxyTabActivity',
          ],
          matches: '[vid="close"]',
        },
      ],
    },
  ],
});
