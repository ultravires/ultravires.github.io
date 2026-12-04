---
title: Docker 安装 MinIO
description: 记录使用 Docker 部署 MinIO 对象存储的完整流程，涵盖镜像拉取、容器创建、端口映射与访问验证。
date: 2025-08-29
cover:
  text: 安装 MinIO
categories:
  - 后端领域
tags:
  - Docker
  - MinIO
  - 对象存储
banner:
  style: image
  wave: false
---

MinIO 是兼容 S3 协议的开源对象存储，常用于本地保存图片、备份和模型文件。本文记录用 Docker 启动单节点 MinIO 并登录控制台的完整步骤。

---

## 准备数据目录

先在本地创建一个目录用于持久化数据：

```bash
mkdir -p "$HOME/minio/data"
```

## 启动容器

设置控制台账号密码（密码至少 8 位，建议使用环境变量而不是写死在命令里）：

```bash
export MINIO_ROOT_USER='<your-access-key>'
export MINIO_ROOT_PASSWORD='<your-password>'
```

拉取镜像并启动容器。注意 `-v` 等选项必须放在镜像名之前，否则会被当成容器内执行的命令参数：

```bash
docker run -d \
  --name minio \
  -p 9000:9000 \
  -p 9001:9001 \
  -v "$HOME/minio/data:/data" \
  -e MINIO_ROOT_USER="$MINIO_ROOT_USER" \
  -e MINIO_ROOT_PASSWORD="$MINIO_ROOT_PASSWORD" \
  minio/minio:latest \
  server /data --console-address ":9001"
```

> 示例使用 `latest` 便于演示。生产环境请固定具体版本号（如 `minio/minio:RELEASE.2025-xx-xxTxx-xx-xxZ`），避免自动升级带来兼容问题。

## 访问

- API 端口：<http://localhost:9000>
- 控制台：<http://localhost:9001>
- 账号：`MINIO_ROOT_USER` 对应的值
- 密码：`MINIO_ROOT_PASSWORD` 对应的值

## 常用命令

```bash
docker logs -f minio   # 查看日志
docker stop minio      # 停止容器
docker rm -f minio     # 删除容器（数据仍保留在 $HOME/minio/data）
```
