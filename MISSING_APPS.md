# 待补充应用（国家医保服务平台 / 零跑）

以下两个应用未在 `AIsouler/GKD_subscription` 中收录。后续你只需：

1. 在手机打开 GKD → 打开对应应用，在开屏广告界面触发 **GKD 快照**（悬浮按钮或音量键）。
2. 在 GKD 快照列表中复制快照链接，或导出 `.zip` 发到工作区。
3. 将对应包名（`id`）和选择器写入下方模板，新建 `src/apps/<包名>.ts` 后执行 `pnpm run build` 即可。

## 规则文件模板

```ts
import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.example.package', // 替换为实际包名
  name: '应用名称',
  groups: [
    {
      key: 1,
      name: '开屏广告',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          matches: '[text*="跳过"][text.length<10][visibleToUser=true]',
          snapshotUrls: '',
        },
      ],
    },
  ],
});
```
