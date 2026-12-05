import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.xiaomi.shop',
  name: '小米商城',
  groups: [
    {
      key: 1,
      name: '全屏广告-弹窗广告',
      desc: '关闭小米商城首页促销弹窗广告',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          fastQuery: true,
          activityIds: [
            'com.xiaomi.shop2.activity.MainActivity',
            'com.xiaomi.shop.plugin.homepage.utils.AdDialog',
          ],
          matches:
            '@ImageView[clickable=true][childCount=0][visibleToUser=true] <2 LinearLayout[childCount=2] < RelativeLayout < [id="android:id/content"]',
        },
        {
          key: 1,
          fastQuery: true,
          activityIds: 'com.xiaomi.shop2.activity.MainActivity',
          matches:
            '@ImageView[clickable=true][childCount=0][visibleToUser=true] <2 FrameLayout[childCount=2] < [id="android:id/content"]',
        },
      ],
    },
    {
      key: 2,
      name: '局部广告-悬浮广告',
      desc: '关闭首页底部悬浮推广挂件',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.xiaomi.shop2.activity.MainActivity',
          matches:
            '[id="com.xiaomi.shop.plugin.homepage:id/home_bottom_float_close_btn"]',
        },
      ],
    },
    {
      key: 3,
      name: '更新提示',
      desc: '关闭小米商城强制/提示更新弹窗',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      rules: [
        {
          position: {
            left: 'width * 0.3509',
            top: 'width * 1.4046',
          },
          activityIds: '.lib.ForceUpdateActivity',
          matches:
            '@LinearLayout[childCount=0] < [id="android:id/content"][childCount=1] < [vid="action_bar_root"]',
        },
      ],
    },
    {
      key: 4,
      name: '评价提示-客服',
      desc: '关闭客服评价弹窗',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.xiaomi.miot.store.mirn.RNMainActivity',
          matches:
            'ImageView < @ViewGroup[clickable=true] - [text^="请对"][text$="进行评价"]',
        },
      ],
    },
  ],
});
