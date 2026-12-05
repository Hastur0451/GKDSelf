import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.miui.video',
  name: '小米视频',
  groups: [
    {
      key: 1,
      name: '分段广告-卡片广告',
      desc: '关闭短视频详情页卡片广告（第二段需配合开启[智能服务]对应规则）',
      fastQuery: true,
      rules: [
        {
          key: 0,
          activityIds:
            'com.miui.video.feature.detail.NewShortVideoDetailActivity',
          matches: '[vid="v_banner_bottom_right"]',
        },
        {
          key: 1,
          activityIds:
            'com.miui.video.feature.detail.NewShortVideoDetailActivity',
          matches: '[vid="iv_ad"][visibleToUser=true]',
        },
      ],
    },
  ],
});
