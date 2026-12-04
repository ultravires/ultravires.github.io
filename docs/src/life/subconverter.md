---
title: 订阅转换
author:
  name: 向成渝
  email: x555666777@qq.com
date: 2026-03-11
categories:
  - 程序人生
tags:
  - 订阅转换
  - Clash
  - Docker
cover:
  text: 订阅转换
banner:
  style: image
  wave: false
---

一直使用 [Just My Socks](https://justmysocks.net/) 来获取科学上网服务，但它提供的订阅链接格式不一定适合所有客户端，所以需要订阅转换工具。本文记录用 Docker 在本地部署 subconverter 并完成转换的步骤。

---

## 为什么需要订阅转换

不同客户端支持的订阅格式不同：Clash 使用 YAML，Surge 使用 conf，Quantumult X 有自己的配置语法。subconverter 可以把一份订阅转换成目标客户端需要的格式，还支持合并多个订阅、过滤节点、重命名等。

## 本地部署

官方推荐使用 Docker，默认监听 25500 端口：

```bash
docker run -d \
  --name subconverter \
  --restart=always \
  -p 25500:25500 \
  tindy2013/subconverter:latest
```

查看启动日志：

```bash
docker logs -f subconverter
```

## 使用

把订阅链接做 URL 编码后拼到 `url` 参数，`target` 指定目标格式：

```text
http://127.0.0.1:25500/sub?target=clash&url=<URL 编码后的订阅链接>
```

多个订阅用 `|` 连接，整体再做一次 URL 编码：

```text
http://127.0.0.1:25500/sub?target=clash&url=<订阅A>|<订阅B>
```

常用 `target`：

- `clash`：Clash / Mihomo
- `surge`：Surge
- `quanx`：Quantumult X
- `singbox`：sing-box

> 订阅链接里通常带有个人令牌，尽量使用本地部署，不要把链接粘贴到公共转换网站。

## 进阶配置

仓库的 `config/` 目录提供重命名、过滤、分组等规则，可以在 `pref.ini` 中指定外部配置。修改后重启容器即可生效：

```bash
docker restart subconverter
```

参考：[subconverter 中文文档](https://github.com/tindy2013/subconverter/blob/master/README-cn.md)
