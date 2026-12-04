---
title: Windows 调节显示器亮度
date: 2025-06-07
cover:
  text: 调节亮度
categories:
  - 程序人生
tags:
  - Windows
  - 显示器
  - DDC/CI
banner:
  style: image
  wave: false
---

台式机外接显示器时，Windows 设置里往往没有亮度滑块，只能用显示器上的物理按钮调节。本文解释原因，并介绍用 Twinkle Tray 通过 DDC/CI 调节亮度的方法。

---

## 为什么没有亮度滑块

Windows 的亮度滑块控制的是笔记本内置屏幕的背光，走的是 ACPI 接口。外接显示器不属于这套电源管理链路，系统不会为它生成滑块。

外接显示器的亮度通常通过 **DDC/CI**（Display Data Channel Command Interface）传递：主机通过视频线向显示器发送控制命令。要让它生效，需要同时满足：

- 显示器支持并开启了 DDC/CI；
- 视频线或转接器支持 DDC 传输（部分 USB-C 扩展坞、HDMI 转接器会屏蔽该通道）；
- 显卡驱动正常。

## 使用 Twinkle Tray

[Twinkle Tray](https://twinkletray.com/) 是一款免费的 Windows 工具，通过 DDC/CI 为每台显示器提供亮度滑块，支持快捷键、计划任务和多显示器独立调节。

1. 从 Microsoft Store 或官网安装 Twinkle Tray。
2. 打开后任务栏会出现图标，展开即可看到每台显示器的亮度滑块。
3. 在设置中可以为显示器重命名、绑定快捷键，或按时间段自动调整亮度。

> 如果列表里找不到显示器，先在显示器 OSD 菜单中确认 DDC/CI 已开启，并尽量使用 DisplayPort 或 HDMI 直连，避开会屏蔽 DDC 的转接设备。

## 其他方案

- 显示器厂商工具：Dell Display Manager、LG OnScreen Control、BenQ Display Pilot 等。
- macOS：MonitorControl。
- Linux：`ddcutil`。

用应用滑块调亮度后，再打开显示器上的物理按钮菜单，会发现亮度数值同步变化——说明两者操作的是同一套 DDC/CI 寄存器。
