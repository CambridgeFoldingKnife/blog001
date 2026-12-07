---
title: Android 基础开发
---

# 📱 Android 基础开发

> 从 Activity 到持久化，把应用真正跑起来

## 📚 本章概述

这一章开始接触 Android 框架本身：界面、布局、列表、弹窗、数据存储。内容按「工程启动 → 尺寸布局 → Activity → 列表 → 弹窗 → 文字图片 → 数据与架构」的顺序推进。

## 📖 学习内容

### 第一阶段：工程怎么跑起来

### [1. 安卓项目的启动顺序](01-安卓项目的启动顺序.md)
- Activity 承载页面
- 启动时如何找到 `<application>` 和 `intent-filter`
- 谁带 MAIN + LAUNCHER 谁先启动

### [2. AndroidManifest.xml 入门](02-AndroidManifest.xml入门.md)
- Activity 要注册
- intent-filter 与启动页
- exported、主题与图标配置

### 第二阶段：尺寸、间距、透明度

### [3. dp、sp、px 的关系](03-dp-sp-px的关系.md)
- px / dp / sp / density 的区别
- 查询 densityDpi、px 与 dp 换算
- 多套 dimens 怎么生效

### [4. 内外边距细讲](04-内外边距细讲.md)
- padding 与 margin 的区别
- 设在父容器和子组件的不同效果

### [5. 常用布局属性](05-常用布局属性.md)
- scaleType、LinearLayout、`<View>`、contentDescription
- gravity 与 layout_gravity、padding 与 margin

### [6. ConstraintLayout 约束属性](06-ConstraintLayout约束属性.md)
- 四边对齐约束、bias、percent、dimensionRatio

### [7. 不透明度](07-不透明度.md)
- 不透明度与十六进制对照
- 透明度 vs 不透明度的换算

### 第三阶段：Activity 基础

### [8. Activity 常用 API 手册](08-Activity常用API手册.md)
- Activity 与 Context、Intent、LayoutInflater
- 生命周期、Toast/Log/Dialog
- 系统服务与键盘操作

### [9. 零散知识点杂烩](09-零散知识点杂烩.md)
- super.onCreate、enableEdgeToEdge
- Array/ArrayList、List/MutableList
- bias 不生效、match_parent 与 margin 冲突

### 第四阶段：列表和适配器

### [10. RecyclerView 基础](10-RecyclerView基础.md)
- RecyclerView 是什么、LayoutManager、ViewHolder

### [11. RecyclerView 与 Adapter 入门总结](11-RecyclerView-Adapter入门.md)
- onCreateViewHolder / onBindViewHolder / getItemCount
- ViewHolder 复用、item 点击回调

### 第五阶段：弹窗与用户交互

### [12. Dialog 与反馈输入框](12-Dialog与反馈输入框.md)
- 普通 Dialog、EditText 输入、按钮启用禁用

### [13. BottomSheetDialog 与退出弹窗](13-BottomSheetDialog与退出弹窗.md)
- 底部滑出弹窗、BottomSheetBehavior、遮罩透明度

### 第六阶段：文字里嵌图片

### [14. SpannableString 与 ImageSpan](14-SpannableString与ImageSpan.md)
- 一段文字里插入图片、ImageSpan 的 bounds

### 第七阶段：时间与数据

### [15. 时间处理与 Room 存储](15-时间处理与Room存储.md)
- Long 时间戳 vs String vs LocalDateTime
- DateTimeFormatter、Room TypeConverter

### 第八阶段：架构和模式

### [16. 单例模式](16-单例模式.md)
- 为什么 Android 常写单例、双重检查锁
- applicationContext、与 Spring 对比

## 📖 计划内容

以下内容整理中：

1. SharedPreferences 数据持久化
2. 日志的查看和排错（Logcat 使用技巧）
3. 标题栏与系统状态栏重叠的处理

> **特别注意**
> 学这一章之前，请先完成 [Kotlin 基础语法](../02-kotlin-basics/) 和 [开发环境搭建](../01-environment/)。
