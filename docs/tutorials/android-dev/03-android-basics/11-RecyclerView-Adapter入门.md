---
title: RecyclerView 与 Adapter 入门总结
description: "RecyclerView 与 Adapter 入门：Adapter 函数执行时机与关卡数据传递"
date: 2026-12-07
categories:
  - Android
tags:
  - Android
  - RecyclerView
  - Adapter
author: 剑桥折刀
---

# Android RecyclerView 和 Adapter 入门总结

本文结合当前项目中的
`LevelAdapter`、章节列表和关卡点击逻辑整理。目标是用大白话弄清楚：RecyclerView
和 Adapter 各自做什么、Adapter
的函数什么时候执行，以及用户点击关卡后，数据怎样传给 MainActivity。

## 一、RecyclerView 是什么？

可以把 `RecyclerView`
理解成一个**列表展示区域**。例如章节页面里有很多关卡，RecyclerView
负责把这些关卡显示出来，并在滚动时复用已经创建的 Item
View，避免每条数据都重新创建一套界面。

几个角色：

-   **RecyclerView**：列表展示区域。
-   **levelList**：保存关卡数据的列表。
-   **Adapter**：连接数据和 RecyclerView，告诉它每个 Item
    怎么创建、怎么显示。
-   **ViewHolder**：保存一个 Item 布局中的控件，方便重复使用。

可以把 Adapter 想成"数据和界面之间的中间人"。

## 二、项目中的 LevelAdapter

当前 Adapter 的构造参数大致如下：

``` kotlin
class LevelAdapter(
    private val chapterId: Int,
    private val levelList: ArrayList<Level>,
    private val openLevel: Int,
    private val listener: OnLevelClick
) : RecyclerView.Adapter<LevelAdapter.LevelViewHolder>()
```

创建 Adapter 时，需要传入四项内容：

| 参数 | 大白话解释 |
| --- | --- |
| `chapterId` | 当前显示的是第几章 |
| `levelList` | 当前章节有哪些关卡数据 |
| `openLevel` | 当前章节开放到第几关 |
| `listener` | 点击关卡后，用来通知外部（例如 MainActivity）的回调对象 |

Adapter 主要负责显示关卡，也可以负责监听每个 Item
的点击，再把点击信息通知
Activity。它通常不负责决定整个页面怎么跳转，而是把"用户点了哪一关"报告出去。

## 三、RecyclerView 和 Adapter 怎么连接？

在 Activity 中，通常会找到 RecyclerView，创建 Adapter，再设置给
RecyclerView。示意代码：

``` kotlin
val recyclerView = findViewById<RecyclerView>(R.id.recycler_view)

val adapter = LevelAdapter(
    chapterId,
    levelList,
    openLevel,
    this
)

recyclerView.layoutManager = GridLayoutManager(this, 2)
recyclerView.adapter = adapter
```

### 1. LayoutManager

``` kotlin
recyclerView.layoutManager = GridLayoutManager(this, 2)
```

它负责安排 Item 怎么摆放。这里的 `2`
表示每行两列，所以关卡以两列网格排列。

### 2. 设置 Adapter

``` kotlin
recyclerView.adapter = adapter
```

这句是把 Adapter 交给 RecyclerView。可以理解为 Activity 告诉
RecyclerView："关卡数据和每个关卡的显示方式都在这个 Adapter
里，需要显示列表时就找它。"

设置 Adapter 后，RecyclerView 会根据屏幕显示需要，向 Adapter 请求
Item。不是用户每点击一次关卡，就重新创建一次 Adapter。

## 四、Adapter 中的几个重要函数

### 1. ViewHolder：保存一个 Item 里的控件

示意代码：

``` kotlin
class LevelViewHolder(itemView: View) :
    RecyclerView.ViewHolder(itemView) {

    val tvLevelNum =
        itemView.findViewById<TextView>(R.id.tv_level_num)

    val tvLevelName =
        itemView.findViewById<TextView>(R.id.tv_level_name)
}
```

`itemView` 是一个关卡 Item 的整体 View，通常由 `item_level.xml`
加载而来。

ViewHolder 把 Item
内部要用到的控件找到并保存起来，之后绑定不同关卡数据时就能直接使用。

通俗理解：

-   `item_level.xml`：一个关卡的布局模板。
-   `itemView`：根据模板创建出来的实际界面。
-   `ViewHolder`：保存这个界面里各个控件的"收纳盒"。

### 2. onCreateViewHolder()：创建一个 Item 的界面

项目中的核心写法：

``` kotlin
override fun onCreateViewHolder(
    parent: ViewGroup,
    viewType: Int
): LevelViewHolder {
    val view = LayoutInflater.from(parent.context)
        .inflate(R.layout.item_level, parent, false)

    return LevelViewHolder(view)
}
```

