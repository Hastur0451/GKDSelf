import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.miui.player',
  name: '小米音乐',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      desc: '点击小米音乐开屏跳过按钮（使用中心坐标点击）',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          action: 'clickCenter',
          matches:
            '[text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]',
        },
      ],
    },
    {
      key: 1,
      name: '局部广告-悬浮广告',
      desc: '关闭播放页或主页悬浮推广提示',
      rules: [
        {
          key: 0,
          fastQuery: true,
          activityIds:
            'com.tencent.qqmusiclite.activity.player.MusicPlayerActivity',
          matches:
            '[id="com.miui.player:id/free_mode_tips_layout"] + [id="com.miui.player:id/iv_close"]',
        },
        {
          key: 1,
          fastQuery: true,
          activityIds: 'com.tencent.qqmusiclite.activity.MainActivity',
          matches:
            '[id="com.miui.player:id/cl_floating_promote"] > [id="com.miui.player:id/iv_close"]',
        },
      ],
    },
    {
      key: 2,
      name: '局部广告-横幅广告',
      desc: '关闭播放页面横幅广告',
      fastQuery: true,
      activityIds:
        'com.tencent.qqmusiclite.activity.player.MusicPlayerActivity',
      rules: [
        {
          key: 0,
          matches: '[id="com.miui.player:id/ad_skip_text"][text="关闭"]',
        },
        {
          key: 1,
          matches: '[text="广告｜跳过"]',
        },
      ],
    },
    {
      key: 3,
      name: '全屏广告-弹窗广告',
      desc: '关闭 Hybrid 页面活动/会员弹窗广告',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          fastQuery: true,
          activityIds: 'com.tencent.qqmusiccommon.hybrid.HybridViewActivity',
          matches:
            '@ViewGroup[clickable=true][childCount=0][visibleToUser=true] < ViewGroup[childCount=1] < ViewGroup[childCount=2] < FrameLayout < FrameLayout < [vid="webview_container"]',
        },
        {
          key: 1,
          activityIds: 'com.tencent.qqmusiccommon.hybrid.HybridViewActivity',
          matches: '[id=null][desc~=".*关闭.*按钮.*"][clickable=true]',
        },
      ],
    },
    {
      key: 5,
      name: '其他-首页弹窗广告（可能误触年度报告）',
      desc: '关闭主界面通用弹窗，注意可能误关闭年度报告邀请函',
      enable: false,
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.tencent.qqmusiclite.activity.MainActivity',
          matches: '[id="com.miui.player:id/iv_close_dialog_button"]',
        },
      ],
    },
    {
      key: 12,
      name: '功能类-看广告视频领VIP',
      desc: '激励视频播放 15s 后自动点击退出',
      rules: [
        {
          actionDelay: 15000,
          fastQuery: true,
          activityIds: 'com.tencentmusic.ad.tmead.reward.TMERewardActivity',
          matches: '[id="com.miui.player:id/tme_ad_skip_button"]',
        },
      ],
    },
    {
      key: 13,
      name: '局部广告-主界面卡片广告',
      desc: '关闭首页卡片及横幅广告',
      rules: [
        {
          key: 1,
          fastQuery: true,
          activityIds: 'com.tencent.qqmusiclite.activity.MainActivity',
          matches: '[vid="ad_close"][text=null]',
        },
        {
          key: 2,
          fastQuery: true,
          activityIds: 'com.tencent.qqmusiclite.activity.MainActivity',
          matches: '[vid="banner_divider"] - * > [vid="close_banner"]',
        },
      ],
    },
    {
      key: 14,
      name: '分段广告-首页卡片广告',
      desc: '点击首页卡片更多按钮并选择不感兴趣',
      rules: [
        {
          key: 0,
          fastQuery: true,
          activityIds: 'com.tencent.qqmusiclite.activity.MainActivity',
          matches: '[vid="ad_more"]',
        },
        {
          preKeys: [0],
          key: 20,
          fastQuery: true,
          activityIds: 'com.tencent.qqmusiclite.activity.MainActivity',
          matches: '[vid="ad_close"][text="不感兴趣"]',
        },
      ],
    },
  ],
});
