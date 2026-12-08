---
title: BottomSheetDialog 与退出弹窗
description: "BottomSheetDialog 与退出弹窗：底部滑出确认框的场景与用法"
date: 2026-12-07
categories:
  - Android
tags:
  - Android
  - BottomSheetDialog
  - 弹窗
author: 剑桥折刀
---

# BottomSheetDialog 与退出弹窗

## 1. 使用场景

`BottomSheetDialog` 适合：

```text
从底部滑出的确认框
答错/答对反馈弹窗
无爱心/放弃本关等操作弹窗
底部菜单
简单表单
```

不适合：

```text
需要长期停留的页面
复杂列表页面
必须用 Activity 承载的内容
```

---

## 2. showQuit 完整代码

```kotlin
fun showQuit(
    onGiveUp: () -> Unit,
    onContinue: () -> Unit,
    onFeedBack: () -> Unit
) {
    val dialog = BottomSheetDialog(activity)
    dialog.setContentView(R.layout.dialog_quit_level)

    dialog.window?.setDimAmount(0.35f)

    val giveUpButton = dialog.findViewById<TextView>(R.id.btn_give_up)
    val continueButton = dialog.findViewById<TextView>(R.id.btn_coutinue)
    val feedbackButton = dialog.findViewById<View>(R.id.btn_quit_feedback)

    giveUpButton?.setOnClickListener {
        dialog.dismiss()
        onGiveUp()
    }

    continueButton?.setOnClickListener {
        dialog.dismiss()
        onContinue()
    }

    feedbackButton?.setOnClickListener {
        dialog.dismiss()
        onFeedBack()
    }

    dialog.setOnShowListener {
        val bottomSheet = dialog.findViewById<View>(
            com.google.android.material.R.id.design_bottom_sheet
        )

        bottomSheet?.let { sheet ->
            sheet.setBackgroundColor(Color.TRANSPARENT)

            sheet.layoutParams = sheet.layoutParams.apply {
                height = ViewGroup.LayoutParams.WRAP_CONTENT
            }

            val behavior = BottomSheetBehavior.from(sheet)
            behavior.skipCollapsed = true
            behavior.state = BottomSheetBehavior.STATE_EXPANDED
            behavior.isHideable = false
        }
    }

    dialog.show()
}
```

调用：

```kotlin
AnswerDialog(this).showQuit(
    onGiveUp = {
        finish()
    },
    onContinue = {
        // 留在当前题
    },
    onFeedBack = {
        Toast.makeText(this, "反馈功能待开发", Toast.LENGTH_SHORT).show()
    }
)
```

---

## 3. 逐行解释

### 3.1 回调参数

```kotlin
fun showQuit(
    onGiveUp: () -> Unit,
    onContinue: () -> Unit,
    onFeedBack: () -> Unit
)
```

`() -> Unit` 表示：

```text
没有参数
没有返回值
的一段代码
```

它叫函数类型。

使用场景：

```text
弹窗只负责显示按钮
按钮点击后具体做什么，由调用方决定
```

例如：

```kotlin
onGiveUp = { finish() }
```

表示：

```text
点“放弃”后执行 finish()
```

这样可以复用弹窗：

```text
关卡页放弃 → finish()
首页弹窗放弃 → 可能只关闭弹窗
其他页面 → 跳转别的页面
```

---

### 3.2 创建底部弹窗

```kotlin
val dialog = BottomSheetDialog(activity)
```

`BottomSheetDialog` 是 Material 提供的底部弹窗。

它负责：

```text
从底部滑出
半透明遮罩
点击外部/返回键处理
下滑关闭
```

`activity` 是宿主页面，弹窗依附在当前 Activity 上。

---

### 3.3 设置弹窗内容

```kotlin
dialog.setContentView(R.layout.dialog_quit_level)
```

作用：把 XML 布局放进弹窗。

XML 中通常包含：