它的工作是：**把一个 Item 布局文件加载成 View，并创建对应的
ViewHolder。**

-   `parent`：这个 Item 最终要放进去的父容器，通常是 RecyclerView。
-   `LayoutInflater`：负责把 XML 布局加载成 View 对象。
-   `R.layout.item_level`：要加载的关卡 Item 布局。
-   `parent, false`：生成 View 时暂时不直接把它添加到 parent，交给
    RecyclerView 管理。
-   `LevelViewHolder(view)`：把创建好的 View 交给 ViewHolder 管理。

RecyclerView 会复用 Item，因此并不是列表里的每条数据都必然永久对应一个新
View。

### 3. onBindViewHolder()：绑定数据，并设置点击监听器

这是理解 Adapter 最重要的函数之一。结合项目逻辑，核心结构大致如下：

``` kotlin
override fun onBindViewHolder(
    holder: LevelViewHolder,
    position: Int
) {
    val level = levelList[position]

    holder.tvLevelNum.text = level.id.toString()
    holder.tvLevelName.text = level.name

    if (level.id <= openLevel) {
        // 显示为开放状态
    } else {
        // 显示为锁定状态
    }

    if (level.id < openLevel) {
        // 显示皇冠：表示已经通关
    } else {
        // 隐藏皇冠
    }

    holder.itemView.setOnClickListener {
        listener.onLevelClick(chapterId, level)
    }
}
```

它主要做两件事。

**第一件事：把当前关卡的数据设置到 Item 上。**

``` kotlin
val level = levelList[position]
```

`position` 是列表中的位置，从 `0` 开始；关卡的 `id` 通常从 `1` 开始。

| position | level.id |
| --- | --- |
| 0 | 1 |
| 1 | 2 |
| 2 | 3 |

`levelList[position]` 就是取出当前 Item
应该显示的关卡数据。之后可以设置编号、名称、背景、文字颜色、皇冠等。

**第二件事：给当前 Item 设置点击监听器。**

``` kotlin
holder.itemView.setOnClickListener {
    listener.onLevelClick(chapterId, level)
}
```

这里不是立刻执行 `onLevelClick()`，而是提前给这个 Item
安装点击监听器。等用户真正点击这个 Item
时，监听器大括号里的代码才会执行。

特别注意：

-   `onBindViewHolder()`：提前绑定数据、设置监听器。
-   `setOnClickListener { ... }`：监听用户点击。
-   用户点击时：执行监听器里的代码。
-   用户点击时**不会因此重新进入 `onBindViewHolder()`**。

RecyclerView 复用某个 Item View、让它显示另一条数据时，可能再次调用
`onBindViewHolder()`。因此监听器也会随当前绑定的数据更新。

### 4. getItemCount()：告诉 RecyclerView 有多少条数据

项目中的代码：

``` kotlin
override fun getItemCount(): Int {
    return levelList.size
}
```

如果 `levelList` 有 5 个关卡，`levelList.size` 就是 `5`。RecyclerView
通过这个方法知道当前数据列表有多少项。

## 五、用户点击某一关时，完整过程是什么？

假设：

-   用户正在查看第 2 章。
-   第 2 章已经解锁。
-   `openLevel = 3`，表示第 2 章开放到第 3 关。
-   用户点击第 2 关。

数据示意：

``` kotlin
chapterId = 2
openLevel = 3

levelList = [
    Level(id = 1),
    Level(id = 2),
    Level(id = 3),
    Level(id = 4),
    Level(id = 5)
]
```

### 第一步：MainActivity 创建 Adapter

``` kotlin
val adapter = LevelAdapter(
    chapterId,
    levelList,
    openLevel,
    this
)

recyclerView.adapter = adapter
```

这里把章节编号、关卡列表、开放关卡编号，以及 `this` 传给 Adapter。

`this` 指当前 Activity 对象。因为 MainActivity 实现了 `OnLevelClick`
接口，所以它可以接收点击回调。

### 第二步：RecyclerView 请求并显示 Item

RecyclerView 会根据显示需要调用 Adapter 的方法：

1.  通过 `getItemCount()` 知道数据有多少条。
2.  需要创建 Item 时，调用 `onCreateViewHolder()`。
3.  需要让 Item 显示某条数据时，调用 `onBindViewHolder()`。

例如第 2 关在列表中的 `position = 1`：

``` kotlin
val level = levelList[1]
```

取到的就是 `Level(id = 2)`。`onBindViewHolder()` 将第 2 关的数据设置到
Item 上，并给它安装点击监听器。

### 第三步：用户点击第 2 关

用户点击已经显示出来的第 2 关 Item。之前安装的监听器被触发：

