import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.mi.health',
  name: '小米运动健康',
  groups: [
    {
      key: 1,
      name: '评价提示',
      desc: '关闭应用评分邀请弹窗',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.xiaomi.fitness.baseui.common.CommonBaseActivity',
          matches: [
            '[text="评分"][visibleToUser=true]',
            '[text="下次再说"][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '权限提示-后台运行',
      desc: '关闭开启后台无限制引导提示',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.xiaomi.fitness.main.MainActivity',
          matches:
            '[text="开启后台无限制"] + [id="com.mi.health:id/close_icon"]',
        },
      ],
    },
    {
      key: 3,
      name: '全屏广告',
      desc: '关闭活动推广与表盘广告弹窗',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          name: '活动弹窗',
          activityIds: 'com.xiaomi.fitness.main.MainActivity',
          matches:
            '[id="com.mi.health:id/cardview"] + [id="com.mi.health:id/dialog_close"]',
        },
        {
          key: 1,
          name: '表盘广告',
          activityIds: 'com.xiaomi.wearable.yrn.views.WearableRNActivity',
          matches: '@[clickable=true] > [desc="Close"]',
        },
      ],
    },
    {
      key: 4,
      name: '更新提示',
      desc: '关闭新版本/固件更新弹窗',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '[text="下载并安装" || text="立即更新"]',
            '[text="放弃更新" || text="取消"]',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '通知提示-公告栏',
      desc: '关闭首页公告横幅',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.xiaomi.fitness.main.MainActivity',
          matches:
            '[vid="bannerAnnouncementView"] [vid="iv_close"][clickable=true]',
        },
      ],
    },
    {
      key: 6,
      name: '权限提示-麦克风',
      desc: '关闭鼾声梦话监测麦克风未授权提示',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.xiaomi.fitness.baseui.common.CommonBaseActivity',
          matches:
            '@[vid="close_instruction"][clickable=true] - [text^="鼾声梦话监测开关因麦克风未授权而关闭"]',
        },
      ],
    },
  ],
});
