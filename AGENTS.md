# 项目说明

这是一个基于 VitePress 的个人技术博客，内容涵盖程序人生、前端、后端、算法、AI 等领域。

## 文章规范

### Frontmatter

每篇文章开头必须包含 YAML frontmatter，用于描述文章的元数据信息。至少需要包含以下字段：

- `title`：文章标题
- `date`：文章日期，格式为 `YYYY-MM-DD` 或 `YYYY-MM-DD HH:mm:ss`
- `categories`: 文章分类

可选字段包括 `tags`、`cover`、`banner` 等。

### 文章 Banner

`banner` 用于配置文章顶部横幅，支持三种风格（组件位于 `docs/.vitepress/theme/components/`，解析逻辑见 `docs/.vitepress/theme/support/banner.js`）：

```yaml
banner:
  style: particle # particle（WebGL 粒子）| gradient（文艺渐变）| image（背景图）
  theme: royal # 可选，gradient 配色：royal / mauve / forest / lawrencium / aubergine / skies
  image: https://... # 可选，image 风格自定义背景图，缺省使用 picsum 稳定随机图
  blur: true # 可选，image 风格背景模糊
  wave: true # 可选，底部波浪
```

也可简写为 `banner: true`（等价 particle）或 `banner: gradient`。

### 摘要与分割线

每篇文章的正文开头必须包含一段简短摘要（1-3 句话），用于概括文章的核心内容或目标读者可以从中获得什么。摘要与后续正文之间使用 Markdown 分割线语法 `---` 进行分隔。

示例：

```markdown
---
title: 文章标题
date: 2026-01-01
categories:
  - 程序人生
---

这是一段简短的文章摘要，介绍本文将要讨论的核心内容。

---

## 第一个章节

正文从这里开始...
```

## 时刻（Moments）

「时刻」用于发布瞬时心情或日常碎片，不是正式文章，不会进入首页文章列表、搜索与 RSS。

发布方式：编辑 `docs/src/moments/moments.ts`，在 `moments` 数组**顶部**追加一条记录：

```ts
{
  date: '2026-09-24 21:30', // 发布时间，格式 'YYYY-MM-DD HH:mm'
  content: '内容，支持 Markdown',
  tags: ['日常'] // 可选
}
```

页面入口为 `/moments/`，对应 `docs/src/moments/index.md`（`layout: moments` + `hidden: true`，勿改动这两个字段）。

## 友链（Friend Links）

友链页展示常去的站点与朋友们的博客，支持搜索与随机访问。

维护方式：编辑 `docs/src/link/links.ts`，在 `friendLinks` 数组中追加一条记录：

```ts
{
  name: '站点名称',
  url: 'https://example.com/', // 完整地址，含协议
  description: '一句话简介',
  tags: ['前端'] // 可选，参与搜索
}
```

头像按名称自动生成首字符徽标，也可显式指定 `avatar` 图片地址覆盖。

页面入口为 `/link/`，对应 `docs/src/link/index.md`（`layout: link` + `hidden: true`，勿改动这两个字段）。

## 我的好物（Goods）

「我的好物」页以卡片形式展示买过、用过并值得分享的物品，支持按分类筛选。

维护方式：编辑 `docs/src/goods/goods.ts`，在 `goods` 数组中追加一条记录：

```ts
{
  name: '物品名称',
  info: '物品信息，一句话规格/定位，如「人体工学键盘」',
  description: '物品描述',
  category: '生产力', // 同名分类自动聚合成筛选标签
  image: 'https://...', // 物品图片（1x）
  image2x: 'https://...' // 可选，2x 高分屏图片，用于 srcset
}
```

页面入口为 `/goods/`，对应 `docs/src/goods/index.md`（`layout: goods` + `hidden: true`，勿改动这两个字段）。

## 实验室（Lab）

「实验室」页以卡片形式展示觉得好玩、随手折腾出来的独立小实验，点击后在新标签页打开独立运行的实验页面。

