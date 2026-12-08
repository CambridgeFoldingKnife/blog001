---
title: Activity 常用 API 手册
description: "Activity 常用 API 手册：Context、Intent、LayoutInflater 与 View 接口整理"
date: 2026-12-07
categories:
  - Android
tags:
  - Android
  - Activity
  - API
author: 剑桥折刀
---

# Activity 常用 API 手册

> 面向 Android 初学者，围绕 Activity、Context、Intent、LayoutInflater 和
> View 常用接口整理。
>
> 学习建议：先理解"类、对象、方法、参数、返回值"这几个概念，再结合自己的项目逐个练习。不同
> API 的具体可用性可能受 Android 版本、AndroidX 版本和项目配置影响。

------------------------------------------------------------------------

## 目录

1.  Activity 与 Context：先建立整体认识
2.  Activity 最常 用的基础 API
3.  Intent：页面跳转与数据传递
4.  LayoutInflater：动态加载 XML 布局
5.  View：控件操作常用 API
6.  Activity 生命周期
7.  Toast、Log、Dialog
8.  系统服务与键盘操作
9.  Activity 其他常用方法
10. Activity 周边重要类
11. 新旧 Android 写法对比
12. 初学者必修 API 清单
13. 如何读懂陌生 API

------------------------------------------------------------------------

## 1. Activity 与 Context：先建立整体认识

Activity 并不是一个"装满所有方法的工具箱"。Activity 继承自 Android
的多个父类，因此在 Activity 中可以直接调用一部分父类提供的方法。

例如：

-   `getString()`：来自 `Context`。
-   `startActivity()`：来自 `Context`。
-   `getSystemService()`：来自 `Context`。
-   `setContentView()`：来自 `Activity`。
-   `onCreate()`：Activity 生命周期回调方法。

可以先这样理解：

-   **类（Class）**：定义一类对象具有什么属性和行为。
-   **对象（Object）**：类创建出来的具体实例。
-   **方法（Method）**：对象或类可以执行的操作。
-   **参数（Parameter）**：调用方法时传进去的信息。
-   **返回值（Return value）**：方法执行后交还给调用者的结果。

例如：

``` kotlin
val appName = getString(R.string.app_name)
```

这里调用 `getString()`，传入字符串资源 ID，得到一个 `String` 字符串。

## 2. Activity 最常用的基础 API

### 2.1 `setContentView()`

**作用：把 XML 布局设置为当前 Activity 的页面内容。**

``` kotlin
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
    }
}
```

-   `R.layout.activity_main`：指向 `res/layout/activity_main.xml`。
-   `setContentView()`：将该布局设置为当前 Activity 的内容视图。

### 2.2 `findViewById()`

**作用：通过控件 ID 找到 XML 中的控件。**

XML：

``` xml
<Button
    android:id="@+id/btnStart"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="开始游戏" />
```

Kotlin：

``` kotlin
val btnStart = findViewById<Button>(R.id.btnStart)

btnStart.text = "重新开始"
btnStart.setOnClickListener {
    // 点击按钮后执行
}
```

注意：通常先调用 `setContentView()`，再查找当前布局中的控件。

### 2.3 `getString()`

**作用：从字符串资源中获取真正的字符串内容。**

`res/values/strings.xml`：

``` xml
<resources>
    <string name="app_name">数学闯关</string>
    <string name="welcome">欢迎来到游戏</string>
    <string name="level_info">当前是第 %1$d 关</string>
</resources>
```

Kotlin：

``` kotlin
val name = getString(R.string.app_name)
val welcome = getString(R.string.welcome)
val info = getString(R.string.level_info, 5)
```

`info` 的结果是：`当前是第 5 关`。

记住：

-   `R.string.xxx` 是字符串资源 ID。
-   `getString()` 根据资源 ID 取出字符串内容。
-   `getString()` 还可以接收格式化参数。

### 2.4 `getColor()`

**作用：获取颜色资源对应的颜色值。**

`res/values/colors.xml`：

``` xml
<resources>
    <color name="red">#FF0000</color>
</resources>
```

Kotlin：

