---
title: RecyclerView 基础
description: "RecyclerView 基础：View 复用机制及为何用它替代 LinearLayout 列表"
date: 2026-12-07
categories:
  - Android
tags:
  - Android
  - RecyclerView
  - 列表
author: 剑桥折刀
---

# RecyclerView 到底是什么

> 一句话：**RecyclerView 是一个"只创建少量 View，反复复用"的列表容器。**
> 它不是把 100 个 View 一次性全造出来，而是屏幕上有几个就造几个，滑走一个，回收一个，再拿来装下一条数据。

---

## 1. 为什么需要它

如果只有 5 个关卡，用 `LinearLayout` 手写 5 个也可以。

但列表通常会：

- 有几十、几百条
- 要上下滚动
- 数据会变（解锁、刷新）
- 每条长得差不多

如果每条都 `findViewById`、都新建 View，内存和性能都吃不消。RecyclerView 解决的就是这件事：**复用**。

模板里的 `ProgressFragment` 用的是 `ScrollView + LinearLayout + 动态 inflate`，那是老写法；RecyclerView 是现在更常用的替代方案。

---

## 2. 四个角色

先记住这张表，后面代码就不会晕：

| 角色 | 类比 | 职责 |
|---|---|---|
| `RecyclerView` | 货架 / 窗口 | 负责滚动、回收、把 item 摆出来 |
| `LayoutManager` | 摆放规则 | 决定竖着排、横着排、几列 |
| `Adapter` | 供货员 / 翻译官 | 告诉 RecyclerView：一共几条、每条长什么样 |
| `ViewHolder` | 一个格子 / 一个盘子 | 存一行里的控件（圆圈、名字） |
| `item 布局` | 一格的样子 | `item_level.xml`，描述单条长什么样 |

一句话：

> **RecyclerView 管"摆"，LayoutManager 管"怎么摆"，Adapter 管"给什么"，ViewHolder 管"这一格有哪些控件"。**

---

## 3. RecyclerView 是怎么跑起来的

假设屏幕要显示第 0 行：

```text
RecyclerView：我要显示第 0 行，Adapter 你有几条？
    → getItemCount()

RecyclerView：有没有可以复用的格子？
    → 没有：onCreateViewHolder()  造一个新格子
    → 有：直接拿旧的

RecyclerView：把第 0 条数据填进这个格子
    → onBindViewHolder(holder, 0)

格子摆到屏幕上
```

### 复用的意思

假设有 100 条数据，屏幕一次只能看到 6 条：

- `onCreateViewHolder` 可能只执行 7~8 次
- `onBindViewHolder` 会随着滚动反复执行很多次

滑出屏幕的 item 不会销毁，而是被回收，等下一行进来时**换一份数据继续用**。

所以：

- `onCreateViewHolder`：造 View，次数少
- `onBindViewHolder`：填数据，次数多

---

## 4. 三个必须实现的方法

| 方法 | 谁调用 | 做什么 |
|---|---|---|
| `getItemCount()` | RecyclerView | 告诉它一共几条数据 |
| `onCreateViewHolder(parent, viewType)` | RecyclerView | 造一个 item 的 View |
| `onBindViewHolder(holder, position)` | RecyclerView | 把第 `position` 条数据填进 holder |

### `onCreateViewHolder` 里的 `parent, false`

```kotlin
val view = LayoutInflater.from(parent.context)
    .inflate(R.layout.item_level, parent, false)
```

- `parent`：RecyclerView 自己，用来提供布局参数
- `false`：先别把 item 挂到 RecyclerView 上，RecyclerView 之后自己挂
- 如果写 `true`，item 会立刻被挂上去，容易布局错乱

---

## 5. 用你的关卡列表走一遍

### 5.1 数据

```kotlin
class Level(val id: Int, val name: String)
```

```kotlin
val levelList = ArrayList<Level>()
levelList.add(Level(1, "加法 I"))
levelList.add(Level(2, "加法 II"))
levelList.add(Level(3, "加法 III"))
levelList.add(Level(4, "等于五 I"))
levelList.add(Level(5, "等于五 II"))
```

### 5.2 单条布局

`res/layout/item_level.xml`：

- 一个 96dp 圆形 TextView：显示关卡号
- 一个 TextView：显示关卡名

RecyclerView 的 XML 里**不写 item**，item 是单独文件。

### 5.3 Adapter（完整版，初学者写法）

> 注意：背景资源名以你项目实际文件为准，你现在是 `level_bg_open` / `level_bg_off`。

