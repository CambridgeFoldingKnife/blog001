---
title: Android 布局与标签 · 动画入门
permalink: /blogs/android-layout-animation.html
date: 2026-12-03
categories:
  - Android
  - 技术笔记
tags:
  - Android
  - 布局
  - XML
  - LinearLayout
  - ConstraintLayout
author: 剑桥折刀
---

# Android 布局与标签 · 动画入门

刚开始学 Android 时，最劝退的不是语法，而是一堆长得差不多的标签：`LinearLayout`、`FrameLayout`、`RelativeLayout`、`ConstraintLayout`，还有 `gravity` 和 `layout_gravity` 这种"双胞胎"属性。光看定义根本记不住——**直到你能亲眼看着 XML 一行行变出界面上的东西**。

这篇文章是我学习「布局与标签」阶段的总结，配套一个**单文件交互动画教程**：左边 XML 逐行高亮讲解，右边手机实时渲染，支持播放/暂停、步进和倍速。

## 一、先看动画（交互教程）

> **提示**：动画在一个独立页面里，支持键盘 `←` `→` 切换步骤、空格播放/暂停。如果在移动端或内嵌视图里操作不便，点右上角「全屏」在新标签页打开体验更佳。

<div class="layout-demo">
  <iframe src="/animations/android-layout-animation.html" title="Android 布局与标签 · 动画入门" loading="lazy"></iframe>
  <a class="demo-open" href="/animations/android-layout-animation.html" target="_blank" rel="noopener">↗ 在新标签页全屏打开</a>
</div>

动画共 **13 节课**，下面把每节的核心结论提炼成文字版，方便复习和搜索。

## 二、核心观念：界面 = 一棵 View 树

每个 XML 标签在运行时都会变成一个对象：

- **能装东西的**叫 `ViewGroup`（容器），如 `<LinearLayout>`、`<FrameLayout>`
- **显示内容的**叫 `View`（控件），如 `<TextView>`、`<Button>`

标签怎么嵌套，对象就怎么互相包含。XML 与代码是等价的：

```xml
<TextView
    android:text="你好" />
```

系统解析后相当于：

```kotlin
val tv = TextView(ctx)
tv.text = "你好"
```

**属性名就是方法名**：`android:text` → `setText()`，`android:textSize` → `setTextSize()`。看懂属性名，就等于看懂了它在代码里干了什么。

事件绑定同理，最简单的写法是 `onClick`：

```xml
<Button
    android:text="点我学习"
    android:onClick="startLearning" />
```

点击时系统会自动去 Activity 里找 `startLearning(v: View)` 方法执行。

## 三、四大布局

### 3.1 LinearLayout：排队，一个方向走到底

所有子 View 沿一个方向依次摆放。

```xml
<LinearLayout
    android:orientation="vertical"
    android:padding="16dp"
    android:background="#F4F7FA">
    <TextView android:text="第一项" android:background="#3DDC84" android:padding="14dp" />
    <TextView android:text="第二项" android:background="#58A6FF" android:padding="14dp" />
    <TextView android:text="第三项" android:background="#C792EA" android:padding="14dp" />
</LinearLayout>
```

三个要点：

1. **默认是 `horizontal`**，不写 `orientation` 就是横排；横排时子项宽度要用 `wrap_content`，否则每项都想占满整行
2. **子 View 默认紧贴在一起**，中间没有缝隙，距离要靠 margin 自己给
3. `gravity` 与 `layout_gravity` 的区别（这是最容易混的一对）：

| 属性 | 写在谁身上 | 管什么 |
| --- | --- | --- |
| `gravity="center"` | 容器 | 把**所有孩子作为一个整体**摆在容器中间 |
| `layout_gravity="end"` | 子 View | **自己**在父容器里怎么站 |

记忆口诀：**gravity 管自己肚子里，layout_gravity 管自己在队伍里的位置**。

### 3.2 FrameLayout：叠罗汉

不排队，全部叠在左上角，规则只有一条：**XML 里越靠后的子 View，层级越高（越靠上）**。

典型应用——图片角标：

