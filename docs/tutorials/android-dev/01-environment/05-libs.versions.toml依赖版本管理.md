---
title: libs.versions.toml 依赖版本管理
description: "Gradle Version Catalog：libs.versions.toml 的四个段落、命名规则、bundle 分组与迁移方式"
date: 2026-12-22
categories:
  - Android
tags:
  - Android
  - Gradle
  - Version Catalog
  - 依赖管理
author: 剑桥折刀
---

# libs.versions.toml 依赖版本管理

新版 Android Studio 建完项目，`gradle/` 目录下会多出一个 `libs.versions.toml`。很多新手直接忽略它，继续在 `build.gradle.kts` 里手写版本号，结果版本散落各处，升级时到处改。

这个文件就是 Gradle 的 **Version Catalog（版本目录）**，专门解决"版本集中管理"。

## 一、它解决什么问题

没有它的时候：

```kotlin
// app/build.gradle.kts
dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("com.google.android.material:material:1.12.0")
}

// feature/build.gradle.kts
dependencies {
    implementation("androidx.core:core-ktx:1.13.1")   // 同一版本写了两遍
}
```

问题很明显：

- 同一个库在多个模块里重复写版本，升级要全局搜索；
- 版本号是纯字符串，写错只能等编译报错；
- IDE 没有补全提示。

用了 Version Catalog：

```toml
# gradle/libs.versions.toml
[versions]
coreKtx = "1.13.1"

[libraries]
androidx-core-ktx = { group = "androidx.core", name = "core-ktx", version.ref = "coreKtx" }
```

```kotlin
dependencies {
    implementation(libs.androidx.core.ktx)   // 有补全、有类型检查
}
```

改版本只需要动 TOML 里的一行。

## 二、文件位置

```
项目根目录/
├── gradle/
│   ├── libs.versions.toml     ← 就是它
│   └── wrapper/
├── build.gradle.kts
└── settings.gradle.kts
```

Gradle 会**自动**把这个位置的 `libs.versions.toml` 识别为默认版本目录，不需要在 `settings.gradle.kts` 里额外声明。

## 三、四段结构

### 3.1 完整示例

```toml
[versions]
agp = "8.7.3"
kotlin = "2.0.21"
coreKtx = "1.13.1"
appcompat = "1.7.0"
material = "1.12.0"
lifecycle = "2.8.7"
junit = "4.13.2"

[libraries]
androidx-core-ktx = { group = "androidx.core", name = "core-ktx", version.ref = "coreKtx" }
androidx-appcompat = { group = "androidx.appcompat", name = "appcompat", version.ref = "appcompat" }
material = { group = "com.google.android.material", name = "material", version.ref = "material" }
androidx-lifecycle-runtime-ktx = { group = "androidx.lifecycle", name = "lifecycle-runtime-ktx", version.ref = "lifecycle" }
junit = { group = "junit", name = "junit", version.ref = "junit" }

[bundles]
androidx-base = ["androidx-core-ktx", "androidx-appcompat", "androidx-lifecycle-runtime-ktx"]

[plugins]
android-application = { id = "com.android.application", version.ref = "agp" }
kotlin-android = { id = "org.jetbrains.kotlin.android", version.ref = "kotlin" }
```

> **说明**
> 上面是示例版本号，实际以你创建项目时 IDE 写入的为准。TOML 里的数字不能写 `8.x` 这种范围，必须是具体的版本。

### 3.2 各段作用

| 段落 | 作用 | 是否必需 |
|---|---|---|
| `[versions]` | 集中定义版本号，供其他段引用 | 必需 |
| `[libraries]` | 定义依赖库（groupId / name / version） | 必需 |
| `[bundles]` | 把多个库打包成一个别名，一次引入 | 可选 |
| `[plugins]` | 定义 Gradle 插件及其版本 | 有插件就需要 |

### 3.3 两种写法