```kotlin
package com.drojian.mathgamemini

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class LevelAdapter(
    levelList: ArrayList<Level>,
    openLevel: Int,
    listener: OnLevelClick
) : RecyclerView.Adapter<LevelAdapter.LevelViewHolder>() {

    private val levelList = levelList
    private val openLevel = openLevel
    private val listener = listener

    class LevelViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val numberText: TextView = itemView.findViewById(R.id.tv_level_num)
        val nameText: TextView = itemView.findViewById(R.id.tv_level_name)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): LevelViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_level, parent, false)
        return LevelViewHolder(view)
    }

    override fun onBindViewHolder(holder: LevelViewHolder, position: Int) {
        val level = levelList[position]
        val context = holder.itemView.context

        holder.numberText.text = level.id.toString()
        holder.nameText.text = level.name

        if (level.id <= openLevel) {
            holder.numberText.setBackgroundResource(R.drawable.level_bg_open)
            holder.nameText.setTextColor(context.getColor(R.color.text_dark))
        } else {
            holder.numberText.setBackgroundResource(R.drawable.level_bg_off)
            holder.nameText.setTextColor(context.getColor(R.color.text_gray))
        }

        holder.itemView.setOnClickListener {
            listener.onLevelClick(level)
        }
    }

    override fun getItemCount(): Int {
        return levelList.size
    }

    interface OnLevelClick {
        fun onLevelClick(level: Level)
    }
}
```

### 5.4 `onBindViewHolder` 逐行翻译

```kotlin
val level = levelList[position]
```

- `position` 是"第几行"，从 0 开始
- 第 1 行 `position = 0`，第 2 行 `position = 1`
- 不要拿 `position` 当关卡号；你的关卡号是 `level.id`，从 1 开始

```kotlin
holder.numberText.text = level.id.toString()
holder.nameText.text = level.name
```

- 把数字填进圆圈
- 把名字填进下面的 TextView

```kotlin
if (level.id <= openLevel)
```

`<=` = **小于或等于**。

假设 `openLevel = 3`（解锁到第 3 关）：

| level.id | `level.id <= 3` | 结果 |
|---|---|---|
| 1 | true | 绿色 |
| 2 | true | 绿色 |
| 3 | true | 绿色 |
| 4 | false | 灰色 |
| 5 | false | 灰色 |

```kotlin
holder.numberText.setBackgroundResource(R.drawable.level_bg_open)
```

换成绿色圆形背景。

```kotlin
holder.nameText.setTextColor(context.getColor(R.color.text_dark))
```

把名字颜色换成深色。

```kotlin
holder.itemView.setOnClickListener {
    listener.onLevelClick(level)
}
```

这段**现在不执行**，只是"记住"：

> 用户点这一行时，把这一行的 `level` 传给 `listener`。

`listener` 是 MainActivity 传进来的对象，由 MainActivity 决定：没解锁就 Toast，已解锁就进关卡。

### 5.5 MainActivity 里把 Adapter 挂上

```kotlin
class MainActivity : BaseActivity(), LevelAdapter.OnLevelClick {

    private var openLevel = 1

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        // ... 顶部栏、状态栏、底部 Tab ...

        val sp = getSharedPreferences("math_game", Context.MODE_PRIVATE)
        openLevel = sp.getInt("passed_level", 1)

        setupLevelList()
    }

    private fun setupLevelList() {
        val levelList = ArrayList<Level>()
        levelList.add(Level(1, getString(R.string.level_add_1)))
        levelList.add(Level(2, getString(R.string.level_add_2)))
        levelList.add(Level(3, getString(R.string.level_add_3)))
        levelList.add(Level(4, getString(R.string.level_equal_5_1)))
        levelList.add(Level(5, getString(R.string.level_equal_5_2)))

        val recycler = findViewById<RecyclerView>(R.id.rv_level_list)
        recycler.layoutManager = GridLayoutManager(this, 2)
        recycler.adapter = LevelAdapter(levelList, openLevel, this)
    }

    override fun onLevelClick(level: Level) {
        if (level.id > openLevel) {
            Toast.makeText(this, R.string.level_locked_tip, Toast.LENGTH_SHORT).show()
            return
        }

        Toast.makeText(
            this,
            getString(R.string.level_open_tip, level.id),
            Toast.LENGTH_SHORT
        ).show()
    }
}
```

### 5.6 必须补的 import

```kotlin
import androidx.recyclerview.widget.GridLayoutManager
import androidx.recyclerview.widget.RecyclerView
```

---

## 6. LayoutManager 是什么

`LayoutManager` 决定 item 怎么摆：

| 类 | 效果 |
|---|---|
| `LinearLayoutManager(this)` | 竖着一条一条 |
| `LinearLayoutManager(this, RecyclerView.HORIZONTAL, false)` | 横着一条一条 |
| `GridLayoutManager(this, 2)` | 两列网格 |

你的关卡是两列：