``` kotlin
val color = getColor(R.color.red)
textView.setTextColor(color)
```

如果项目需要兼容较旧 Android 版本，也可以使用 AndroidX
`ContextCompat.getColor(context, R.color.red)`。

### 2.5 `getDrawable()`

**作用：获取 Drawable 图片资源对象。**

``` kotlin
val drawable = getDrawable(R.drawable.ic_launcher)
imageView.setImageDrawable(drawable)
```

如果只是给 `ImageView` 设置资源图片，通常更简单的写法是：

``` kotlin
imageView.setImageResource(R.drawable.ic_launcher)
```

### 2.6 `getResources()`

**作用：获取资源管理器 `Resources`。**

``` kotlin
val resources = resources

val text = resources.getString(R.string.app_name)
val dimensionPx = resources.getDimension(R.dimen.text_size)
```

资源管理器可以访问字符串、尺寸、颜色、图片等应用资源。Kotlin
中通常可以直接使用属性形式 `resources`。

### 2.7 `getPackageName()`

**作用：获取当前应用的包名。**

``` kotlin
val packageName = packageName
```

常用于构造应用内部标识、文件 Provider authority 等场景。

### 2.8 `getApplicationContext()`

**作用：获取 Application 级别的 Context。**

``` kotlin
val appContext = applicationContext
```

它的生命周期通常与应用进程相联系，不依赖某一个 Activity 页面。不要把
Activity Context 和 Application Context
随意互换：涉及主题、窗口、弹窗或页面 UI 时，通常应该使用 Activity
Context。

### 2.9 `getSystemService()`

**作用：向 Android 系统获取系统服务。**

例如获取剪贴板管理器：

``` kotlin
val clipboard = getSystemService(CLIPBOARD_SERVICE) as ClipboardManager
```

获取输入法管理器：

``` kotlin
val inputMethodManager =
    getSystemService(INPUT_METHOD_SERVICE) as InputMethodManager
```

常见服务：

| 服务常量 | 用途 |
| --- | --- |
| `CLIPBOARD_SERVICE` | 剪贴板 |
| `INPUT_METHOD_SERVICE` | 输入法 |
| `WINDOW_SERVICE` | 窗口管理 |
| `NOTIFICATION_SERVICE` | 通知管理 |
| `VIBRATOR_SERVICE` | 震动服务（新版本也有更现代的获取方式） |

------------------------------------------------------------------------

## 3. Intent：页面跳转与数据传递

**Intent 不是 Activity 的方法，而是 Android 提供的一个类。**
可以把它理解成一张"任务单"：描述要执行什么操作、目标是谁，以及需要附带什么数据。

### 3.1 创建显式 Intent

``` kotlin
val intent = Intent(this, GameActivity::class.java)
```

-   `Intent`：类名。
-   `this`：当前 Activity，作为 Context。
-   `GameActivity::class.java`：目标 Activity 的 Class 对象。

### 3.2 `startActivity()`

**作用：启动另一个 Activity。**

``` kotlin
val intent = Intent(this, GameActivity::class.java)
startActivity(intent)
```

### 3.3 `putExtra()`

**作用：向 Intent 附加数据。**

``` kotlin
val intent = Intent(this, GameActivity::class.java)
intent.putExtra("level", 5)
intent.putExtra("playerName", "小明")
intent.putExtra("isNewGame", true)

startActivity(intent)
```

接收页面：

``` kotlin
val level = intent.getIntExtra("level", 1)
val playerName = intent.getStringExtra("playerName")
val isNewGame = intent.getBooleanExtra("isNewGame", false)
```

常见获取方法：

| 方法 | 获取的数据 |
| --- | --- |
| `getStringExtra()` | `String?` |
| `getIntExtra()` | `Int`，需要默认值 |
| `getBooleanExtra()` | `Boolean`，需要默认值 |
| `getLongExtra()` | `Long`，需要默认值 |
| `getFloatExtra()` | `Float`，需要默认值 |
| `getDoubleExtra()` | `Double`，需要默认值 |

注意：`getStringExtra()` 可能返回 `null`，使用前要考虑空值情况。

