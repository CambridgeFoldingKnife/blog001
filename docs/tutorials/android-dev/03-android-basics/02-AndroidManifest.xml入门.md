---
title: AndroidManifest.xml 入门
description: "AndroidManifest.xml 入门：组件注册、启动页 intent-filter 与 exported 权限配置"
date: 2026-12-07
categories:
  - Android
tags:
  - Android
  - Manifest
  - Activity
author: 剑桥折刀
---

# AndroidManifest.xml 入门

> 本章内容待补充。原笔记是空文件，这里先留一个要点框架。

AndroidManifest.xml 是每个 App 的"户口本"，负责登记组件和权限。核心要搞懂四件事：

1. **Activity 要注册**：新建的 Activity 不在这里登记，运行时启动会直接崩溃（`ActivityNotFoundException`）；
2. **谁负责启动**：带 `MAIN` + `LAUNCHER` 的 `intent-filter` 决定哪个页面是启动页，谁排在前面先启动谁；
3. **exported 是什么**：`android:exported` 决定这个组件能不能被外部应用唤起；
4. **主题和图标在哪配**：应用的名称、图标、主题都在 `<application>` 标签上配置。

> 详细内容整理中。