```kotlin
recycler.layoutManager = GridLayoutManager(this, 2)
```

`2` 就是列数。

---

## 7. 为什么 item 布局不能写在 RecyclerView 里

RecyclerView 是容器，它的 XML 里**不写子 View**：

```xml
<androidx.recyclerview.widget.RecyclerView
    android:id="@+id/rv_level_list"
    android:layout_width="match_parent"
    android:layout_height="0dp"
    android:layout_weight="1" />
```

item 是单独文件 `item_level.xml`，由 Adapter 在 `onCreateViewHolder` 里 inflate。

预览想看到 item，可以在 RecyclerView 上加：

```xml
tools:listitem="@layout/item_level"
```

---

## 8. 常见错误（你踩过的）

| 现象 | 原因 | 检查 |
|---|---|---|
| 关卡一个都不显示 | 没 `setAdapter` / 列表为空 / 高度 0 | 见下面调试清单 |
| 只有第一条重复 | `onBindViewHolder` 没用 `position` | 用 `levelList[position]` |
| 点没反应 | 没传 listener / item 不可点 | 检查 `setOnClickListener`、`clickable` |
| 颜色不生效 | 背景资源名写错 | `level_bg_open` / `level_bg_off` 是否真实存在 |
| 页面一片空白 | RecyclerView 高度 0 | 外层 LinearLayout 里是否 `0dp + weight=1` |
| 改数据不刷新 | Adapter 里存的是旧 `openLevel` | 重建 Adapter 或 `notifyDataSetChanged()` |
| 崩溃 ClassCastException | `findViewById` 类型不对 | XML 标签和 Kotlin 类型是否一致 |
| 编译不过 | 少 `getItemCount()` / 接口方法没实现 | 看 IDE 红线和 Logcat |

### 空白列表的调试清单

1. `levelList.size` 是不是 5？
2. `recycler.adapter` 是不是不为 null？
3. `recycler.layoutManager` 设置了吗？
4. RecyclerView 的高度是不是 0？
5. `item_level.xml` 根布局高度是不是 0？
6. `getItemCount()` 是不是返回了 `levelList.size`？

可以在 MainActivity 里临时打日志：

```kotlin
Log.d("LEVEL", "size = ${levelList.size}")
Log.d("LEVEL", "adapter = ${recycler.adapter}")
```

Logcat 里过滤 `LEVEL`。

---

## 9. 数据变了怎么刷新

你的 Adapter 在构造时拿到了 `openLevel`：

```kotlin
LevelAdapter(levelList, openLevel, this)
```

如果答题页把 `passed_level` 改了，MainActivity 里旧的 Adapter 还是旧值。

简单做法：

```kotlin
recycler.adapter = LevelAdapter(levelList, openLevel, this)
```

重新 new 一个 Adapter，或者调用：

```kotlin
recycler.adapter?.notifyDataSetChanged()
```

下一节从答题页回来，要在 `onResume()` 里重新读 SP 并刷新。

---

## 10. 模板对照（答辩会问）

| 模板 | 我们 |
|---|---|
| `ProgressFragment` 用 `ScrollView + LinearLayout` | `RecyclerView` |
| 动态 inflate `layout_math_set_group_*.xml` | 数据驱动 `item_level.xml` |
| `SetItemViewHolder` / `GroupItemViewHolder` | `LevelViewHolder` |
| `ClickToAnswerPageListener` | `OnLevelClick` |
| 手动把每组 View 加进 LinearLayout | `LayoutManager` + `Adapter` 自动摆 |

模板那样写是历史原因，布局层级复杂；RecyclerView 复用更好，数据变化也更好处理。

---

## 11. 自测 11 问

| 问题 | 一句话答案 |
|---|---|
| RecyclerView 是什么？ | 会复用 item View 的列表容器 |
| Adapter 干什么？ | 告诉列表有几条、每条怎么填 |
| ViewHolder 干什么？ | 存一行里的控件，避免反复 findViewById |
| LayoutManager 干什么？ | 决定竖排、横排、几列 |
| `getItemCount()` 返回什么？ | 数据总条数 |
| `onCreateViewHolder` 什么时候执行？ | 需要新格子时，次数少 |
| `onBindViewHolder` 什么时候执行？ | 每次把数据填进格子时，次数多 |
| 为什么 `inflate(..., parent, false)`？ | 先不挂到父布局，RecyclerView 自己挂 |
| `position` 和 `level.id` 区别？ | position 从 0 开始，id 是业务编号从 1 开始 |
| 数据变了怎么刷新？ | 重建 Adapter 或 `notifyDataSetChanged()` |
| item 布局为什么单独一个文件？ | RecyclerView 只当容器，item 由 Adapter 创建 |

