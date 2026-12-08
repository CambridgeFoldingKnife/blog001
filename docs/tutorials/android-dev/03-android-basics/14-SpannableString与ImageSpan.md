---
title: SpannableString 与 ImageSpan
description: "SpannableString 与 ImageSpan 实现文字中间插入图片的方法"
date: 2026-12-07
categories:
  - Android
tags:
  - Android
  - SpannableString
  - TextView
author: 剑桥折刀
---

# SpannableString 与 ImageSpan

## 1. 解决什么问题

需要在一段文字中间插入图片，例如：

```text
你没有[heart]了
```

希望显示成：

```text
你没有 ❤ 了
```

不能拆成：

```text
TextView + ImageView + TextView
```

因为换行、居中和字体缩放时容易错位。

正确做法：

```text
SpannableString + ImageSpan
```

---

## 2. 完整函数

```kotlin
// 把文字里的 [heart] 替换成爱心图片
private fun getNoHeartTitle(): CharSequence {
    val text = "你没有[heart]了"
    val showText = SpannableString(text)

    // 找占位符位置
    val heartPosition = text.indexOf("[heart]")
    if (heartPosition < 0) {
        return showText
    }

    // 取爱心图片
    val heartImage = ContextCompat.getDrawable(
        activity,
        R.drawable.vector_ic_heart_available
    ) ?: return "你没有爱心了"

    // dp 转 px，设置图片大小
    val heartPx = activity.resources.getDimensionPixelSize(R.dimen.dp_24)
    heartImage.setBounds(0, 0, heartPx, heartPx)

    // 用图片替换占位符
    val heartSpan = ImageSpan(heartImage)
    showText.setSpan(
        heartSpan,
        heartPosition,
        heartPosition + "[heart]".length,
        Spanned.SPAN_INCLUSIVE_EXCLUSIVE
    )

    return showText
}
```

调用：

```kotlin
val titleText = dialog.findViewById<TextView>(R.id.tv_no_heart_title)
titleText?.text = getNoHeartTitle()
```

---

## 3. 执行流程

```text
原始字符串：
你没有[heart]了

indexOf 找到 [heart] 起点
→ 起点 = 3

取爱心 Drawable
→ 设置 24dp 大小

创建 ImageSpan
→ 用图片替换 [3, 10)

TextView 接收 CharSequence
→ 显示为“你没有 ❤ 了”
```

---

## 4. API 说明

### 4.1 `SpannableString`

```kotlin
val showText = SpannableString(text)
```

普通 `String` 只能保存文字，不能给中间几个字符加样式。

`SpannableString` 可以保存：

```text
文字
+ 样式范围
```

例如：

```text
[3, 10) 放图片
[0, 2) 设置红色
[5, 8) 设置加粗
```

这里使用它给 `[heart]` 加图片样式。

---

### 4.2 `indexOf`

```kotlin
val heartPosition = text.indexOf("[heart]")
```

作用：查找占位符在字符串中的起始下标。

例如：

```text
你没有[heart]了
0123456789...
```

`[heart]` 从下标 3 开始。

找不到时返回：

```kotlin
-1
```

所以要判断：

```kotlin
if (heartPosition < 0) {
    return showText
}
```

---

### 4.3 `ContextCompat.getDrawable`

```kotlin
val heartImage = ContextCompat.getDrawable(
    activity,
    R.drawable.vector_ic_heart_available
)
```

作用：从资源中取出图片，得到 `Drawable` 对象。

使用 `ContextCompat` 是为了兼容不同 Android 版本。

后面的空判断：

```kotlin
?: return "你没有爱心了"
```

如果图片取不到，就退回普通文字，避免显示 `[heart]`。

---

### 4.4 `getDimensionPixelSize`

```kotlin
val heartPx = activity.resources.getDimensionPixelSize(R.dimen.dp_24)
```

作用：把 `24dp` 转成当前屏幕对应的像素值。

代码里设置图片绘制大小时使用像素：

```text
dp → px
```

所以不能直接把 `24` 当成像素使用。

---

### 4.5 `Drawable.setBounds`

