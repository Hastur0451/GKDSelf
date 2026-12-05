import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.android.browser',
  name: '小米浏览器',
  groups: [
    {
      key: 0,
      name: '局部广告-关闭[个性推荐开启提示]',
      desc: '关闭浏览器主页个性化推荐引导条',
      activityIds: ['com.android.browser.BrowserActivity'],
      rules: [
        {
          matches:
            '@ImageView[id!=null][clickable=true] -2 [text="个性推荐获得更丰富内容"]',
        },
      ],
    },
    {
      key: 1,
      name: '分段广告-主页信息流广告',
      desc: '点击主页信息流广告负反馈并选择不感兴趣',
      fastQuery: true,
      activityIds: [
        'com.android.browser.BrowserActivity',
        'com.android.browser.flow.view.FeedbackDialog',
      ],
      rules: [
        {
          key: 0,
          matches:
            '@[id!=null][desc="负反馈"][visibleToUser=true] -n * > * > [text="广告"]',
        },
        {
          preKeys: 0,
          key: 1,
          matches: '@FrameLayout > ViewGroup > [text="不感兴趣"]',
        },
      ],
    },
    {
      key: 2,
      name: '局部广告-搜索结果页底部必应推荐卡片',
      desc: '点击关闭搜索页底部推荐卡片',
      rules: [
        {
          activityIds: 'com.android.browser.BrowserActivity',
          matches: '[id="bnp_close_icon"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 3,
      name: '分段广告-小说阅读页面广告',
      desc: '关闭内置小说阅读器底部/插页广告',
      fastQuery: true,
      activityIds: 'com.duokan.shop.mibrowser.reading.SdkReaderActivity',
      rules: [
        {
          key: 0,
          excludeMatches:
            '[vid="reading__close_ad_view__subtitle_tv"][visibleToUser=true]',
          matches: '[vid="reading__app_ad_view__close"][visibleToUser=true]',
        },
        {
          preKeys: [0],
          key: 1,
          matches:
            '[vid="reading__close_ad_view__subtitle_tv"][visibleToUser=true]',
        },
      ],
    },
  ],
});
