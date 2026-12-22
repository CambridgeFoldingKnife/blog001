---
title: Kotlin 基础语法
---

# 🟣 Kotlin 基础语法

> Android 官方开发语言，从语法到面向对象一次学透

## 📚 本章概述

本章是 Android 开发的语言基础。Kotlin 代码可以直接跑在 JVM 上，所以这一章不需要真机和模拟器，装好 Android Studio 或任意 Kotlin 环境就能练习。

内容按「变量 → 空安全 → 流程 → 集合 → 面向对象 → 函数式 → 类型系统」的顺序推进，后面出现的每个概念，前面都已经铺好了前置知识。

## 📖 学习内容

### [1. Kotlin 初识与运行原理](01-Kotlin初识与运行原理.md)
- Kotlin 是什么，为什么要学
- Kotlin 与 Java 的关系
- 代码跑在 JVM 上意味着什么
- 环境配置

### [2. 认识 MainActivity 与项目结构](02-认识MainActivity与项目结构.md)
- MainActivity.kt 文件结构
- setContent 与界面入口
- Padding 的内外边距区别

### [3. 变量与基本数据类型](03-变量与基本数据类型.md)
- 打印输出
- val 与 var
- 基本数据类型
- 类型推断与类型转换
- 模板字符串

### [4. 空安全](04-空安全.md)
- 为什么需要空安全
- 可空类型与非空类型
- `?.`、`?:`、`!!`、`?.let`
- 把可空值一路处理干净

### [5. 流程控制语句](05-流程控制语句.md)
- if 表达式
- when 表达式
- for 循环与区间

### [6. 集合操作](06-集合操作.md)
- List 集合
- Map 集合
- 集合操作符
- 链式调用

### [7. 函数与面向对象](07-函数与面向对象.md)
- 函数定义
- 主构造函数与次构造函数
- Java Bean 与 Kotlin Bean 的对比
- 类的初始化顺序

### [8. 高阶函数与回调](08-高阶函数与回调.md)
- 函数类型
- 把函数当参数传的五种写法
- `fun interface` 与 Java 接口回调
- 逐行读懂一段真实回调代码
- 回调的线程与生命周期坑

> 附：[Lambda 表达式速查](08.1-Lambda表达式.md)，讲 `it`、尾随 Lambda、`return@` 等语法细节。

### [9. 类的继承](09-类的继承.md)
- 类默认是 final
- open 与 override
- 子类调用父类构造函数
- 多态与复用

### [10. 接口的实现](10-接口的实现.md)
- 接口声明与多实现
- 默认方法与接口属性
- 接口 vs 继承
- `fun interface` 与 SAM 转换

### [11. 数据类 data class](11-数据类data-class.md)
- 为什么需要 data class
- 自动生成的方法
- copy 与解构声明
- 实战：接口数据模型

### [12. object 关键字与单例](12-object单例.md)
- 为什么需要单例
- object 单例
- 和 Java 单例对比
- 线程安全与懒加载

### [13. 伴生对象](13-伴生对象.md)
- 从 Java 的 static 说起
- companion object 基本用法
- 和 Java static 的差异
- 工厂方法与常量

### [14. 枚举类](14-枚举类.md)
- 基础枚举
- 带参数的枚举
- 枚举的方法与属性
- when 配合枚举
- 枚举 vs 密封类

### [15. 扩展函数](15-扩展函数.md)
- 基本语法与 `this`
- 给系统类加工具方法
- 扩展属性
- Android 里的实际用法

### [16. 泛型](16-泛型.md)
- 为什么需要泛型
- 泛型类与泛型函数
- 类型约束
- 型变：out 与 in
- 星投影与 reified

### [17. 异常处理](17-异常处理.md)
- try / catch / finally
- Kotlin 没有受检异常
- throw、require、check
- runCatching
- 实战：valueOf 转换兜底

### [18. 作用域函数](18-作用域函数.md)
- 五个作用域函数速查
- let / apply / also / run / with
- 怎么选
- 常见坑

### [19. 协程](19-协程.md)
- 为什么需要协程、回调地狱的替代方案
- suspend 挂起函数与 `delay`
- launch 与 async 的区别
- coroutineScope 并发执行
- Dispatchers 调度器与线程切换
- lifecycleScope 与 viewModelScope 的生命周期绑定对比
- 定时循环、Job 与协程取消

## 🎯 学习目标

- 能读懂 Android 项目里的 Kotlin 代码
- 能自己写出类、接口、数据类
- 理解空安全、单例、伴生对象、回调在 Android 中的常见用途
- 能看懂 `List<T>`、`StateFlow<T>` 这类泛型声明