```xml
<FrameLayout ...>
    <ImageView android:src="@drawable/photo" ... />
    <TextView
        android:text="风景照"
        android:background="#CC1B2733"
        android:textColor="#FFFFFF"
        android:layout_gravity="end|bottom"
        android:layout_margin="12dp" />
</FrameLayout>
```

- 默认 `layout_gravity="start|top"`，所以文字默认压在图片左上角
- 换成 `end|bottom` 飞到右下角，这就是 App 里**未读红点、头像角标**的标准做法
- 换成 `center` 则盖在图片正中
- FrameLayout 还有一个重要身份：**Fragment 的默认容器**

### 3.3 RelativeLayout：找参照物，写关系不写坐标

每个孩子都要说清楚"和谁有关系"：

```xml
<TextView
    android:id="@+id/title"
    android:text="新消息"
    android:textStyle="bold" />

<TextView
    android:text="这是摘要内容…"
    android:layout_below="@id/title"
    android:layout_marginTop="6dp" />

<TextView
    android:id="@+id/time"
    android:text="09:41"
    android:layout_alignParentTop="true"
    android:layout_alignParentEnd="true" />
```

- `@+id/xxx` 是**新建**一个编号，`@id/xxx` 是引用已有的
- `layout_below` / `layout_toEndOf`：和**兄弟**的关系
- `layout_alignParentTop` / `layout_alignParentEnd`：和**父容器**的关系，两条组合就贴到了右上角

精髓：**不写死坐标，写关系**，屏幕再大也不会乱。

### 3.4 ConstraintLayout：拉橡皮筋（官方推荐）

用"约束"把四边拴住，属性带 `app:` 前缀，需要先声明 `xmlns:app`：

```xml
<ImageView
    android:id="@+id/avatar"
    android:layout_width="72dp"
    android:layout_height="72dp"
    app:layout_constraintStart_toStartOf="parent"
    app:layout_constraintTop_toTopOf="parent" />
```

三个高频套路：

1. **夹住 = 居中**：昵称的 `Start_toEndOf=avatar`（左边拴到头像右边）+ `Top/Bottom_to_avatar`（上下夹住头像），就自动垂直居中，不用写任何坐标
2. **四边都拴 parent**：按钮四个方向各一条线，默认 `bias=0.5`，停在屏幕正中间——这是最常用的"屏幕居中"写法
3. **bias 调偏移**：加一行 `app:layout_constraintHorizontal_bias="0.85"`，约束不变、位置可调（0=最左，0.5=居中，1=最右）

ConstraintLayout 的价值在于**扁平化**：一个容器拍平整个界面，不再层层嵌套。

## 四、常用控件

### 4.1 TextView 与 Button

显示文字的三件套：`text`（显示什么）、`textSize`（多大，单位 sp）、`textColor`（什么颜色）。

```xml
<TextView
    android:text="春眠不觉晓"
    android:textSize="26sp"
    android:textColor="#1976D2"
    android:textStyle="bold"
    android:gravity="center" />
```

- `textStyle="bold"` 加粗
- `gravity="center"` 放在 TextView 上 = **文字在我自己的框里居中**（宽 `match_parent` 时整行居中）
- Button **继承自 TextView**，文字属性它也能用；`android:onClick="recite"` 是最简单的事件绑定

### 4.2 ImageView 与 EditText

`src` 指定图片，`scaleType` 决定图片和框大小不一致时的裁切规则：

| scaleType | 效果 |
| --- | --- |
| `fitCenter` | 完整塞进框里居中，不够就留白 |
| `centerCrop` | 铺满整个框，超出部分裁掉 |
| `fitXY` | 拉伸变形填满 |

EditText 的两个关键属性：

```xml
<EditText
    android:hint="请输入用户名"
    android:inputType="text" />
```

- `hint`：没输入时的灰色提示文字，一输入就消失
- `inputType`：告诉系统输入类型（还有 `number`、`textPassword` 等，会弹对应键盘）

### 4.3 标题栏 Toolbar 与状态栏

手机顶部 9:41 那一条是**系统状态栏**（不是你写的），你写的是下面的 Toolbar：