维护方式：编辑 `docs/src/lab/labs.ts`，在 `labs` 数组中追加一条记录：

```ts
{
  name: '实验名称',
  desc: '一句话简介',
  link: '/lab/<slug>/', // 站内静态实验指向 public/lab/<slug>/，也可填站外完整地址
  cover: '/lab/<slug>/cover.jpg', // 封面图（public 目录）
  tags: ['Three.js', '3D'] // 可选
}
```

实验的静态构建产物（如 `c-home/dist`）整体拷贝到 `docs/src/public/lab/<slug>/`，构建后即通过 `/lab/<slug>/` 访问。

页面入口为 `/lab/`，对应 `docs/src/lab/index.md`（`layout: lab` + `hidden: true`，勿改动这两个字段）。

## 应用（Apps）

「应用」页以卡片形式集中展示我开发与维护的应用，并提供 App Store、支持、隐私政策等信息入口。

维护方式：编辑 `docs/src/apps/apps.ts`，在 `appSections` 中对应分组的数组**顶部**追加一条记录：

```ts
{
  name: '应用名称',
  desc: '一句话定位',
  platform: 'macOS', // 平台标签，如 macOS / Web
  link: '/app/snipin/', // 主入口：导航栏应用菜单点击后跳转
  image: '/apps/snipin.svg', // 图标（public 目录），与 icon（emoji）二选一
  links: [
    { text: '官网', link: '/app/snipin/' },
    { text: '支持', link: '/app/snipin/support/' },
    { text: '隐私政策', link: '/app/snipin/privacy/' }
  ]
}
```

页面入口为 `/apps/`，对应 `docs/src/apps/index.md`（`layout: apps` + `hidden: true`，勿改动这两个字段）。同一份数据同时驱动导航栏的应用下拉菜单。

### Snipin 页面

Snipin 的全部页面均为站点内的 Markdown 文档，位于 `docs/src/app/snipin/`：

- `/app/snipin/`：落地页（`index.md`，`layout: snipin`），由 `SnipinLayout.vue` 还原原独立小站的 hero 视觉，勿随意改动 `layout` 字段。
- `/app/snipin/support/`：支持页（`support/index.md`，`layout: page`）。
- `/app/snipin/privacy/`：隐私政策（`privacy/index.md`，`layout: page`）；App Store 元数据中登记的是该地址，勿随意变更路由。

三个页面均带 `hidden: true`，不进入文章列表与 RSS。

## 站点统计（Site Stats）

「站点统计」页展示访问概览、热门文章 Top 10 与访客画像，数据来自 51.la V6 统计。

页面入口为 `/stats/`，对应 `docs/src/stats/index.md`（`layout: stats` + `hidden: true`，勿改动这两个字段）。

数据链路：

- 统计 SDK：51.la js-sdk-pro，注入于 `docs/.vitepress/config.ts` 的 `head`（`id`/`ck` 在 v6.51.la 控制台获取）。
- 数据接口：`workers/la-stats-proxy/`（Cloudflare Worker，绑定 `stats.ultravires.me`）。51.la 开放数据 API 免费额度仅 100 次/月，因此由 Cron Trigger 每 2 天批量拉取一次快照写入 KV（6 个调用 ≈ 90 次/月），前台 GET 接口只读 KV、不消耗配额。AccessKey/SecretKey 通过 `npx wrangler secret put` 注入（`LA_ACCESS_KEY` / `LA_SECRET_KEY`），不下发到浏览器。
- 手动刷新快照：`curl -X POST https://stats.ultravires.me/api/refresh -H "X-Refresh-Token: <SecretKey>"`（每次消耗 6 次配额，慎用）。
- 前台请求封装在 `docs/.vitepress/theme/composables/useSiteStats.ts`，本地联调可用 `VITE_STATS_API=http://localhost:8787` 指向 `wrangler dev`。
- 文章页头部的「阅读 N 次」来自近 30 天受访页快照（`usePageView.ts`），未进入快照的文章静默隐藏。