### 3.4 `intent`

在 Activity 中，Kotlin 通常可以直接通过 `intent` 属性获取启动当前
Activity 时传入的 Intent：

``` kotlin
val launchIntent = intent
```

区分：

-   `Intent`：类。
-   `intent`：当前 Activity 的 Intent 对象。

### 3.5 `finish()`

**作用：结束当前 Activity。**

``` kotlin
button.setOnClickListener {
    finish()
}
```

通常会回到返回栈中的上一个页面；如果没有上一个页面，则具体表现取决于任务栈情况。

### 3.6 页面返回结果：旧写法与新写法

旧式 API：

``` kotlin
startActivityForResult(intent, 100)
```

再通过 `onActivityResult()` 接收结果。该方式已弃用。

现代 Android 推荐使用 Activity Result API：

``` kotlin
private val launcher =
    registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        if (result.resultCode == RESULT_OK) {
            // 处理返回结果
        }
    }
```

启动：

``` kotlin
launcher.launch(intent)
```

使用时需要导入相应的 AndroidX Activity Result 契约类。

------------------------------------------------------------------------

## 4. LayoutInflater：动态加载 XML 布局

这是编写 RecyclerView Adapter 时非常常见的知识点。

### 4.1 `LayoutInflater.from()`

**作用：获取 LayoutInflater 对象。**

``` kotlin
val inflater = LayoutInflater.from(this)
```

-   `LayoutInflater`：布局加载器类。
-   `from()`：根据传入的 Context 获取 LayoutInflater。
-   `this`：当前 Activity。

### 4.2 `inflate()`

**作用：将 XML 布局解析并创建成 View 对象。**

``` kotlin
val view = inflater.inflate(R.layout.item_level, null)
```

加载后得到一个 View，可以继续查找其中的控件：

``` kotlin
val tvLevel = view.findViewById<TextView>(R.id.tvLevel)
```

### 4.3 RecyclerView Adapter 中最常见的三参数写法

``` kotlin
val view = LayoutInflater.from(parent.context)
    .inflate(R.layout.item_level, parent, false)
```

三个参数：

| 参数 | 含义 |
| --- | --- |
| `R.layout.item_level` | 要加载的 XML 布局资源 |
| `parent` | 将来承载这个 Item View 的父布局 |
| `false` | inflate 时先不把 View 自动添加到 parent |

为什么这里通常传 `false`？

RecyclerView 会管理 Item View 的添加过程。Adapter 负责创建并返回
View，RecyclerView 再将它放到合适的位置。

**记忆口诀：**

> 加载 Item XML，传入 parent，最后一个参数通常写 false。

------------------------------------------------------------------------

## 5. View：控件操作常用 API

这些方法通常属于 `View` 或其子类，不是 Activity 独有的方法，但 Activity
开发经常会用到。

| API / 属性 | 作用 |
| --- | --- |
| `setOnClickListener()` | 设置点击事件 |
| `setOnLongClickListener()` | 设置长按事件 |
| `visibility` | 控制显示、隐藏 |
| `isEnabled` | 控制是否可操作 |
| `setBackgroundColor()` | 设置背景颜色 |
| `setBackgroundResource()` | 设置背景资源 |
| `setPadding()` | 设置内边距 |
| `requestFocus()` | 请求焦点 |
| `width` / `height` | 获取控件宽高（布局完成后才有实际意义） |
| `post()` | 将任务安排到 View 的消息队列执行 |

### 5.1 点击事件

``` kotlin
button.setOnClickListener {
    // 点击按钮时执行
}
```

### 5.2 `visibility`：显示和隐藏

``` kotlin
textView.visibility = View.VISIBLE
```

三种状态：

| 状态 | 含义 |
| --- | --- |
| `View.VISIBLE` | 显示 |
| `View.INVISIBLE` | 不显示，但保留布局空间 |
| `View.GONE` | 不显示，也不占布局空间 |

### 5.3 `isEnabled`

``` kotlin
button.isEnabled = false // 禁止操作
button.isEnabled = true  // 恢复操作
```

