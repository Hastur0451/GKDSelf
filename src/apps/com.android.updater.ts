import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.android.updater',
  name: '系统更新',
  groups: [
    {
      key: 0,
      name: '功能类-不开启自动更新',
      desc: '弹出开启智能更新询问时点击暂不开启',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: ['.MainActivity', '.UpdateActivity'],
          matches: [
            '[vid="alertTitle"][text="开启智能更新" || text="Install automatically?"]',
            '[id="android:id/button2"][text="暂不开启" || text="No"]',
          ],
        },
      ],
    },
    {
      key: 1,
      name: '功能类-流量更新点击继续下载',
      desc: '移动网络下载系统更新包时自动点击继续下载',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.android.updater.UpdateActivity',
          matches: [
            '[text^="您当前正在使用数据网络，继续下载可能会产生流量费用"]',
            '[text="继续下载"]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '功能类-不开启流量自动更新',
      desc: '询问开启数据网络自动下载时点击不开启',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.android.updater.UpdateActivity',
          matches: ['[text="开启数据网络自动下载"]', '[text="不开启"]'],
        },
      ],
    },
  ],
});
