import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.android.calendar',
  name: '小米日历',
  groups: [
    {
      key: 1,
      name: '分段广告-卡片广告',
      desc: '关闭日历首页广告卡片（第二段需配合开启[智能服务]对应规则）',
      rules: [
        {
          fastQuery: true,
          activityIds: '.homepage.AllInOneActivity',
          matches: '[vid="close"][desc="关闭广告卡片"][visibleToUser=true]',
        },
      ],
    },
  ],
});