```kotlin
heartImage.setBounds(0, 0, heartPx, heartPx)
```

作用：设置图片绘制区域。

```text
left = 0
top = 0
right = heartPx
bottom = heartPx
```

如果忘记设置 bounds，可能出现：

```text
图片不显示
图片特别小
图片大小异常
```

---

### 4.6 `ImageSpan`

```kotlin
val heartSpan = ImageSpan(heartImage)
```

作用：创建一个图片样式。

含义：

```text
把文字中的某一段
替换成这张图片
```

---

### 4.7 `setSpan`

```kotlin
showText.setSpan(
    heartSpan,
    heartPosition,
    heartPosition + "[heart]".length,
    Spanned.SPAN_INCLUSIVE_EXCLUSIVE
)
```

四个参数：

| 参数 | 含义 |
|---|---|
| `heartSpan` | 要应用的样式 |
| `heartPosition` | 起始下标 |
| `heartPosition + "[heart]".length` | 结束下标 |
| `SPAN_INCLUSIVE_EXCLUSIVE` | 范围规则 |

`[heart]` 长度为 7，起点为 3：

```text
替换范围：[3, 10)
```

范围是左闭右开：

```text
包含 3
不包含 10
```

---

### 4.8 `CharSequence`

```kotlin
private fun getNoHeartTitle(): CharSequence
```

`String` 和 `SpannableString` 都属于 `CharSequence`。

因此函数既可以返回普通文字：

```kotlin
return "你没有爱心了"
```

也可以返回富文本：

```kotlin
return showText
```

`TextView.text` 接收的也是 `CharSequence`，两种都能直接显示。

---

## 5. 为什么不用其他写法

### 5.1 不用 `drawableStart`

```xml
android:drawableStart="@drawable/vector_ic_heart_available"
```

问题：

```text
图片只能出现在整段文字最左边
不能插在“你没有”和“了”中间
```

### 5.2 不用三个 View 拼接

```text
TextView + ImageView + TextView
```

问题：

```text
换行错位
对齐麻烦
字体缩放不同步
```

---

## 6. 常见错误

### 6.1 参数写成 String

```kotlin
// 错误
private fun showText(message: String)
```

如果传入 `SpannableString`，会报：

```text
Argument type mismatch:
actual type is CharSequence, but String was expected
```

应为：

```kotlin
private fun showText(message: CharSequence)
```

### 6.2 忘记 `setBounds`

```kotlin
// 少了这一行
heartImage.setBounds(0, 0, heartPx, heartPx)
```

图片可能无法正常显示。

### 6.3 结束下标算错

```kotlin
heartPosition + "[heart]".length
```

必须替换完整占位符，不能只替换 `[heart`。

### 6.4 直接把 dp 当 px

```kotlin
// 不推荐
heartImage.setBounds(0, 0, 24, 24)
```

应该：

```kotlin
val heartPx = resources.getDimensionPixelSize(R.dimen.dp_24)
heartImage.setBounds(0, 0, heartPx, heartPx)
```

---

## 7. 通用模板

以后需要在文字里插入图片，可以直接套：

```kotlin
private fun getTextWithImage(
    text: String,
    placeholder: String,
    imageResId: Int,
    imageSizeDp: Int
): CharSequence {
    val showText = SpannableString(text)
    val start = text.indexOf(placeholder)

    if (start < 0) {
        return showText
    }

    val image = ContextCompat.getDrawable(activity, imageResId)
        ?: return showText

    val imagePx = activity.resources.getDimensionPixelSize(imageSizeDp)
    image.setBounds(0, 0, imagePx, imagePx)

    val imageSpan = ImageSpan(image)
    showText.setSpan(
        imageSpan,
        start,
        start + placeholder.length,
        Spanned.SPAN_INCLUSIVE_EXCLUSIVE
    )

    return showText
}
```

---

## 8. 一句话总结

```text
SpannableString 负责“哪几个字符”
ImageSpan 负责“替换成哪张图”
setBounds 负责“图片画多大”
TextView 负责“把 CharSequence 显示出来”
```
