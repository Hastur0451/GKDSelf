import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.xiaomi.gamecenter',
  name: '小米游戏中心',
  groups: [
    {
      key: 1,
      name: '局部广告-首页右侧悬浮广告',
      desc: '关闭首页右侧悬浮活动广告',
      rules: [
        {
          activityIds: 'com.xiaomi.gamecenter.ui.MainTabActivity',
          matches:
            '[id="com.xiaomi.gamecenter:id/ad_view"] + [id="com.xiaomi.gamecenter:id/close_btn"]',
        },
      ],
    },
  ],
});