```text
标题
按钮
反馈入口
小狗图片
```

---

### 3.4 设置遮罩透明度

```kotlin
dialog.window?.setDimAmount(0.35f)
```

`dialog.window` 可能为空，所以使用 `?.` 安全调用。

`setDimAmount` 控制弹窗后面的遮罩深浅：

```text
0f   → 完全不压暗
0.35 → 轻微压暗
1f   → 完全黑
```

常见值：

```text
0.3f ~ 0.5f
```

---

### 3.5 点击外部/返回键是否关闭

```kotlin
dialog.setCancelable(true)
dialog.setCanceledOnTouchOutside(true)
```

项目当前这两行被注释，但默认行为通常仍可取消。

作用：

```text
setCancelable(true)
→ 返回键可以关闭

setCanceledOnTouchOutside(true)
→ 点击遮罩可以关闭
```

使用场景：

```text
确认框 → 通常允许取消
必须看完的正确答案 → 不允许取消
强制更新提示 → 不允许取消
```

---

### 3.6 查找布局中的按钮

```kotlin
val giveUpButton = dialog.findViewById<TextView>(R.id.btn_give_up)
```

`findViewById<T>` 有两个部分：

```text
<T>       指定控件类型
R.id.xxx  布局中的控件 id
```

返回值可能是空：

```kotlin
TextView?
```

所以后面用：

```kotlin
giveUpButton?.setOnClickListener
```

安全调用，避免空指针。

> 项目当前继续按钮 id 拼写是 `btn_coutinue`，少了一个 `n`，功能不受影响。

---

### 3.7 点击按钮后关闭弹窗

```kotlin
giveUpButton?.setOnClickListener {
    dialog.dismiss()
    onGiveUp()
}
```

执行顺序：

```text
1. 用户点击“放弃”
2. dialog.dismiss() 关闭弹窗
3. onGiveUp() 执行调用方传入的逻辑
```

为什么先关闭再回调：

```text
避免弹窗还开着时页面已经 finish
避免新旧弹窗叠在一起
```

---

### 3.8 弹窗显示后的配置

```kotlin
dialog.setOnShowListener {
    ...
}
```

`setOnShowListener` 在弹窗真正显示后执行。

适合做：

```text
获取 BottomSheet 容器
设置透明背景
调整高度
设置展开状态
隐藏状态栏/导航栏
```

为什么不在 `show()` 前做：

```text
弹窗内部 View 还没真正挂到窗口上
有些控件此时拿不到或尺寸未确定
```

---

### 3.9 获取 Material 的底部容器

```kotlin
val bottomSheet = dialog.findViewById<View>(
    com.google.android.material.R.id.design_bottom_sheet
)
```

这里不是我们自己的 `R.id`，而是 Material 库内部的 id：

```text
com.google.android.material.R.id.design_bottom_sheet
```

它是 BottomSheetDialog 里面真正承载我们布局的容器。

为什么要拿它：

```text
设置透明背景
设置弹窗高度
获取 BottomSheetBehavior
```

---

### 3.10 透明背景

```kotlin
sheet.setBackgroundColor(Color.TRANSPARENT)
```

Material 的 sheet 默认有白色/圆角背景。

如果我们的 XML 自己设置了：

```xml
android:background="@drawable/bg_dialog_round"
```

那么系统默认背景会盖住或叠加我们的圆角。

设置透明后：

```text
只显示我们 XML 里的圆角白底
```

---

### 3.11 修改弹窗高度

```kotlin
sheet.layoutParams = sheet.layoutParams.apply {
    height = ViewGroup.LayoutParams.WRAP_CONTENT
}
```

拆开看：

```kotlin
sheet.layoutParams
```

获取当前布局参数。

```kotlin
.apply { ... }
```

对同一个对象执行一段配置代码，并返回这个对象。

```kotlin
height = ViewGroup.LayoutParams.WRAP_CONTENT
```