```xml
<LinearLayout android:orientation="vertical" ...>
    <Toolbar
        android:layout_height="56dp"
        android:background="#1976D2"
        app:title="个人中心"
        app:subtitle="点击头像修改资料"
        app:menu="@menu/main" />
    <TextView android:text="这里就是页面正文…" ... />
</LinearLayout>
```

Toolbar 和正文同在一个 vertical 的 LinearLayout 里，就形成"标题栏在上、内容在下"的经典页面骨架。`app:menu` 把菜单资源挂到右侧，放"编辑/搜索/设置"这类操作。

## 五、通用属性

### 5.1 宽高：wrap / match / 固定值

每个 View 必写的属性，三个值：

- `wrap_content`：刚好包住内容
- `match_parent`：撑满父容器（旧名 `fill_parent`，含义相同）
- `160dp`：固定尺寸

口诀：**文字包裹用 wrap，铺满用 match，定死用 dp**。

### 5.2 盒子模型：margin 与 padding

```xml
<LinearLayout
    android:padding="24dp"
    android:background="#FFB86B">   <!-- 橙色背景 -->
    <TextView android:text="橙色区域 = padding 内边距" ... />
    <TextView android:text="白块之间 = margin 外边距"
        android:layout_marginTop="12dp" ... />
</LinearLayout>
```

从外到内三层：

| 层 | 含义 | 背景会铺到吗 |
| --- | --- | --- |
| `layout_margin` | 和**别人**的距离 | ❌ 不会 |
| `padding` | 内容到**自己边框**的距离 | ✅ 会 |
| content | 文字/图片本身 | — |

记忆：**margin 推开别人，padding 挤开自己**。卡片式 UI（圆角卡片里内容不贴边）全靠 padding。

### 5.3 gravity 全解

写在谁身上，管谁的事：

- **容器的 gravity** → 管孩子们在容器里怎么摆（多个孩子是**整组**一起搬家，不是各居各的）
- **View 的 gravity** → 管自己内容怎么摆
- **View 的 layout_gravity** → 管自己在容器里怎么摆

方向词可组合：`gravity="start|top"`、`gravity="end|bottom"`，用 `|` 连接。

### 5.4 weight 权重分配

底部导航栏等分布局的标准写法：

```xml
<LinearLayout android:orientation="horizontal" ...>
    <Button android:layout_width="0dp" android:layout_weight="1" android:text="首页" />
    <Button android:layout_width="0dp" android:layout_weight="1" android:text="发现好内容" />
    <Button android:layout_width="0dp" android:layout_weight="2" android:text="我的" />
</LinearLayout>
```

- 宽度改成 **`0dp`**（自己的宽度我说了不算）+ `layout_weight`（按比例分剩余空间）
- 三个都是 1 → 1:1:1 三等分；改成 1:1:2 → "我的"独占一半（2÷4=50%）
- 公式：**最终宽度 = 自己声明的宽度 + 份额 × (剩余空间 ÷ 总份额)**，声明 `0dp` 时纯按比例分

## 六、单位与可见性

### 6.1 px / dp / sp

| 单位 | 跟什么走 | 用在哪 |
| --- | --- | --- |
| `px` | 物理像素点 | **尽量别用**：同一段 100px 在高清屏上显得特别小 |
| `dp` | 密度无关（160dpi = 1dp = 1px） | 所有**尺寸、间距** |
| `sp` | dp + 用户字体缩放 | 所有**文字**：`textSize="16sp"` |

换算公式：`px = dp × dpi ÷ 160`。规范：**textSize 一律 sp，宽高间距一律 dp，几乎不用 px**。

### 6.2 visibility 三态

面试和实战都爱考的点：

| 值 | 可见 | 占位置 |
| --- | --- | --- |
| `visible` | ✅ 可见（默认） | ✅ 占 |
| `invisible` | ❌ 不可见 | ✅ **仍占**，周围纹丝不动 |
| `gone` | ❌ 彻底消失 | ❌ **不占**，下面的内容整体上移 |

适用场景：`gone` 适合"条件显示"的提示条、错误红字；`invisible` 适合暂时隐藏但要保持布局稳定的元素。

## 七、速查表

