---
title: 2FA
date: 2026-03-10
categories:
  - 程序人生
tags:
  - 2FA
  - TOTP
  - 安全
banner:
  style: image
  wave: false
---

越来越多的应用需要 `2FA` 验证，但一直找不到合适的工具，直到发现了 `oath-toolkit`：它可以在终端生成 TOTP 验证码，轻量、离线，很符合极客习惯。

---

## TOTP 是什么

TOTP（Time-based One-Time Password，RFC 6238）用共享密钥和当前时间计算一次性密码，默认每 30 秒变化一次。服务端和客户端只要密钥一致、时间同步，就能算出相同的 6 位数字。

## 安装

macOS：

```bash
brew install oath-toolkit
```

Ubuntu / Debian：

```bash
sudo apt install oathtool
```

## 生成验证码

```bash
oathtool --totp -b "<your_secret>"
```

- `--totp`：使用 TOTP 模式（默认 SHA1）
- `-b`：密钥按 Base32 解码
- `-d 8`：生成 8 位验证码（部分服务使用）
- `--totp=sha256`：使用 SHA256（部分服务要求）

指定时间可以复现某个时刻的验证码，便于排查时间不同步：

```bash
oathtool --totp -b "<your_secret>" --now "2026-03-10 12:00:00 UTC"
```

## 获取密钥

在服务的安全设置中开启 2FA 时，通常会显示一个二维码。二维码的内容是 `otpauth://totp/...?secret=...`，其中 `secret` 就是需要的 Base32 密钥。

可以用手机扫描二维码后手动抄下密钥，也可以用 `zbar` 在本地识别：

```bash
brew install zbar
zbarimg qrcode.png
```

## 安全建议

- 密钥等于第二把钥匙，不要截图发到聊天工具或提交到 Git。
- 开启 2FA 时保存好恢复码，手机丢失时用于找回账号。
- 确保系统时间准确（开启 NTP），否则验证码会一直错误。
- 重要账号优先使用硬件安全密钥（如 YubiKey），TOTP 作为备选。

> 直接在命令行参数里写密钥会留在 shell 历史中。可以改用 `oathtool --totp -b -` 从标准输入读取，或把密钥存进系统钥匙串。
