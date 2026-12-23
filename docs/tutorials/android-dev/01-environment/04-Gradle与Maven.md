---
title: Gradle 与 Maven 是什么关系
description: "Gradle、Maven 的区别与联系，Maven 仓库坐标，以及 Gradle 发行版和依赖仓库的国内镜像配置"
date: 2026-12-22
categories:
  - Android
tags:
  - Android
  - Gradle
  - Maven
  - 构建工具
  - 国内镜像
author: 剑桥折刀
---

# Gradle 与 Maven 是什么关系

新建 Android 项目时，第一件让人崩溃的事通常是 **Gradle sync 卡住不动**。要解决它，得先搞清楚三个东西各自的角色：Gradle、Maven、以及它们背后的"仓库"。

## 一、一句话结论

| 名词 | 是什么 | 在 Android 里的角色 |
|---|---|---|
| **Gradle** | 构建工具 | 负责编译、打包、签名，**Android 官方构建工具** |
| **Maven** | 构建工具 + **仓库规范** | Android **不用它构建**，但用它定义的仓库格式下载依赖 |
| **Maven 仓库** | 存放 jar/aar 的服务器 | `google()`、`mavenCentral()`、阿里云镜像 |

关键点：**Android 项目里 Gradle 是干活的，Maven 是提供"货源"的。**

## 二、Gradle 是什么

Gradle 在 Android 项目里干两件事：

1. **打包**：把 Kotlin/Java 代码、XML 布局、图片资源，按 `build.gradle.kts` 里写的规则，编译、合并、压缩、签名，产出 APK 或 AAB；
2. **管依赖**：你写一行 `implementation("com.squareup.okhttp3:okhttp:4.12.0")`，它自动去仓库下载 jar/aar 并放进项目。

它相比 Maven 的优势：

- 用 **Kotlin DSL / Groovy DSL** 写配置，本质是代码，可以写逻辑；
- **增量构建**：只重新编译改动的部分；
- **构建缓存**：跨项目复用编译结果；
- **Gradle Daemon**：常驻进程，第二次构建明显更快。

## 三、Maven 是什么

Maven 是比 Gradle 更早的 Java 构建工具，用 `pom.xml` 描述项目。但它留下的最重要遗产不是构建方式，而是**仓库规范**：

```
groupId : artifactId : version
com.squareup.okhttp3 : okhttp : 4.12.0
```

这个三段式坐标，加上"按 groupId 分层建目录"的存储结构，成了整个 Java 生态的事实标准。所以：

- 用 Maven 构建的项目，依赖从 Maven 仓库来；
- 用 Gradle 构建的项目，依赖**也**从 Maven 仓库来；
- 你写 `implementation("...")` 时，Gradle 就是按 Maven 坐标去仓库里找文件。

## 四、两者的关系

```
你的代码
   ↓
Gradle（构建工具）── 按坐标请求依赖 ──→ Maven 仓库（google / mavenCentral / 阿里云镜像）
   ↓                                              ↓
APK / AAB                                      jar / aar
```

Android 项目默认会配置三个仓库：

| 仓库 | 内容 |
|---|---|
| `google()` | AndroidX、AGP 等 Google 自家产物 |
| `mavenCentral()` | 绝大多数第三方开源库 |
| `gradlePluginPortal()` | Gradle 插件 |

两个仓库都在国外，这就是同步慢的根源。

## 五、配置国内镜像

要分两步，很多人只做了第一步，结果还是慢。

### 5.1 换 Gradle 本体下载地址

Gradle 本体不是从 Maven 仓库下的，而是按 `gradle-wrapper.properties` 里的地址下载：

```properties
# gradle/wrapper/gradle-wrapper.properties
distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
# 原始地址：
# distributionUrl=https\://services.gradle.org/distributions/gradle-8.9-bin.zip
# 腾讯云镜像：
distributionUrl=https\://mirrors.cloud.tencent.com/gradle/gradle-8.9-bin.zip
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
```

> **注意**
> 版本号必须和原来的完全一致（`8.9` 就是 `8.9`），只换域名。`-bin` 是精简版，`-all` 含源码和文档，体积更大。

<img src="/images/android-dev/01-environment_04-wrapper地址.webp" alt="gradle-wrapper.properties 中的 distributionUrl" style="zoom:65%;" />

