---
title: 修改 App 名称和图标
description: "Android 修改应用名称与桌面图标：strings.xml、mipmap 替换、Image Asset 与自适应图标"
date: 2026-12-22
categories:
  - Android
tags:
  - Android
  - App名称
  - 图标
  - 自适应图标
author: 剑桥折刀
---

# 修改 App 名称和图标

新建项目后默认叫 `My Application`、图标是一把绿色的 Android 小人。这篇讲清楚名称和图标分别在哪里改，以及为什么改完有时"没生效"。

## 一、改 App 名称

### 名称存在哪

App 名称不是写在 `AndroidManifest.xml` 里的硬编码字符串，而是引用 `strings.xml`：

```xml
<!-- app/src/main/res/values/strings.xml -->
<resources>
    <string name="app_name">猜数字</string>
</resources>
```

Manifest 里引用它：

```xml
<application
    android:label="@string/app_name"
    ... >
```

所以**只改 `strings.xml` 就够了**，这也是推荐做法：以后做多语言时，只需要在 `values-en/strings.xml` 里加一份翻译。

### 为什么改完没变化

- Launcher 有名称缓存，**卸载重装**最稳；
- 如果只改 Manifest 里的 `android:label` 而没改 `strings.xml`，某些页面标题不会跟着变；
- 多模块项目里，`app` 模块的 manifest 可能覆盖了 library 的 label。

## 二、改图标

图标文件在：

```
app/src/main/res/
├── mipmap-mdpi/ic_launcher.webp
├── mipmap-hdpi/ic_launcher.webp
├── mipmap-xhdpi/ic_launcher.webp
├── mipmap-xxhdpi/ic_launcher.webp
├── mipmap-xxxhdpi/ic_launcher.webp
├── mipmap-anydpi-v26/ic_launcher.xml     ← 自适应图标
└── mipmap-anydpi-v26/ic_launcher_round.xml
```

### 方式一：直接替换文件（最快）

准备一张 512×512 的 PNG，用工具批量生成各密度尺寸，然后**保持文件名不变**覆盖进去。

| 密度 | 尺寸 |
|---|---|
| mdpi | 48×48 |
| hdpi | 72×72 |
| xhdpi | 96×96 |
| xxhdpi | 144×144 |
| xxxhdpi | 192×192 |

优点是快；缺点是不处理自适应图标，Android 8.0 以上可能被系统裁成圆形后边缘缺角。

### 方式二：Image Asset Studio（推荐）

1. 右键 `res` 目录 → `New → Image Asset`；
2. `Icon Type` 选 **Launcher Icons (Adaptive and Legacy)**；
3. `Asset Type` 选 `Image`，选你的前景图；
4. 调整 `Resize` 和 `Background Layer`（纯色或图片）；
5. Next → Finish。

它会自动生成所有密度 + 自适应图标 XML，并处理好安全区。

### 方式三：手写自适应图标

Android 8.0 引入了自适应图标，由**前景层**和**背景层**两张图叠加，系统再按厂商形状（圆、方、水滴）裁剪：

```xml
<!-- res/mipmap-anydpi-v26/ic_launcher.xml -->
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>
```

尺寸规则要记牢：

| 项目 | 尺寸 |
|---|---|
| 画布 | 108×108 dp |
| 安全区（保证不被裁） | 中间 **66×66 dp** |
| 系统实际可见区域 | 约 72×72 dp |

> **常见错误**
> 把 logo 铺满整张 108×108，结果被系统裁成圆形时四角全没了。**重要元素必须放在中间 66dp 的安全区内**。

## 三、圆角图标

`android:roundIcon` 用于支持圆形图标的启动器：

```xml
<application
    android:icon="@mipmap/ic_launcher"
    android:roundIcon="@mipmap/ic_launcher_round"
    ... >
```

如果只改了 `ic_launcher` 没改 `ic_launcher_round`，在部分手机上会看到新旧两个图标混用的情况。

## 四、常见坑

| 现象 | 原因 | 解决 |
|---|---|---|
| 图标没变 | Launcher 缓存 | 卸载重装，或换个启动器验证 |
| 图标被裁掉一角 | 前景超出安全区 | 内容放中间 66dp |
| 圆形图标还是旧的 | 只改了 `ic_launcher` | 同步改 `ic_launcher_round` |
| 名称改了但页面标题没变 | 标题用了硬编码 | 统一走 `@string/app_name` |
| 编译报错找不到图标 | 文件名大小写或路径错 | 资源名只能小写字母、数字、下划线 |

## 五、小结

| 要改什么 | 动哪里 | 注意 |
|---|---|---|
| App 名称 | `res/values/strings.xml` 的 `app_name` | Manifest 用 `@string/app_name` 引用 |
| 图标（简单） | 覆盖 `mipmap-*/ic_launcher` | 各密度尺寸要对 |
| 图标（规范） | Image Asset Studio | 自动生成自适应图标 |
| 自适应图标 | `mipmap-anydpi-v26/ic_launcher.xml` | 前景放 66dp 安全区 |
| 圆形图标 | `android:roundIcon` | 别漏改 |

改完名称和图标，你的 App 在桌面上就算"有名字"了。接下来该看懂工程里那一堆配置文件到底谁管什么——见 [工程配置文件详解](./06-工程配置文件详解.md)。