### 5.4 设置背景

``` kotlin
button.setBackgroundResource(R.drawable.button_bg)
button.setBackgroundColor(Color.RED)
```

### 5.5 `setPadding()`

``` kotlin
textView.setPadding(20, 20, 20, 20)
```

四个参数依次是左、上、右、下，单位是 **px**，不是
dp。实际项目中如果设计值使用 dp，需要先转换为像素。

------------------------------------------------------------------------

## 6. Activity 生命周期

### 6.1 `onCreate()` —— 页面刚创建

触发：第一次打开页面。

**用户操作：** 点击手机桌面上的 App 图标，进入 App 首页。

系统开始创建 Activity，就会调用 `onCreate()`。

通常在这里做：

- 加载 XML 布局
- 初始化控件
- 初始化变量
- 设置按钮点击事件
- 加载初始数据

### 6.2 `onStart()` —— 页面即将显示给用户

**大白话：页面已经创建好了，现在准备让用户看见它。**

触发场景：

1. 第一次打开 App，Activity 创建完成。
2. 从其他 App 切回来。
3. 从后台重新回到当前 Activity。
4. 从另一个 Activity 返回当前 Activity。

### 6.3 `onResume()` —— 页面来到最前面

触发：页面可以正常交互。

**用户操作：**

- 刚打开 App，页面创建完成。
- 从其他 App 切回来。
- 从一个 Activity 返回上一个 Activity。
- 锁屏后解锁，重新回到页面。

大白话：**页面已经显示在你面前了，可以点击按钮、输入文字了。**

### 6.4 `onPause()` —— 页面暂时失去前台状态

触发：页面即将失去前台焦点。

**用户操作：**

- 按 Home 键回到手机桌面。
- 打开最近任务，切换到其他 App。
- 打开一个新的 Activity 覆盖当前页面。
- 弹出一个会让当前 Activity 失去焦点的窗口（具体情况取决于窗口类型）。

大白话：**你暂时不在这个页面操作了，系统通知它先暂停一下。**

例如：

**你正在玩游戏，突然按 Home 键回到桌面，游戏页面就会执行 `onPause()`。**

### 6.5 `onStop()` —— 页面完全看不见了

触发：Activity 不再可见。

**用户操作：**

- 按 Home 键回到桌面。
- 切换到其他 App，当前页面被完全遮挡。
- 打开新页面，新页面完全覆盖当前页面。

大白话：**你已经完全看不到这个页面了。**

例如：

你打开微信，然后按 Home 键回到桌面，当前 Activity 通常会经历：

`onPause()` → `onStop()`

注意：如果只是有一个新 Activity 部分遮挡旧页面，旧页面可能只执行 `onPause()`，不一定执行 `onStop()`。

### 6.6 `onRestart()` —— 页面从不可见重新回到可见

**大白话：页面之前已经消失了，现在又要重新出现了。**

触发场景：

1. 打开 App。
2. 按 Home 键回到桌面。
3. 再次打开 App，回到原来的 Activity。

这时会执行：

```text
onRestart()
    ↓
onStart()
    ↓
onResume()
```

### 6.7 `onDestroy()` —— 页面销毁

触发：Activity 正常结束或销毁。

**用户操作：**

- 按返回键退出当前 Activity。
- 调用 `finish()` 结束当前 Activity。
- Activity 因配置变化（例如旋转屏幕）需要重建时，旧实例会销毁。

大白话：**这个页面的 Activity 实例要结束了。**

注意：系统内存紧张时可能直接杀掉 App 进程，不保证一定调用 `onDestroy()`；用户强行划掉 App 也不会走 `onDestroy()`。

### 6.8 生命周期回调示例

``` kotlin
class MainActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
    }

    override fun onStart() {
        super.onStart()
    }

    override fun onResume() {
        super.onResume()
    }

    override fun onPause() {
        super.onPause()
    }

    override fun onStop() {
        super.onStop()
    }

    override fun onDestroy() {
        super.onDestroy()
    }
}
```

### 6.9 连续场景

#### **第一步：点击桌面 App 图标**

