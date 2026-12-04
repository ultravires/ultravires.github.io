---
title: Hugging Face 模型下载
description: 介绍通过 Hugging Face CLI 在本地下载模型文件的完整步骤，包含安装、登录与镜像加速配置。
author:
  name: 向成渝
  email: x555666777@qq.com
date: 2026-02-26
categories:
  - 人工智能
tags:
  - Hugging Face
  - CLI
  - 模型下载
cover:
  text: 模型下载
banner:
  style: image
  wave: false
---

Hugging Face 上的模型动辄数 GB，用浏览器直接下载既慢又容易中断。本文介绍如何用官方 CLI 登录、加速并下载模型文件。

---

## 安装 Hugging Face CLI

使用 Homebrew 安装：

```sh
brew install huggingface-cli
```

也可以使用 pip 安装（需要较新版本才支持 `hf` 命令）：

```sh
pip install -U "huggingface_hub[cli]"
```

安装完成后执行 `hf --help` 验证。如果提示找不到 `hf` 命令，说明安装到的是旧版本，建议改用上面的 pip 方式安装最新版。

## 登录

下载私有或受限模型前需要先登录。先在 [Access Tokens](https://huggingface.co/settings/tokens) 页面创建一个 Token，然后执行：

```sh
hf auth login
```

按提示粘贴 Token 即可。旧版本 CLI 对应的命令是 `huggingface-cli login`。

## 下载模型

```sh
hf download tencent/HY-MT1.5-1.8B --local-dir ~/Downloads/HY-MT1.5-1.8B
```

只下载部分文件，或指定分支、提交：

```sh
hf download <repo_id> --include "*.safetensors" --revision main
```

下载完成后，`--local-dir` 指定的目录就是完整的模型目录，可以直接传给推理框架。

## 国内镜像加速

Hugging Face 在国内访问不稳定时，可以设置镜像站地址后再执行下载：

```sh
export HF_ENDPOINT=https://hf-mirror.com
```

把该行写入 `~/.zshrc` 或 `~/.bashrc` 可长期生效。

> 镜像站为第三方服务，稳定性与安全性请自行评估；下载后建议核对文件哈希。

## 参考

- [Hugging Face CLI 文档](https://huggingface.co/docs/huggingface_hub/guides/cli)
- [Hugging Face 镜像站](https://hf-mirror.com/)
