---
title: macOS 自定义输入法
date: 2025-11-13
categories:
  - 程序人生
tags:
  - macOS
  - 输入法
banner:
  style: image
  wave: false
---

macOS 自带输入法无法满足特殊符号输入时，可以利用系统自带的 `.inputplugin` 机制，用一份纯文本码表定义自己的输入法。本文记录制作拉丁圆圈字母输入法的完整过程。

---

[在 Mac 上创建和使用你自己的输入法](https://support.apple.com/zh-cn/guide/mac-help/mchlp2866/15.0/mac/15.0)

新建 `mac_latin_letter_circle_solid_utf16le.inputplugin` 文件，以 UTF-16LE 编码格式编辑并保存。

```
# Latin Fun Circle Solid IME by Xenon Xiang
METHOD: TABLE
ENCODE: SC
PROMPT: Latin Fun Circle Solid
DELIMITER: ,
VERSION: 1.0
MAXINPUTCODE: 1
VALIDINPUTKEY: 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ

BEGINCHARACTER
A 🅐
B 🅑
C 🅒
D 🅓
E 🅔
F 🅕
G 🅖
H 🅗
I 🅘
J 🅙
K 🅚
L 🅛
M 🅜
N 🅝
O 🅞
P 🅟
Q 🅠
R 🅡
S 🅢
T 🅣
U 🅤
V 🅥
W 🅦
X 🅧
Y 🅨
Z 🅩
1 ❶
2 ❷
3 ❸
4 ❹
5 ❺
6 ❻
7 ❼
8 ❽
9 ❾
0 ⓿
ENDCHARACTER
```

双击文件即可安装，安装的输入法会放到 `~/Library/Input Methods` 中。若输入法列表里没有出现，注销并重新登录，或到「系统设置 → 键盘 → 输入法」中手动添加。

::: info 注意

`Library` 是用户目录下的隐藏文件夹，可在访达中按 `Cmd + Shift + .` 显示隐藏文件后查看。

:::