### 7.1 常用容器标签（ViewGroup —— 负责"摆放"）

| 标签 | 一句话理解 | 排列规则 | 典型场景 |
| --- | --- | --- | --- |
| `<LinearLayout>` | 排队 | 沿一个方向依次排列，靠 `layout_weight` 分剩余空间 | 表单、工具条、等分布局 |
| `<FrameLayout>` | 叠罗汉 | 全叠左上角，后写的盖在前面，`layout_gravity` 挪位置 | 角标、头像、Fragment 容器 |
| `<RelativeLayout>` | 找参照物 | 每个子 View 通过相对规则定位 | 需要相对定位、不想嵌套时 |
| `<ConstraintLayout>` | 拉橡皮筋 | 约束四边，可加 `bias` 偏置、百分比 | 官方推荐，复杂扁平界面 |
| `<ScrollView>` | 能滚动的窗口 | 内部只能有一个直接子 View | 长表单、关于页 |
| `<RecyclerView>` | 循环利用 | 列表项复用，只渲染可见部分 | 长列表、聊天记录 |

### 7.2 常用控件标签（View —— 负责"内容"）

| 标签 | 是什么 | 常用属性 |
| --- | --- | --- |
| `<TextView>` | 文字 | `text` `textSize` `textColor` `textStyle` `gravity` `maxLines` |
| `<Button>` | 按钮 | `text` `background` `onClick` `textAllCaps` |
| `<ImageView>` | 图片 | `src` `scaleType` `adjustViewBounds` `tint` |
| `<EditText>` | 输入框 | `hint` `inputType` `maxLength` `background` |
| `<CheckBox>` / `<Switch>` | 勾选 / 开关 | `checked` `text` |
| `<ProgressBar>` | 进度条 | `style` `max` `progress` |
| `<Toolbar>` | 标题栏 | `title` `subtitle` `logo` + menu |

### 7.3 通用属性（几乎所有标签都能用）

| 属性 | 含义 |
| --- | --- |
| `layout_width` / `layout_height` | 占多大：`match_parent` · `wrap_content` · `120dp` |
| `layout_margin`（外边距） | 和**别人**保持距离 |
| `padding`（内边距） | 内容和**自己边框**的距离，背景会铺满含 padding 的区域 |
| `gravity` vs `layout_gravity` | 前者管**自己内部**内容怎么摆，后者管**自己在父容器**里怎么摆 |
| `background` | 背景色 / 背景图：`#3DDC84`、`@drawable/bg` |
| `visibility` | `visible` · `invisible`（不可见但占位）· `gone`（不占位） |
| `id` | 唯一编号，`R.id.xxx` / `findViewById` 找到它，也是相对布局的"参照物" |
| `onClick` | `onClick="submit"` 点击时自动调用 Activity 里的 `submit(View v)` |

## 八、性能小贴士

布局层级越深，测量（measure）和摆放（layout）越慢。同样效果优先用**一个 ConstraintLayout 拍平**，而不是 LinearLayout 套 RelativeLayout 套 LinearLayout。

用 Android Studio 的 **Layout Inspector**（Tools → Layout Inspector）可以实时查看你界面的 View 树，和动画里那张树状图是同一个东西。

## 九、总结

一句话串起全部内容：

> **Android 界面 = 标签（类名）+ 属性（方法）。标签决定"这是什么东西"，属性决定"它长什么样、占多大、放在哪"。**

- 四大布局记场景：排队用 LinearLayout、叠层用 FrameLayout、写关系用 RelativeLayout、扁平复杂界面用 ConstraintLayout
- 两个最容易混：`gravity`（管肚子里）vs `layout_gravity`（管队伍里）、`invisible`（占位）vs `gone`（不占位）
- 单位不纠结：**尺寸 dp、文字 sp、px 基本不用**

剩下的就是打开 Android Studio，把动画里的每段 XML 敲一遍——看懂和写熟之间，差的就是那几遍敲。

---

*配套动画支持键盘 `←` `→` 切换步骤、空格播放/暂停、0.6x/1x/1.6x 倍速，共 13 节课 + 标签属性速查表，建议边看边敲。*
