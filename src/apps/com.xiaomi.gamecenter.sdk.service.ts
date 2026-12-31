import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.xiaomi.gamecenter.sdk.service',
  name: '小米游戏服务',
  groups: [
    {
      key: 1,
      name: '更新提示',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.xiaomi.gamecenter.sdk.ui.actlayout.ViewUpgrade',
          matches: '[text="升级提示"] < * + [vid="btn_close"]',
          snapshotUrls: 'https://i.gkd.li/i/14188929',
        },
      ],
    },
    {
      key: 2,
      name: '全屏广告-新人福利弹窗',
      desc: '点击关闭游戏内小米游戏服务WebView福利弹窗',
      enable: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.xiaomi.gamecenter.sdk.ui.NoticeDialogsActivityKt',
          matches:
            '@Image[width<150 && height<150][visibleToUser=true] + View > [text="本期不再提醒"]',
        },
      ],
    },
  ],
});