1. `onCreate()`：创建页面
2. `onStart()`：页面开始可见
3. `onResume()`：页面可以交互

#### **第二步：按 Home 键，回到桌面**

1. `onPause()`：页面失去前台焦点
2. `onStop()`：页面完全不可见

#### **第三步：重新点击 App，回到原来的页面**

1. `onRestart()`：页面准备重新启动
2. `onStart()`：页面重新可见
3. `onResume()`：页面重新可以交互

#### **第四步：按返回键退出当前 Activity**

1. `onPause()`：失去前台焦点
2. `onStop()`：页面不可见
3. `onDestroy()`：Activity 销毁

注意：如果系统直接终止应用进程，不能保证 `onDestroy()` 一定执行。因此重要数据应及时保存，不能只依赖 `onDestroy()`。

------------------------------------------------------------------------

## 7. Toast、Log、Dialog：提示和调试

### 7.1 `Toast.makeText()`

**作用：显示短暂提示。**

``` kotlin
Toast.makeText(
    this,
    "恭喜你，通关成功！",
    Toast.LENGTH_SHORT
).show()
```

参数：

| 参数 | 含义 |
| --- | --- |
| `this` | 当前 Activity Context |
| 提示文字 | 要显示的内容 |
| `Toast.LENGTH_SHORT` | 较短显示时长 |

还可以使用 `Toast.LENGTH_LONG`。较新 Android 版本对 Toast
的显示方式和时长有系统限制。

### 7.2 `Log`

**作用：输出日志，在 Android Studio 的 Logcat 中查看。**

``` kotlin
Log.d("MainActivity", "页面创建成功")
Log.e("GameActivity", "加载失败")
```

常见级别：

| 方法 | 含义 |
| --- | --- |
| `Log.v()` | Verbose，最详细 |
| `Log.d()` | Debug，调试 |
| `Log.i()` | Info，信息 |
| `Log.w()` | Warn，警告 |
| `Log.e()` | Error，错误 |

### 7.3 `AlertDialog.Builder()`

**作用：创建常见对话框。**

``` kotlin
AlertDialog.Builder(this)
    .setTitle("提示")
    .setMessage("确定要退出游戏吗？")
    .setPositiveButton("确定") { dialog, which ->
        finish()
    }
    .setNegativeButton("取消", null)
    .show()
```

常用方法：

| 方法 | 作用 |
| --- | --- |
| `setTitle()` | 设置标题 |
| `setMessage()` | 设置内容 |
| `setPositiveButton()` | 设置肯定按钮 |
| `setNegativeButton()` | 设置否定按钮 |
| `setNeutralButton()` | 设置中立按钮 |
| `show()` | 显示弹窗 |
| `setCancelable()` | 设置能否通过返回键或外部点击取消 |

------------------------------------------------------------------------

## 8. 系统服务与键盘操作

### 8.1 获取输入法管理器

ps：这里的底层发 api 返回的是 object 需要使用 as 进行类型转化。InputMethodManager类是系统的核心类，输入法的代理人协调 app 和输入法之间的交互。推荐使用时候加上空安全校验。
``` kotlin
//声明
val imm = getSystemService(INPUT_METHOD_SERVICE) as？ InputMethodManager
//使用
imm?.showSoftInput(view, InputMethodManager.SHOW_IMPLICIT)
```

``` kotlin
val imm = getSystemService(INPUT_METHOD_SERVICE) as InputMethodManager
```

隐藏软键盘：

``` kotlin
imm.hideSoftInputFromWindow(editText.windowToken, 0)
```

这里的 `editText.windowToken` 用来标识控件所在的窗口。

### 8.2 获取窗口尺寸

现代 Android 中，获取当前应用窗口尺寸可以使用 `WindowMetrics`：

``` kotlin
val metrics = windowManager.currentWindowMetrics
val bounds = metrics.bounds

val width = bounds.width()
val height = bounds.height()
```

注意：窗口尺寸不一定等于整个物理屏幕尺寸。多窗口、分屏、系统栏和窗口边界都会影响结果。

------------------------------------------------------------------------

## 9. Activity 其他常用方法

