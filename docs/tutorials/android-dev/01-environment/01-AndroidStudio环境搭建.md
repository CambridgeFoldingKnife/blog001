---
title: Android Studio 环境搭建
description: "Android Studio 安装、SDK 与模拟器配置、真机调试的完整流程和常见报错处理"
date: 2026-12-22
categories:
  - Android
tags:
  - Android
  - 环境搭建
  - Android Studio
  - 模拟器
  - 真机调试
author: 剑桥折刀
---

# Android Studio 环境搭建

环境搭建这一步，80% 的人会卡在同一个地方：**Gradle 同步失败**。安装本身很简单，麻烦的是依赖下载和模拟器/真机识别。这篇把流程理顺，把常见的坑一次说清。

## 一、装之前先确认三件事

| 项目 | 建议 | 原因 |
|---|---|---|
| 内存 | **16GB 以上** | Android Studio + Gradle + 模拟器同时跑，8GB 会频繁卡死 |
| 磁盘 | 预留 **40GB 以上** | IDE 本体、SDK、模拟器镜像、构建缓存都很占空间 |
| 路径 | **不能有中文和空格** | SDK、项目、安装目录都适用，否则 Gradle 和 adb 会莫名报错 |

> **特别注意**
> 安装路径、SDK 路径、项目路径，三者都要避开中文。这是新手最容易忽略、又最难排查的问题。

## 二、安装 Android Studio