也可以手动下载 Gradle 压缩包，直接放进 wrapper 的缓存目录（**不要自己解压**，Gradle 会校验并解压）：

<img src="/images/android-dev/01-environment_04-wrapper目录.webp" alt="Gradle 下载包存放的 wrapper/dists 目录" style="zoom:65%;" />

### 5.2 换依赖仓库地址

新版 Android Studio 把仓库配置放在 `settings.gradle.kts`，要**同时改两处**：插件仓库和依赖仓库。

```kotlin
pluginManagement {
    repositories {
        // 镜像放最前面，命中后就不再请求后面的官方仓库
        maven("https://maven.aliyun.com/repository/gradle-plugin")
        maven("https://maven.aliyun.com/repository/google")
        maven("https://maven.aliyun.com/repository/public")
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        maven("https://maven.aliyun.com/repository/google")
        maven("https://maven.aliyun.com/repository/public")
        google()
        mavenCentral()
    }
}
```

保留 `google()` 和 `mavenCentral()` 作为兜底：镜像没有同步到的冷门库，还能回源下载。

### 5.3 老项目（Gradle 8 之前）的写法

如果项目里还是 `build.gradle`（Groovy），仓库写在根目录：

```groovy
allprojects {
    repositories {
        maven { url 'https://maven.aliyun.com/repository/google' }
        maven { url 'https://maven.aliyun.com/repository/public' }
        google()
        mavenCentral()
    }
}
```

> **常见错误**
> 在 Gradle 8+ 的项目里继续用 `allprojects` 配仓库，会直接报错 `Build was configured to prefer settings repositories over project repositories`。原因是 `FAIL_ON_PROJECT_REPOS` 禁止在模块里声明仓库，必须统一写到 `settings.gradle.kts`。

### 5.4 常用镜像地址

| 用途 | 地址 |
|---|---|
| Gradle 本体（腾讯云） | `https://mirrors.cloud.tencent.com/gradle/` |
| 阿里云公共仓库 | `https://maven.aliyun.com/repository/public` |
| 阿里云 Google 镜像 | `https://maven.aliyun.com/repository/google` |
| 阿里云 Gradle 插件镜像 | `https://maven.aliyun.com/repository/gradle-plugin` |
| 华为云 | `https://repo.huaweicloud.com/repository/maven/` |

## 六、常见问题

同步失败时，`Build` 面板里的报错通常就是下面这个样子——`Read timed out` 说明卡在下载，十有八九是网络问题：

<img src="/images/android-dev/01-environment_04-同步超时.webp" alt="Gradle 同步超时的典型报错" style="zoom:65%;" />

| 现象 | 原因 | 处理 |
|---|---|---|
| 卡在 `Downloading gradle-x.x-bin.zip` | 本体下载慢 | 改 `gradle-wrapper.properties` |
| 卡在 `Resolving dependencies` | 依赖仓库慢 | 改 `settings.gradle.kts` |
| 只改了一处，还是慢 | 插件仓库没换 | `pluginManagement` 也要配 |
| 报 `Could not resolve xxx` | 镜像未同步该库 | 保留官方仓库兜底，或临时关镜像 |
| 报 `Unsupported class file major version` | JDK 与 Gradle 版本不匹配 | 换 Gradle 或换 Gradle JDK |
| 改完配置不生效 | Gradle 缓存 | `File → Invalidate Caches`，或删 `~/.gradle/caches` |

## 七、小结

| 问题 | 答案 |
|---|---|
| Gradle 是什么 | Android 的构建工具，负责编译打包和依赖管理 |
| Maven 是什么 | 更早的构建工具，同时定义了依赖仓库的标准 |
| 两者关系 | Gradle 构建，从 Maven 格式的仓库取依赖，不是二选一 |
| 为什么慢 | Gradle 本体和依赖仓库都在国外 |
| 怎么解决 | 本体换 `gradle-wrapper.properties`，依赖换 `settings.gradle.kts`，两处都要改 |

配好镜像之后，`sync` 通常能从十几分钟降到一两分钟。接下来可以看 [libs.versions.toml](./05-libs.versions.toml依赖版本管理.md)，搞清楚项目里那些依赖版本是怎么集中管理的。

> **图片来源**：本文部分截图来自课程讲义，仅用于学习示意，界面细节请以你自己的 Android Studio 版本为准。
