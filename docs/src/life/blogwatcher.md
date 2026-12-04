---
title: blogwatcher
date: 2026-05-09
categories:
  - 程序人生
tags:
  - CLI
  - RSS
  - 博客
banner:
  style: image
  wave: false
---

最近发现自己电脑终端里有很多实用工具，也不知道是什么时候装上的。今天又发现一个新的实用工具 `blogwatcher`，它可以在终端订阅博客更新、查看未读文章。本文记录安装与常用命令。

---

## 安装

Homebrew（macOS / Linux）：

```sh
brew install Hyaxia/tap/blogwatcher
```

或者用 Go 安装：

```sh
go install github.com/Hyaxia/blogwatcher/cmd/blogwatcher@latest
```

## 添加博客

```sh
blogwatcher add ultravires https://www.ultravires.me/
```

会自动发现站点的 RSS/Atom 订阅地址。如果自动发现失败，可以显式指定：

```sh
blogwatcher add "Tech Blog" https://techblog.com --feed-url https://techblog.com/rss.xml
```

没有 RSS 的站点可以用 CSS 选择器抓取：

```sh
blogwatcher add "No-RSS Blog" https://norss.com --scrape-selector "article h2 a"
```

## 常用命令

```sh
blogwatcher blogs              # 查看已订阅的博客
blogwatcher scan               # 扫描所有博客的新文章
blogwatcher scan ultravires    # 只扫描指定博客
blogwatcher articles           # 查看未读文章
blogwatcher articles --all     # 包含已读
blogwatcher articles -b ultravires
blogwatcher read <article_id>  # 标记已读
blogwatcher read-all           # 全部标记已读
```

扫描时可以加 `--store-descriptions` 保存文章摘要、`--store-keywords` 保存关键词，但会拖慢解析速度，按需开启。

## 定时扫描

配合 cron 每天早上扫描一次：

```cron
0 9 * * * /opt/homebrew/bin/blogwatcher scan -s
```

数据默认保存在 `~/.blogwatcher/blogwatcher.db`（SQLite）。可以通过 `BLOGWATCHER_DB` 指向其它数据库：

```sh
BLOGWATCHER_DB="$HOME/.blogwatcher/work.db" blogwatcher scan
```

详情：[BlogWatcher](https://github.com/Hyaxia/blogwatcher)
