import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.xiaomi.vipaccount',
  name: '小米社区',
  groups: [
    {
      key: 1,
      name: '更新提示',
      desc: '关闭小米社区新版本升级弹窗',
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'miuix.appcompat.app.AlertDialog',
          matches:
            '@[text="稍后安装"] < LinearLayout - ScrollView >(4) [text="发现新版本"]',
        },
      ],
    },
    {
      key: 2,
      name: '局部广告-评论区卡片广告',
      desc: '关闭帖子评论区嵌入卡片广告',
      rules: [
        {
          activityIds: 'com.xiaomi.vipaccount.newbrowser.NormalWebActivity',
          matches: '[text="closeGray"][clickable=true]',
        },
      ],
    },
    {
      key: 3,
      name: '全屏广告-签到弹窗',
      desc: '关闭签到赢权益全屏弹窗',
      rules: [
        {
          activityIds: 'com.xiaomi.vipaccount.newbrowser.NormalWebActivity',
          matches: '[text="签到赢权益"] +n Image[text*="cancel_circle"]',
        },
      ],
    },
    {
      key: 4,
      name: '全屏广告-公告板弹窗',
      desc: '关闭首页及网页活动公告板弹窗',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: [
            'com.xiaomi.vipaccount.ui.home.page.HomeFrameActivity',
            'com.xiaomi.vipaccount.newbrowser.NormalWebActivity',
          ],
          anyMatches: [
            '[desc="公告版弹窗"] +2 [id="com.xiaomi.vipaccount:id/close"]',
            '[desc="公告版弹窗"] + ViewGroup[vid="image_container"] > [id="com.xiaomi.vipaccount:id/close"]',
          ],
        },
      ],
    },
  ],
});