让高度跟随内容，而不是铺满屏幕。

如果写成：

```kotlin
ViewGroup.LayoutParams.MATCH_PARENT
```

弹窗会接近全屏。

---

### 3.12 获取 BottomSheetBehavior

```kotlin
val behavior = BottomSheetBehavior.from(sheet)
```

`BottomSheetBehavior` 控制底部弹层的状态和行为：

```text
折叠
展开
隐藏
是否允许下滑
是否跳过折叠状态
```

---

### 3.13 跳过折叠状态

```kotlin
behavior.skipCollapsed = true
```

如果不跳过：

```text
弹窗可能先停在半高
用户还要再往上拖
```

跳过折叠：

```text
直接进入展开状态
```

适合确认框、短内容弹窗。

---

### 3.14 展开弹窗

```kotlin
behavior.state = BottomSheetBehavior.STATE_EXPANDED
```

常见状态：

| 状态 | 含义 |
|---|---|
| `STATE_COLLAPSED` | 折叠，只显示一部分 |
| `STATE_EXPANDED` | 完全展开到内容高度 |
| `STATE_HIDDEN` | 隐藏 |
| `STATE_DRAGGING` | 用户正在拖动 |
| `STATE_SETTLING` | 松手后正在回弹 |

---

### 3.15 禁止下滑关闭

```kotlin
behavior.isHideable = false
```

作用：

```text
用户不能把弹窗往下滑关掉
```

适合：

```text
必须选择“放弃”或“继续”的确认框
必须看完的正确答案
```

如果不设置：

```text
用户下滑关闭弹窗
某些标记位可能没有重置
```

---

### 3.16 显示弹窗

```kotlin
dialog.show()
```

前面都只是配置，最后这行才真正让弹窗显示。

---

## 4. 返回键拦截

如果希望系统返回键也弹这个弹窗：

```kotlin
import androidx.activity.addCallback

onBackPressedDispatcher.addCallback(this) {
    showQuitDialog()
}
```

说明：

```text
onBackPressedDispatcher
→ AndroidX 的返回键分发器

addCallback(this)
→ 把回调和当前 Activity 生命周期绑定

{ showQuitDialog() }
→ 用户按返回键时执行
```

注意：

```text
BottomSheetDialog 自己显示时，返回键一般先关闭弹窗
不会继续触发 Activity 的返回键回调
```

项目当前 `LevelActivity` 里这段代码还是注释状态，需要取消注释并添加 import 后才会生效。

---

## 5. 常见坑

### 5.1 `findViewById` 类型写错

```kotlin
// 错误：布局里是 LinearLayout，却找成 TextView
dialog.findViewById<TextView>(R.id.review_board)
```

运行时会类型转换崩溃。

### 5.2 忘记 `dialog.dismiss()`

```kotlin
giveUpButton?.setOnClickListener {
    onGiveUp()
}
```

页面可能已经跳走，但弹窗还留着。

### 5.3 根布局写成 `match_parent`

```xml
android:layout_height="match_parent"
```

弹窗会接近全屏，遮住页面。

短弹窗内容建议：

```xml
android:layout_height="wrap_content"
```

### 5.4 忘记透明 sheet 背景

不设置：

```kotlin
sheet.setBackgroundColor(Color.TRANSPARENT)
```

可能看不到 XML 里的圆角背景，或者圆角被系统背景覆盖。

### 5.5 返回键回调没启用

代码被注释时：

```kotlin
/* onBackPressedDispatcher.addCallback(this) {
    showQuitDialog()
} */
```

系统返回键不会弹窗，而是直接执行默认返回。

---

## 6. 一句话总结

```text
BottomSheetDialog 负责创建底部窗口
setContentView 负责放布局
setOnShowListener 负责拿到内部 sheet
BottomSheetBehavior 负责展开、折叠、隐藏
回调参数负责把“点按钮后做什么”交给调用方
```
