---
title: 安装适用于 Linux 的 Windows 子系统（WSL2）
date: 2025-05-11
cover:
  text: Windows 子系统
categories:
  - 程序人生
tags:
  - Windows
  - WSL
  - Linux
banner:
  style: image
  wave: false
---

WSL2 让 Windows 直接运行完整的 Linux 内核，适合在 Windows 上使用 Linux 工具链、Docker 或做跨平台开发。本文记录启用 WSL2、安装 Ubuntu 以及配置镜像源的步骤。

---

## 前置条件

- Windows 10 2004（内部版本 19041）及以上，或 Windows 11；
- 在 BIOS/UEFI 中开启 CPU 虚拟化（Intel VT-x / AMD-V）；
- 以管理员身份打开 PowerShell。

## 安装

一条命令安装 WSL2 和默认的 Ubuntu 发行版：

```powershell
wsl --install
```

安装完成后重启电脑，首次启动会要求设置 Linux 用户名和密码。

查看可安装的发行版：

```powershell
wsl --list --online
```

安装指定发行版：

```powershell
wsl --install -d Ubuntu-24.04
```

## 常用命令

```powershell
wsl --list --verbose          # 查看已安装的发行版与 WSL 版本
wsl --set-default-version 2   # 新安装的发行版默认使用 WSL2
wsl --set-version Ubuntu-24.04 2
wsl --update                  # 更新 WSL 内核
wsl --shutdown                # 关闭所有发行版
```

进入发行版：

```powershell
wsl -d Ubuntu-24.04
```

## 配置镜像源

Ubuntu 24.04 使用 deb822 格式的源文件 `/etc/apt/sources.list.d/ubuntu.sources`。修改前先备份：

```bash
sudo cp /etc/apt/sources.list.d/ubuntu.sources /etc/apt/sources.list.d/ubuntu.sources.bak
sudo nano /etc/apt/sources.list.d/ubuntu.sources
```

把 `URIs` 替换为清华镜像地址，具体写法参考：[清华大学开源软件镜像站 · Ubuntu 软件仓库](https://mirrors.tuna.tsinghua.edu.cn/help/ubuntu/)。

更新索引：

```bash
sudo apt update
```

## 常见问题

- `wsl --install` 不可用：系统版本过低，先升级 Windows。
- 提示虚拟化未开启：进 BIOS 打开 VT-x / AMD-V。
- 网络异常：在 WSL 内检查 `/etc/resolv.conf`，或执行 `wsl --shutdown` 后重启。
