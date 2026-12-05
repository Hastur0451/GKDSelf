import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.miui.cloudservice',
  name: '小米云服务',
  groups: [
    {
      key: 0,
      name: '全屏广告-弹窗广告',
      desc: '关闭云存储空间不足与会员打折推广弹窗',
      rules: [
        {
          key: 0,
          name: '云存储空间不足弹窗',
          activityIds:
            'com.miui.cloudservice.hybrid.SignDeductDialogHybridActivity',
          matches: '[text="以后再说"]',
        },
        {
          key: 1,
          name: '会员打折弹窗',
          fastQuery: true,
          activityIds: 'com.miui.cloudservice.ad.AdPopupActivity',
          matches: '[vid="ad_popup_close_iv"]',
        },
      ],
    },
    {
      key: 1,
      name: '更新提示',
      desc: '关闭小米云服务升级提示弹窗',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.ui.MiCloudMainActivity',
          matches: '@[text="以后再说"] + [text="立即升级"]',
        },
      ],
    },
    {
      key: 2,
      name: '权限提示-通知权限',
      desc: '关闭开启通知权限提示弹窗',
      rules: [
        {
          fastQuery: true,
          actionMaximum: 1,
          resetMatch: 'app',
          activityIds: '.ui.MiCloudMainActivity',
          matches: [
            '[text$="开启“通知”权限。"]',
            '[text="取消"][clickable=true]',
          ],
        },
      ],
    },
  ],
});