### 9.1 页面和窗口相关

| 方法或属性 | 作用 |
| --- | --- |
| `finish()` | 结束当前 Activity |
| `finishAffinity()` | 结束当前任务栈中与当前 Activity 具有相同 affinity 的 Activity |
| `recreate()` | 请求重新创建当前 Activity |
| `isFinishing` | 判断 Activity 是否正在结束 |
| `isDestroyed` | 判断 Activity 是否已经销毁 |
| `window` | 获取当前窗口 |
| `windowManager` | 获取窗口管理器 |
| `intent` | 获取启动当前 Activity 的 Intent |
| `callingActivity` | 获取调用方 Activity 信息（可能为空） |

### 9.2 资源和应用信息相关

| 方法或属性 | 作用 |
| --- | --- |
| `getString()` | 获取字符串 |
| `getText()` | 获取文本资源 |
| `getColor()` | 获取颜色 |
| `getDrawable()` | 获取 Drawable |
| `resources` | 获取资源管理器 |
| `theme` | 获取当前主题 |
| `packageName` | 获取应用包名 |
| `application` | 获取 Application 对象 |
| `applicationContext` | 获取 Application Context |

### 9.3 权限相关

旧式权限请求 API：

-   `checkSelfPermission()`：检查权限。
-   `requestPermissions()`：请求权限。
-   `onRequestPermissionsResult()`：接收旧式权限请求结果。

现代项目通常推荐 Activity Result API：

``` kotlin
private val permissionLauncher =
    registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        if (granted) {
            // 用户授权
        } else {
            // 用户拒绝
        }
    }
```

请求权限：

``` kotlin
permissionLauncher.launch(Manifest.permission.CAMERA)
```

注意：权限请求前仍应根据具体功能判断权限状态，并处理用户拒绝的情况。

### 9.4 其他常见方法

| 方法 | 作用 |
| --- | --- |
| `runOnUiThread()` | 在主线程执行代码 |
| `getPreferences()` | 获取当前 Activity 专属的 SharedPreferences |
| `getSharedPreferences()` | 获取指定名称的 SharedPreferences |
| `getFilesDir()` | 获取应用内部文件目录 |
| `getCacheDir()` | 获取应用缓存目录 |
| `getExternalFilesDir()` | 获取应用专属外部存储目录 |
| `getMenuInflater()` | 获取菜单布局加载器 |

主线程示例：

``` kotlin
runOnUiThread {
    textView.text = "加载完成"
}
```

UI 控件通常必须在主线程更新。耗时任务不要直接放在主线程执行。

------------------------------------------------------------------------

## 10. Activity 周边重要类

很多常用 API 并不属于
Activity，而属于其他类。要逐渐建立"先看类，再看方法"的习惯。

| 类名 | 主要作用 | 常见方法 |
| --- | --- | --- |
| `Intent` | 页面跳转、传递数据 | `putExtra()`、`getStringExtra()` |
| `LayoutInflater` | 加载 XML 布局 | `from()`、`inflate()` |
| `AlertDialog` | 弹窗 | `show()`、`dismiss()` |
| `Toast` | 短暂提示 | `makeText()`、`show()` |
| `Log` | 输出日志 | `d()`、`e()`、`i()` |
| `Bundle` | 保存和传递一组状态数据 | `putString()`、`getString()` |
| `SharedPreferences` | 保存简单键值数据 | `getInt()`、`getString()`、`edit()` |
| `Resources` | 访问应用资源 | `getString()`、`getDrawable()` |
| `Handler` | 消息和任务调度 | `post()`、`postDelayed()` |
| `InputMethodManager` | 控制输入法 | `showSoftInput()`、`hideSoftInputFromWindow()` |
| `ActivityResultLauncher` | 启动操作并接收结果 | `launch()` |

------------------------------------------------------------------------

## 11. 新旧 Android 写法对比

网上教程可能使用不同年代的
API。看到旧写法时，先判断它是否弃用、是否仍可用，以及当前项目的最低
Android 版本。