1. 到 [developer.android.google.cn/studio](https://developer.android.google.cn/studio) 下载对应系统的安装包；
2. 一路 Next，安装类型选 **Standard**；
3. 首次启动会进入设置向导，选择 **Standard** 安装类型，它会自动下载 SDK 和必要工具；
4. 如果弹出 **Proxy** 配置窗口，**直接 Cancel**（除非你确实在用代理）。

安装过程中会询问要装哪些组件，**记得勾上 Android Virtual Device**（模拟器），否则后面没有可用设备：

<img src="/images/android-dev/01-environment_01-安装组件.webp" alt="安装时勾选 Android Virtual Device" style="zoom:55%;" />

安装类型选择页，选 **Standard** 即可，Custom 需要自己逐个挑组件：

<img src="/images/android-dev/01-environment_01-安装类型.webp" alt="安装类型选择 Standard" style="zoom:55%;" />

### 关于 JDK

老教程会教你单独装 JDK、配 `JAVA_HOME`。**现在不需要了**：Android Studio 自带 JetBrains Runtime（JBR），新建项目直接能用。

如果确实想换 JDK 版本，在：

```
Settings → Build, Execution, Deployment → Build Tools → Gradle → Gradle JDK
```

这里选择 IDE 内置的 JBR 或你本机安装的 JDK 即可，不用改系统环境变量。

<img src="/images/android-dev/01-environment_01-GradleJDK.webp" alt="Gradle JDK 设置位置" style="zoom:60%;" />

## 三、配置 SDK

打开 **SDK Manager**（右上角 SDK Manager 图标，或 `Settings → Languages & Frameworks → Android SDK`），至少装这几项：

| 组件 | 作用 | 是否必装 |
|---|---|---|
| SDK Platform（Android 15 / API 35） | 编译时用的系统 API | ✅ 必装 |
| SDK Platform（API 34 或更低一个版本） | 兼容测试用 | 建议 |
| Android SDK Build-Tools | 打包、aapt2 等构建工具 | ✅ 必装 |
| Android SDK Platform-Tools | 内含 `adb`，连接设备用 | ✅ 必装 |
| Android Emulator | 官方模拟器 | 用模拟器则必装 |
| Android SDK Command-line Tools | 命令行工具 | 建议 |

**几个概念别混：**

- `compileSdk` 决定你能调用哪些 API，对应这里装的 Platform；
- `minSdk` 决定 App 能装在多老的手机上，和装哪个 Platform 无关；
- `targetSdk` 决定系统用哪套行为规范对待你的 App。

## 四、创建第一个项目

`New Project` 之后会看到一堆模板，最容易选错的是这两个：

| 模板 | 适用场景 | 语言 |
|---|---|---|
| **Empty Views Activity** | 传统 XML 布局开发 | Java / Kotlin 都行 |
| Empty Activity | Jetpack Compose 开发 | **只能 Kotlin** |

> **常见错误**
> 如果在项目配置页发现「Language」选项是灰的、只能选 Kotlin，说明上一步选了 Compose 模板。想用 XML + Java，请退回去选 **Empty Views Activity**。

模板选择页里，`Empty Views Activity` 就是传统 XML 布局开发用的模板：

<img src="/images/android-dev/01-environment_01-选择模板.webp" alt="选择 Empty Views Activity 模板" style="zoom:60%;" />

创建时的几个参数：

| 参数 | 说明 | 建议 |
|---|---|---|
| Name | 应用名，也是项目文件夹名 | 英文 |
| Package name | 包名，相当于 App 的唯一身份证 | 倒置域名，如 `com.example.demo` |
| Save location | 项目存放路径 | 不能有中文 |
| Language | Java / Kotlin | 选 Kotlin |
| Minimum SDK | 最低支持版本 | 新手选 API 24 即可覆盖绝大多数设备 |
| Build configuration language | 构建脚本语言 | **Kotlin DSL**（新版默认） |

<img src="/images/android-dev/01-environment_01-项目配置.webp" alt="新建项目配置面板的各项参数" style="zoom:60%;" />

## 五、模拟器

### 创建 AVD

`Device Manager → Create Virtual Device`：

1. 选设备型号（Pixel 系列即可）；
2. 选系统镜像，建议和 `compileSdk` 一致（如 API 35）；
3. 下载镜像后 Finish，点 ▶ 启动。

### 硬件加速

模拟器本质是虚拟机，必须开硬件加速：

- macOS：默认使用 Hypervisor.framework，无需额外配置；
- Windows：需要开启 BIOS 虚拟化，并安装 WHPX 或 HAXM。

如果启动时提示"未开启硬件加速"，先检查 BIOS 里的 VT-x / SVM 是否打开。

### 第三方模拟器

雷电、MuMu 这类模拟器对新手更友好，但它们是独立进程，Android Studio 不一定能自动识别。需要手动连接：

```bash
# 先确认模拟器监听的端口（雷电常见 5555，MuMu 常见 7555）
adb connect 127.0.0.1:5555
adb devices
```

> **常见错误**
> 电脑上装了手机助手类软件（360、豌豆荚等）时，它们会抢占 5037 端口，导致 `adb devices` 列不出设备。关掉这些软件即可。

## 六、真机调试

### 1. 打开开发者选项

`设置 → 关于手机 → 版本号`，**连续点击 7 次**，直到提示"您已处于开发者模式"。

部分厂商（小米、OPPO、vivo）的入口在"其他设置"或"系统设置"里，路径略有差异。

### 2. 开启 USB 调试

`设置 → 开发者选项 → USB 调试`，打开。用数据线连电脑后，手机会弹出"是否允许 USB 调试"，勾选"始终允许"并确定。

<img src="/images/android-dev/01-environment_01-USB调试.webp" alt="开发者选项中的 USB 调试开关" style="zoom:35%;" />

### 3. 验证连接

```bash
adb devices
# 正常输出：
# List of devices attached
# 3A21FDH2004  device
```

显示 `device` 才算成功；显示 `unauthorized` 说明没点授权弹窗；列表为空多半是线或驱动问题。

### 4. 无线调试（Android 11+）

`开发者选项 → 无线调试 → 使用配对码配对`，然后在电脑上：

```bash
adb pair 手机IP:配对端口
adb connect 手机IP:调试端口
```

> **常见错误**
> 数据线只能充电、不能传数据时，`adb devices` 永远为空。换一根能传数据的线往往就解决了——这是最常见的"假故障"。

## 七、常见问题速查

| 现象 | 原因 | 处理 |
|---|---|---|
| Gradle 同步卡住、下载超时 | 依赖来自国外仓库 | 配国内镜像，见 [Gradle 与 Maven](./04-Gradle与Maven.md) |
| 新建项目报 `SDK location not found` | 缺 `local.properties` | 用 Android Studio 打开一次项目，会自动生成 |
| 中文路径报错 | 路径含中文/空格 | 换到纯英文路径重建 |
| 模拟器黑屏 | 未开硬件加速 / 镜像损坏 | 检查虚拟化，重下镜像 |
| 真机不识别 | 线、驱动、端口占用 | 换线 → 装驱动 → 关手机助手 |
| 改完图标不生效 | Launcher 缓存 | 卸载重装或换启动器 |

## 八、小结

| 环节 | 关键动作 | 易错点 |
|---|---|---|
| 安装 | 路径纯英文，代理弹窗 Cancel | 别单独装 JDK |
| SDK | 装 Platform + Build-Tools + Platform-Tools | `compileSdk` 与 Platform 对应 |
| 建项目 | XML 选 Empty Views Activity | Compose 模板只能 Kotlin |
| 模拟器 | 开硬件加速，必要时 `adb connect` | 端口被手机助手占用 |
| 真机 | 7 连点版本号 → USB 调试 → 授权 | 数据线可能只能充电 |

环境跑通之后，下一步就是搞清楚**点击图标到界面显示之间发生了什么**，这会直接决定你后面能不能看懂启动优化。

> **图片来源**：本文部分截图来自课程讲义，仅用于学习示意，界面细节请以你自己的 Android Studio 版本为准。
