---
title: SSH 跳板机与多密钥配置
date: 2025-12-09 15:13:50
categories:
  - 程序人生
tags:
  - SSH
  - 跳板机
  - Git
banner:
  style: image
  wave: false
---

登录内网服务器时，经常需要先连跳板机，或者为不同站点使用不同密钥。本文记录如何通过 `~/.ssh/config` 简化登录，以及 Git 拉取时公钥认证失败的排查过程。

---

## 用 ProxyJump 连接跳板机

编辑 `~/.ssh/config`：

```sh
Host jumper
  HostName jumper.example.com
  Port 58422
  IdentityFile ~/.ssh/id_rsa_example
  User your-name
  ForwardAgent yes

Host 10.0.0.10
  HostName 10.0.0.10
  IdentityFile ~/.ssh/id_rsa_example
  User deploy
  ProxyJump jumper
  ForwardAgent yes
```

- `Host`：别名
- `HostName`：真实服务器地址
- `IdentityFile`：密钥文件
- `User`：登录用户
- `ProxyJump`：跳板机
- `ForwardAgent`：允许代理

测试连接：

- 连接目标服务器：`ssh 10.0.0.10`（配置好后不需要先手动登录跳板机）
- 连接跳板机：`ssh jumper`

> 示例中的域名、IP、用户名均已替换为占位值，请替换成自己的环境信息。

## Git 公钥认证失败

拉取远程仓库时出现如下错误：

```text
> git pull origin master
** WARNING: connection is not using a post-quantum key exchange algorithm.
** This session may be vulnerable to "store now, decrypt later" attacks.

** The server may need to be upgraded. See https://openssh.com/pq.html
git@git.example.com: Permission denied (publickey).
致命错误：无法读取远程仓库。
请确认您有正确的访问权限并且仓库存在。
```

用 `ssh -Tv` 查看详细握手过程：

```text
> ssh -Tv -i ~/.ssh/id_rsa_example git@git.example.com
debug1: Connecting to git.example.com [10.0.0.20] port 22.
debug1: Connection established.
debug1: Remote protocol version 2.0, remote software version OpenSSH_7.4
debug1: Authenticating to git.example.com:22 as 'git'
debug1: Offering public key: ~/.ssh/id_rsa_example RSA SHA256:<redacted>
debug1: Authentications that can continue: publickey,gssapi-keyex,gssapi-with-mic,password
debug1: Next authentication method: password
git@git.example.com's password:
```

关键信息是服务端仍在使用 **OpenSSH 7.4**，而较新的客户端默认禁用了 `ssh-rsa` 签名算法，导致公钥没有被接受，最终回退到密码认证。

解决方案：在 `~/.ssh/config` 中为该主机单独配置：

```sh
Host git.example.com
  HostName git.example.com
  User git
  IdentityFile ~/.ssh/id_rsa_example
  IdentitiesOnly yes
  PasswordAuthentication no
  # 兼容老版本 OpenSSH 的 RSA 签名算法
  PubkeyAcceptedAlgorithms +ssh-rsa
  HostkeyAlgorithms +ssh-rsa
  # 强制使用 rsa-sha2-256 签名（适配 OpenSSH 7.4）
  PubkeyAcceptedKeyTypes +rsa-sha2-256
```

> 如果仍然提示 `no mutual signature algorithm`，通常是客户端禁用了 `ssh-rsa`。上面的 `PubkeyAcceptedAlgorithms` 与 `HostkeyAlgorithms` 就是用来放开它的；服务端升级后建议移除这些兼容配置。
