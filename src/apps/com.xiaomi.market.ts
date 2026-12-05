import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.xiaomi.market',
  name: '小米应用商店',
  groups: [
    {
      key: 0,
      name: '全屏广告-弹窗广告',
      desc: '关闭应用商店开屏/首页弹窗活动广告',
      matchRoot: true,
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          action: 'clickCenter',
          activityIds: ['.ui.FloatWebActivity', '.ui.HomeFloatWebActivity'],
          matches:
            '@Button[text="关闭" || desc="关闭"][clickable=true][visibleToUser=true] <<n [vid="webview"]',
        },
      ],
    },
    {
      key: 9,
      name: '局部广告-卡片广告',
      desc: '关闭更新列表页面底部提示卡片',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.xiaomi.market.ui.UpdateListActivity',
          matches: '[id="com.xiaomi.market:id/iv_close_tip"]',
        },
      ],
    },
    {
      key: 10,
      name: '功能类-忽略升级',
      desc: '应用升级界面自动点击展开并忽略本次升级',
      fastQuery: true,
      activityIds: 'com.xiaomi.market.ui.UpdateListActivity',
      rules: [
        {
          key: 1,
          excludeMatches: '[text="忽略本次"][visibleToUser=true]',
          matches: '[vid="expand_button"][visibleToUser=true]',
        },
        {
          preKeys: [1],
          key: 2,
          matches: '[text="忽略本次"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 11,
      name: '权限提示-通知权限',
      desc: '关闭升级软件后或首页的通知权限申请弹窗',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          name: '升级软件后的"开启推送"弹窗',
          activityIds: '.ui.UpdateListActivity',
          matches:
            '[vid="dialog_cancel" || text="不再提醒"][visibleToUser=true]',
        },
        {
          key: 1,
          name: '开启通知栏提醒',
          matchTime: 10000,
          activityIds: '.business_ui.main.MarketTabActivity',
          matches: ['[text="开启通知栏提醒"]', '[text="不了，谢谢"]'],
        },
      ],
    },
    {
      key: 12,
      name: '局部广告-个性化推荐卡片',
      desc: '关闭首页悬浮个性化推荐卡片',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.xiaomi.market.business_ui.main.MarketTabActivity',
          matches: '[id="com.xiaomi.market:id/close_float_recommend"]',
        },
      ],
    },
    {
      key: 13,
      name: '功能类-自动点击[查看全部升级]',
      desc: '进入应用升级页面自动展开全部可升级应用',
      actionMaximum: 1,
      rules: [
        {
          fastQuery: true,
          activityIds: [
            'com.xiaomi.market.ui.UpdateListActivity',
            '.ui.UpdateAppsActivity',
          ],
          matches:
            '@[clickable=true] > [text^="查看全部升级" || text^="查看全部更新"]',
        },
      ],
    },
    {
      key: 14,
      name: '功能类-移动数据更新弹窗点击继续',
      desc: '使用流量升级应用时自动点击继续',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.xiaomi.market.ui.UpdateListActivity',
          matches:
            '@[text="继续"] <n * - * >4 [text^="您在使用数据网络，升级应用可能产生流量费用"]',
        },
      ],
    },
  ],
});
