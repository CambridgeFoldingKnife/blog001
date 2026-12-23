---
title: 开发环境与工程结构
---

# 🛠️ 开发环境与工程结构

> 先把环境搭好，再谈写代码

## 📚 本章概述

这一章解决两个问题：**怎么把项目跑起来**，以及**跑起来之后看到的那些文件都是干什么的**。

装好 Android Studio、配好镜像、连上模拟器或真机，是后面所有章节的前提；而工程结构决定了你以后遇到报错时，知道该去哪个文件里找答案。

## 📖 本章目录

### 1. [Android Studio 环境搭建](./01-AndroidStudio环境搭建.md)
- 安装与首次启动、SDK 组件选择
- 内置 JDK 与 Gradle JDK 设置
- 模拟器（官方 AVD / 第三方）与真机调试
- 常见报错速查

### 2. [从点击图标到界面显示](./02-从点击图标到界面显示.md)
- 冷启动 / 温启动 / 热启动的区别
- Launcher → ATMS → Zygote → ActivityThread 全流程
- `ContentProvider` 为什么早于 `Application.onCreate()`
- 首帧渲染与启动耗时测量

### 3. [修改 App 名称和图标](./03-修改App名称和图标.md)
- `strings.xml` 与 `@string/app_name`
- 三种换图标方式：直接替换、Image Asset、自适应图标
- 安全区与缓存问题

### 4. [Gradle 与 Maven 是什么关系](./04-Gradle与Maven.md)
- Gradle 负责构建，Maven 提供仓库规范
- 依赖坐标 `groupId:artifactId:version`
- 国内镜像：Gradle 本体 + 依赖仓库两处都要配

### 5. [libs.versions.toml 依赖版本管理](./05-libs.versions.toml依赖版本管理.md)
- Version Catalog 的四段结构
- 中划线到点的命名转换
- bundle 分组与旧项目迁移

### 6. [工程配置文件详解](./06-工程配置文件详解.md)
- `settings.gradle.kts`、`build.gradle.kts`、`gradle.properties`、`local.properties` 的分工
- `AndroidManifest.xml` 与 `res` 资源目录
- 「要改什么 → 动哪个文件」速查表

## 💡 学习建议

1. **先跑通再理解**：环境没通之前不要急着看语法，容易越看越乱；
2. **镜像一定要配**：不配镜像，Gradle 同步可能卡几十分钟甚至失败；
3. **配置文件不用背**：知道每个文件管什么就行，用的时候回来查这张表。

> **特别注意**
> 环境搭好之前，可以先去看 [Kotlin 基础语法](../02-kotlin-basics/) —— Kotlin 代码跑在 JVM 上，不需要 Android 环境。
