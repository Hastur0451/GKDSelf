import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.miui.systemAdSolution',
  name: '智能服务',
  groups: [
    {
      key: 2,
      name: '分段广告-为什么不希望看到这条推广',
      desc: '关闭系统广告后自动点击"不感兴趣" -> "广告密集"',
      activityIds: [
        'com.xiaomi.ad.feedback',
        'com.android.thememanager.module.detail.view.ThemeDetailActivity',
        'com.android.thememanager.ThemeResourceProxyTabActivity',
        'com.android.calendar.homepage.AllInOneActivity',
      ],
      rules: [
        {
          key: 0,
          fastQuery: true,
          anyMatches: [
            '[text="不感兴趣"][clickable=true]',
            '@[clickable=true] > [text="不感兴趣"][clickable=false][visibleToUser=true]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          fastQuery: true,
          anyMatches: [
            '[text="广告密集"][clickable=true]',
            '@[clickable=true] > [text="广告密集"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
  ],
});