---

## 12. 为什么 Adapter 里还有 ViewHolder 和接口？

### 先给结论

这是 Android 的**标准三件套**，非常常见，不是"一个类干了三件事"。

| 角色 | 职责 | 有没有业务逻辑 |
|---|---|---|
| `LevelAdapter` | 告诉 RecyclerView 有几条、每条怎么填 | 有 |
| `LevelViewHolder` | 存这一行的控件引用，避免反复 findViewById | 没有，只是控件盒子 |
| `OnLevelClick` | 定义"点击回调长什么样" | 没有，只是接口 |

接口里没有方法体，ViewHolder 里没有判断，真正做适配的只有 Adapter。

### 和你熟悉的 Java 对照

| Kotlin | Java |
|---|---|
| `class LevelViewHolder : RecyclerView.ViewHolder` | `static class LevelViewHolder extends RecyclerView.ViewHolder` |
| `interface OnLevelClick` | `interface OnLevelClick` |
| `setOnClickListener { }` | 匿名内部类 |
| 一个文件多个顶层类型 | 一个 `.java` 文件多个类（只能一个 public） |

所以不是新东西，只是 Kotlin 写得更短。

### 为什么 Android 要这样设计

1. **ViewHolder 是 RecyclerView 的硬性要求**
   `RecyclerView.Adapter<VH>` 必须指定一个 ViewHolder 类型；它负责缓存 item 里的控件，配合回收复用。

2. **Adapter 是数据和 View 的桥**
   数据是 `ArrayList<Level>`，View 是 `item_level.xml`，Adapter 把两者接起来。

3. **回调接口是为了把 Level 传出去**
   如果直接用 `View.OnClickListener`，只能拿到 `View`，还要反查是第几条；
   自定义 `OnLevelClick` 直接把被点的 `Level` 传回 Activity，更干净。

4. **放同一个文件只是归类**
   Kotlin 不要求"一个文件一个类"；模板 `ProgressFragment.kt` 也是把
   `SetItemViewHolder`、`GroupItemViewHolder`、`ClickToAnswerPageListener` 放在同一个文件里。

### 这不违反单一职责

单一职责是"一个类只有一个需要修改它的理由"，不是"一个文件只能有一个类"。

- item 布局改了 → 改 `LevelViewHolder`
- 点击规则改了 → 改接口或实现方
- 绑定规则改了 → 改 `LevelAdapter`

三个变化的理由不同，所以本来就是三个类型。

### Kotlin 的嵌套类不是 inner class

```kotlin
class LevelViewHolder(...) : RecyclerView.ViewHolder(...)
```

默认是静态嵌套类，**不持有外部 Adapter 的引用**，不会内存泄漏。
只有写 `inner class` 才会持有外部引用，我们没有用。

### 如果 mentor 问，这样答

> "ViewHolder 是 RecyclerView 要求的，用来缓存 item 里的控件、配合回收复用；Adapter 负责把 Level 数据绑到 item；OnLevelClick 是为了把被点击的 Level 直接传回 Activity，避免用 View.OnClickListener 只拿到 View 再去反查位置。三个类型放同一个文件是为了聚合相关代码，模板里的 ProgressFragment 也是把 ViewHolder 和 ClickToAnswerPageListener 放在一起。"

追问"为什么不用 lambda"：

> "lambda 也能做，但接口更贴近 Java 习惯，也和模板一致；View.OnClickListener 拿不到 Level，只能用 position 反查，反而更绕。"

追问"为什么不拆文件"：

> "嵌套的 ViewHolder 是 Adapter 的实现细节，只有它会用；如果团队要求一个文件一个类，我可以拆成 LevelViewHolder.kt 和 OnLevelClick.kt，逻辑不变。"

### 可选：同文件平级写法

如果觉得嵌套晕，可以像模板一样平级：

```kotlin
interface OnLevelClick {
    fun onLevelClick(level: Level)
}

class LevelViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
    val numberText: TextView = itemView.findViewById(R.id.tv_level_num)
    val nameText: TextView = itemView.findViewById(R.id.tv_level_name)
}

class LevelAdapter(...) : RecyclerView.Adapter<LevelViewHolder>() {
    ...
}
```

嵌套和平级都不算错，**能讲清职责**才是关键。

### 一句话

> Adapter 是服务员，ViewHolder 是托盘，接口是呼叫铃；
> 放在同一个文件，只是放在同一个抽屉里，不代表干了三份活。

---

## 13. 一句话记忆

> **RecyclerView 是货架，LayoutManager 是摆放规则，Adapter 是供货员，ViewHolder 是格子，item 布局是一格的样子。**
>
> 滑走一个，回收一个；再进来一个，只换数据，不重新造 View。
