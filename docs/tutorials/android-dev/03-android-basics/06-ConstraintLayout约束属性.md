---
title: ConstraintLayout 约束属性
description: "ConstraintLayout 约束属性详解：四边对齐约束的写法与统一规律"
date: 2026-12-07
categories:
  - Android
tags:
  - Android
  - ConstraintLayout
  - 布局
author: 剑桥折刀
---

# ConstraintLayout 约束属性

ConstraintLayout 是现在新建项目默认的根布局，核心思想是：**不靠层层嵌套，而是靠"约束"描述控件之间的位置关系**。这一篇把最常用的几组约束属性讲清楚。

## 一、四边对齐约束

约束属性有一条统一规律，很好记：

> **`layout_constraint 自己的边 _to_ 目标的边 Of`**
> 也就是"把自己的某条边，对齐到目标的某条边"。

水平方向（`Start` ≈ 左，`End` ≈ 右）：

| 属性 | 含义 | 常见用途 |
| --- | --- | --- |
| `Start_toStartOf` | 自己的起始边对齐目标的起始边 | 左对齐 |
| `End_toEndOf` | 自己的结束边对齐目标的结束边 | 右对齐 |
| `Start_toEndOf` | 自己的起始边对齐目标的结束边 | 放在目标右边 |
| `End_toStartOf` | 自己的结束边对齐目标的起始边 | 放在目标左边 |

```xml
<!-- 水平居中：左右都贴住父容器 -->
<Button
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    app:layout_constraintStart_toStartOf="parent"
    app:layout_constraintEnd_toEndOf="parent" />
```

垂直方向同理：

| 属性 | 含义 | 常见用途 |
| --- | --- | --- |
| `Top_toTopOf` | 顶边对齐顶边 | 顶部对齐 |
| `Bottom_toBottomOf` | 底边对齐底边 | 底部对齐 |
| `Top_toBottomOf` | 顶边对齐目标底边 | 放在目标下方 |
| `Bottom_toTopOf` | 底边对齐目标顶边 | 放在目标上方 |

```xml
<TextView android:id="@+id/tvTitle" android:text="标题" />

<!-- 描述放在标题下方 -->
<TextView
    android:id="@+id/tvDesc"
    app:layout_constraintTop_toBottomOf="@id/tvTitle" />
```

`tvDesc` 的顶边对齐 `tvTitle` 的底边，所以描述出现在标题下方。

### 1.1 完全居中

水平和垂直约束一起用，就是最常见的完全居中：

```xml
<Button
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="居中按钮"
    app:layout_constraintTop_toTopOf="parent"
    app:layout_constraintBottom_toBottomOf="parent"
    app:layout_constraintStart_toStartOf="parent"
    app:layout_constraintEnd_toEndOf="parent" />
```

## 二、bias：在约束范围内偏移

当上下两边都设了约束时，控件位置在"靠上"和"靠下"之间，可以用 `bias` 微调。

| 属性 | 含义 |
| --- | --- |
| `app:layout_constraintVertical_bias` | 垂直偏移量，范围 0.0 ~ 1.0 |
| `app:layout_constraintHorizontal_bias` | 水平偏移量，范围 0.0 ~ 1.0 |

| 值 | 效果 |
| --- | --- |
| `0.0` | 靠上（或靠左） |
| `0.5` | 居中 |
| `1.0` | 靠下（或靠右） |

生效前提：**对应方向的两边都设了约束**（比如同时写了 Top 和 Bottom 约束）。

## 三、percent：按父容器比例定宽

```xml
<View
    android:layout_width="0dp"
    android:layout_height="wrap_content"
    app:layout_constraintWidth_default="percent"
    app:layout_constraintWidth_percent="0.4" />
```

`constraintWidth_percent="0.4"` 表示宽度是父容器宽度的 40%。使用前提：宽度写 `0dp`。

> **bias 和 percent 的区别**
> `bias` 控制控件在约束范围内"偏多少"，**不改大小只改位置**；`percent` 控制占父容器的比例，**会改变大小**。两者都只在 ConstraintLayout 里有效。

## 四、dimensionRatio：固定宽高比

让 View 保持 `宽度 : 高度 = xx : xx`：

```xml
<View
    android:layout_width="0dp"
    android:layout_height="0dp"
    app:layout_constraintDimensionRatio="276:452"
    app:layout_constraintStart_toStartOf="parent"
    app:layout_constraintEnd_toEndOf="parent"
    app:layout_constraintTop_toTopOf="parent" />
```

生效前提：**宽或高至少有一个写成 `0dp`**。

| 写法 | 含义 |
| --- | --- |
| `"276:452"` | 默认宽:高 = 276:452 |
| `"H,276:452"` | 以宽度为基准算高度 |
| `"W,276:452"` | 以高度为基准算宽度 |

`"H,276:452"` 计算：高度 = 宽度 × 452 / 276。

典型场景：图片卡片、视频 16:9、Banner、正方形头像（`1:1`）、UI 给定具体尺寸（如 `276:452`）。

## 五、小结

ConstraintLayout 记四条：四边约束靠 `constraint 自己的边 _to_ 目标的边 Of`；`bias` 在约束范围内调位置、不改大小；`percent` 按父容器比例定尺寸、要配 `0dp`；`dimensionRatio` 锁宽高比、也要 `0dp`。学完这组，看项目里的布局 XML 就不会再对着 `layout_constraint` 那一串发懵了。
