# jack_gkd_rules

个人精简版 GKD 订阅规则，仅收录常用应用的开屏广告、微信朋友圈广告及对应应用的弹窗广告规则（非开屏广告默认关闭，按需在 GKD 中手动开启）。

## 订阅统计

- 当前版本: v--VERSION--
- 已适配应用: --APP_SIZE-- 个（详见 [dist/README.md](./dist/README.md)）
- 应用规则组: --GROUP_SIZE-- 个
- 全局规则组: --GLOBALGROUP_SIZE-- 个

## 导入 GKD

推送到你的 GitHub 仓库后，在 **GKD → 订阅 → `+`** 中填入以下任一链接（替换 `<用户名>` 和 `<仓库名>`）：

- GitHub Raw：
  ```txt
  https://raw.githubusercontent.com/jack3344wong/jack_gkd_rules/main/dist/jack_gkd_rules.json5
  ```
- jsDelivr CDN（国内推荐）：
  ```txt
  https://cdn.jsdelivr.net/gh/jack3344wong/jack_gkd_rules@main/dist/jack_gkd_rules.json5
  ```
- 本地测试：直接把构建产物 `dist/jack_gkd_rules.json5` 传到手机，在 GKD 订阅页选择本地导入。

## 日常维护

```bash
pnpm install      # 首次安装依赖
pnpm run check    # 校验 TypeScript 与 GKD 规则
pnpm run build    # 构建 dist/jack_gkd_rules.json5 并更新 README.md
```

## 待补充应用

`AIsouler/GKD_subscription` 未收录以下两个应用，后续在手机上用 GKD 抓快照后按 [MISSING_APPS.md](./MISSING_APPS.md) 添加：

- 国家医保服务平台
- 零跑