``` kotlin
holder.itemView.setOnClickListener {
    listener.onLevelClick(chapterId, level)
}
```

此时传出去的参数是：

``` kotlin
listener.onLevelClick(2, Level(id = 2))
```

也就是 `chapterId = 2`，`level.id = 2`。

### 第四步：Adapter 通过接口回调通知 MainActivity

接口定义：

``` kotlin
interface OnLevelClick {
    fun onLevelClick(chapterId: Int, level: Level)
}
```

MainActivity 实现接口：

``` kotlin
class MainActivity : AppCompatActivity(), OnLevelClick {

    override fun onLevelClick(chapterId: Int, level: Level) {
        // 处理用户点击关卡后的业务
    }
}
```

因为创建 Adapter 时传入了 `this`，所以 Adapter 调用：

``` kotlin
listener.onLevelClick(chapterId, level)
```

最终执行的就是 MainActivity 实现的 `onLevelClick()` 方法。

这就是**接口回调**：Adapter 不直接依赖
MainActivity，而是通过接口约定一个通知方法；用户点击后，Adapter
调用这个方法，把事件和数据交给实现接口的 Activity。

### 第五步：MainActivity 判断能否进入关卡

下面是解释业务流程的示例代码，不代表项目当前代码一定完全如此：

``` kotlin
override fun onLevelClick(chapterId: Int, level: Level) {

    // 先判断章节是否解锁
    if (!isChapterUnLicaked(chapterId)) {
        return
    }

    // 获取当前章节开放到第几关
    val openLevel = getChapterOpenLevel(chapterId)

    // 判断点击的关卡是否开放
    if (level.id > openLevel) {
        return
    }

    // 可以进入关卡
    // 获取对应题目
    // 跳转到答题页面
}
```

代入本例：

``` kotlin
chapterId = 2
level.id = 2
openLevel = 3
```

判断结果：

-   第 2 章已解锁。
-   `2 <= 3`，第 2 关已经开放。
-   因此可以继续获取题目并进入答题页面。

**注意：**当前展示的 Adapter
点击代码会无条件调用回调。即使某个关卡显示为灰色，也不代表它自动不能点击。是否允许进入，应该在业务逻辑中进行检查；也可以在
Adapter 中提前拦截锁定关卡，但重要业务判断仍应由 Activity 或业务层负责。

## 六、完整函数调用流程图

``` text
MainActivity
    |
    | setupChapterList()
    | 创建 LevelAdapter，传入 this
    v
RecyclerView.adapter = adapter
    |
    v
RecyclerView 向 Adapter 请求列表内容
    |
    +--> getItemCount()
    |       返回关卡数量
    |
    +--> onCreateViewHolder()
    |       加载 item_level.xml，创建 ViewHolder
    |
    +--> onBindViewHolder()
            绑定当前关卡数据
            设置 setOnClickListener
                    |
                    | 用户点击某个关卡
                    v
            listener.onLevelClick(chapterId, level)
                    |
                    v
MainActivity.onLevelClick(chapterId, level)
    |
    | 判断章节是否解锁
    | 判断关卡是否开放
    | 获取关卡题目
    v
进入答题页面
```

最重要的时间顺序：

``` text
先执行 onBindViewHolder()，安装点击监听器
                |
                v
          用户点击关卡
                |
                v
          执行点击监听器
                |
                v
          Adapter 调用接口
                |
                v
          MainActivity 处理业务
```

## 七、容易混淆的概念

| 概念 | 大白话解释 |
| --- | --- |
| RecyclerView | 列表展示区域 |
| Adapter | 连接数据和列表界面的中间人 |
| ViewHolder | 保存一个 Item 里的控件 |
| `onCreateViewHolder()` | 创建一个 Item 的界面 |
| `onBindViewHolder()` | 把数据放进 Item，并设置监听器 |
| `getItemCount()` | 告诉 RecyclerView 有多少条数据 |
| `setOnClickListener` | 监听用户点击 |
| `OnLevelClick` | 约定点击通知的方法 |
| `listener` | 接收点击通知的对象 |
| `onLevelClick()` | 用户点击后，接收关卡信息并处理的回调方法 |

## 八、最后记住这四句话

1.  **RecyclerView 负责展示列表。**
2.  **Adapter 负责告诉 RecyclerView 每个 Item 怎么创建、怎么显示。**
3.  **onBindViewHolder() 负责绑定数据，也可以提前给 Item
    安装点击监听器。**
4.  **用户点击后，Adapter 通过接口回调通知 MainActivity，由 MainActivity
    处理后续业务。**

这就是当前项目中
`RecyclerView + LevelAdapter + OnLevelClick + MainActivity`
的核心工作方式。
