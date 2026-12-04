---
title: 前端代码开发规范
date: 2026-01-30
categories:
  - 前端领域
tags:
  - 代码规范
  - 命名规范
banner:
  style: image
  wave: false
---

统一编码风格、普及最佳实践、提升代码质量、降低维护成本。

---

## 命名总则

- 文件名与目录名统一使用 `kebab-case`，避免大小写差异在 macOS 与 Linux 之间引发问题。
- 变量、函数使用 `camelCase`；类名、组件名使用 `PascalCase`；常量使用 `UPPER_SNAKE_CASE`。
- 布尔变量以 `is`、`has`、`can` 开头，例如 `isVisible`、`hasPermission`。

## 文件夹命名

使用 `kebab-case`（短横线命名）：

```plain
src/
├── user-center/
│   ├── user-profile.vue
│   └── user-settings.vue
└── shared-utils/
```

## 组件命名

使用 `PascalCase`（大驼峰命名），并在模板中保持同名引用：

```vue
<script setup>
import UserProfile from './user-profile.vue';
</script>

<template>
  <UserProfile />
</template>
```

## 离线引入三方库

将三方库放入 `vendor` 文件夹，然后使用 `npm install ./vendor/xlsx-0.20.3.tgz` 命令引入。适合内网环境或需要锁定版本的场景；升级时替换 tgz 文件并重新安装即可。