```toml
# 写法一：group + name + version.ref（推荐，可读性好）
androidx-core-ktx = { group = "androidx.core", name = "core-ktx", version.ref = "coreKtx" }

# 写法二：完整坐标字符串
androidx-core-ktx = "androidx.core:core-ktx:1.13.1"

# 写法三：不指定版本（版本由 BOM 管理时使用）
androidx-compose-ui = { group = "androidx.compose.ui", name = "ui" }
```

Compose 项目通常用 BOM 统一版本，所以 Compose 相关库故意不写 `version`。

## 四、在 build.gradle.kts 里怎么用

### 4.1 根目录 build.gradle.kts

```kotlin
plugins {
    alias(libs.plugins.android.application) apply false
    alias(libs.plugins.kotlin.android) apply false
}
```

`apply false` 表示"只声明版本，不在根项目应用"，真正的应用放在模块里。

### 4.2 app/build.gradle.kts

```kotlin
plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.appcompat)
    implementation(libs.material)
    implementation(libs.androidx.lifecycle.runtime.ktx)

    // 使用 bundle，一行引入三个库
    implementation(libs.bundles.androidx.base)

    testImplementation(libs.junit)
}
```

## 五、命名规则（重要）

TOML 里的中划线 `-`，在 Kotlin 代码里会变成点 `.` 分段：

| TOML 中的名字 | 代码里的写法 |
|---|---|
| `androidx-core-ktx` | `libs.androidx.core.ktx` |
| `androidx-lifecycle-runtime-ktx` | `libs.androidx.lifecycle.runtime.ktx` |
| `android-application`（plugins） | `libs.plugins.android.application` |
| `androidx-base`（bundles） | `libs.bundles.androidx.base` |

> **常见错误**
> 在 TOML 里写 `androidx.core.ktx`（用点），生成出来的访问路径会变成多级嵌套，和预期不一致。**TOML 里统一用中划线。**

## 六、bundle 分组

同一组依赖经常一起出现时，打包成一个 bundle：

```toml
[bundles]
compose = ["androidx-compose-ui", "androidx-compose-ui-tooling-preview", "androidx-compose-material3"]
```

使用：

```kotlin
dependencies {
    implementation(libs.bundles.compose)
}
```

适合 Compose、网络库、测试库这种"成套出现"的场景。注意 bundle 只是别名，不会减少体积，依赖照样全部打包。

## 七、从旧写法迁移

老项目常见的是 `ext` 变量：

```kotlin
// 旧写法（Groovy）
ext {
    coreKtxVersion = "1.13.1"
}
```

迁移方式有两种：

1. **手动**：把版本抽到 `[versions]`，依赖抽到 `[libraries]`，逐个替换；
2. **自动**：Android Studio 里 `右键 build.gradle → Refactor → Migrate to Version Catalog`，会尽量自动转换。

迁移后记得全局搜索一下旧变量名，确认没有遗漏。

## 八、常见问题

| 现象 | 原因 | 处理 |
|---|---|---|
| `Unresolved reference: libs` | 文件不在 `gradle/libs.versions.toml` | 检查路径，必须叫这个名字 |
| 改完 TOML 没生效 | 没 sync | 点 `Sync Now` |
| 别名冲突 | 两个名字转换后路径相同 | 改其中一名的中划线位置 |
| 版本冲突报错 | 同一库被不同版本引入 | `./gradlew :app:dependencies` 查依赖树 |
| IDE 不提示 `libs.` | 索引未更新 | Invalidate Caches 后重启 |

## 九、小结

| 要点 | 内容 |
|---|---|
| 是什么 | Gradle 的版本目录，集中管理依赖与插件版本 |
| 放哪 | `gradle/libs.versions.toml`，自动生效 |
| 四段 | `versions` / `libraries` / `bundles` / `plugins` |
| 怎么用 | `libs.xxx.yyy`、`libs.bundles.xxx`、`libs.plugins.xxx` |
| 命名 | TOML 用中划线，代码里转成点 |
| 好处 | 版本集中、有补全、改一处全生效 |

看懂了这个文件，再去看 [工程配置文件详解](./06-工程配置文件详解.md)，就能把 `settings.gradle.kts`、`build.gradle.kts`、`gradle.properties` 各自的职责一次理清。