| 功能 | 旧式写法 | 现代常用方式 |
| --- | --- | --- |
| 获取控件 | `findViewById()` | ViewBinding（也仍可使用 `findViewById()`） |
| 页面返回结果 | `startActivityForResult()` | Activity Result API |
| 请求权限 | `requestPermissions()` | Activity Result API |
| 颜色获取 | `resources.getColor(id)` | `getColor(id)` 或 AndroidX `ContextCompat` |
| 窗口尺寸 | 旧式 `defaultDisplay` | `WindowMetrics` |
| 异步任务 | `AsyncTask` | Kotlin Coroutines 等 |
| 页面 UI | XML + View | XML + ViewBinding，或 Jetpack Compose |

重要提醒：

1.  旧方法不等于完全不能使用。例如 `findViewById()` 仍然有效。
2.  新方法也不代表所有项目都必须立刻迁移。
3.  学习 XML、Activity、RecyclerView 时，先把传统 View
    体系理解扎实，再学习 Jetpack Compose 会更顺畅。

ViewBinding 示例：

``` kotlin
binding.btnStart.setOnClickListener {
    // 点击事件
}
```

------------------------------------------------------------------------

## 12. 初学者必修 API 清单

建议先掌握以下 15 个：

1.  `setContentView()`：设置页面布局。
2.  `findViewById()`：查找控件。
3.  `getString()`：获取字符串。
4.  `getResources()` / `resources`：获取资源。
5.  `Intent()`：创建意图对象。
6.  `startActivity()`：页面跳转。
7.  `putExtra()`：传递数据。
8.  `getStringExtra()` / `getIntExtra()`：接收数据。
9.  `finish()`：关闭页面。
10. `LayoutInflater.from()`：获取布局加载器。
11. `inflate()`：加载 XML 布局。
12. `setOnClickListener()`：设置点击事件。
13. `visibility`：显示或隐藏控件。
14. `Toast.makeText()`：弹出提示。
15. `Log.d()`：输出调试日志。

第二阶段继续学习：

-   Activity 生命周期。
-   `AlertDialog.Builder()`。
-   `SharedPreferences`。
-   `Bundle`。
-   `runOnUiThread()`。
-   `getSystemService()`。
-   Activity Result API。
-   ViewBinding。
-   RecyclerView.Adapter。

------------------------------------------------------------------------

## 13. 如何读懂陌生 API

遇到陌生代码时，不要急着背下来。先把它拆成几个问题：

例如：

``` kotlin
LayoutInflater.from(parent.context)
    .inflate(R.layout.item_level, parent, false)
```

逐项分析：

1.  `LayoutInflater` 是什么？------一个类。
2.  `from()` 是什么？------获取 LayoutInflater 对象的方法。
3.  `parent.context` 是什么？------父布局持有的 Context。
4.  `inflate()` 是什么？------把 XML 布局解析成 View 的方法。
5.  `parent` 和 `false`
    是什么意思？------指定将来的父布局，并且暂时不自动添加到父布局。

### Android Studio 查文档的小技巧

-   将光标放在方法名上，使用 Quick Documentation 查看文档。macOS
    常见快捷键是 `F1`，具体取决于 IDE Keymap。
-   使用"转到定义"查看方法声明或源码。macOS 常见快捷键是
    `Command + 点击`，也可以通过菜单操作。
-   阅读方法时重点关注：方法属于哪个类、参数类型、返回值类型、是否已弃用、最低
    API 要求。

------------------------------------------------------------------------

## 学习建议

不要试图一次背完所有 API。建议按这个顺序练习：

1.  用 `setContentView()` 显示页面。
2.  用 `findViewById()` 找到控件。
3.  用 `setOnClickListener()` 响应点击。
4.  用 `Toast` 和 `Log` 做提示与调试。
5.  用 `Intent` 和 `putExtra()` 实现页面跳转与传值。
6.  用 `LayoutInflater.inflate()` 理解 RecyclerView Item 的创建过程。
7.  再学习生命周期、权限、存储和系统服务。

**核心原则：先知道 API
是谁提供的，再理解参数是什么意思，最后在自己的项目里亲手使用。**
