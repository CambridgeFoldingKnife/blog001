---
title: Dialog 与反馈输入框
description: "Dialog 与反馈输入框：居中弹窗在反馈输入、确认框等场景的使用"
date: 2026-12-07
categories:
  - Android
tags:
  - Android
  - Dialog
  - EditText
author: 剑桥折刀
---

# Dialog 与反馈输入框

## 1. 使用场景

居中 `Dialog` 适合：

```text
反馈输入
短表单
确认框
需要输入文字的小弹窗
```

和 `BottomSheetDialog` 的区别：

```text
BottomSheetDialog → 从底部滑出
Dialog            → 屏幕中间弹出
```

反馈弹窗截图是居中卡片，所以使用 `Dialog`。

---

## 2. 完整代码

```kotlin
fun showFeedback(onSubmit: (String) -> Unit) {
    val dialog = Dialog(activity)
    dialog.requestWindowFeature(Window.FEATURE_NO_TITLE)
    dialog.setContentView(R.layout.dialog_feedback)

    val window = dialog.window
    window?.setBackgroundDrawable(ColorDrawable(Color.TRANSPARENT))
    window?.setDimAmount(0.35f)

    val screenWidth = activity.resources.displayMetrics.widthPixels
    window?.setLayout(
        (screenWidth * 0.82f).toInt(),
        ViewGroup.LayoutParams.WRAP_CONTENT
    )

    val input = dialog.findViewById<EditText>(R.id.et_feedback)
    val cancel = dialog.findViewById<TextView>(R.id.btn_feedback_cancel)
    val submit = dialog.findViewById<TextView>(R.id.btn_feedback_submit)

    submit?.isEnabled = false
    submit?.alpha = 0.5f

    input?.addTextChangedListener(object : TextWatcher {
        override fun beforeTextChanged(
            s: CharSequence?,
            start: Int,
            count: Int,
            after: Int
        ) {
        }

        override fun onTextChanged(
            s: CharSequence?,
            start: Int,
            before: Int,
            count: Int
        ) {
        }

        override fun afterTextChanged(s: Editable?) {
            val hasText = !s.isNullOrBlank()

            submit?.isEnabled = hasText
            submit?.alpha = if (hasText) 1f else 0.5f
        }
    })

    cancel?.setOnClickListener {
        dialog.dismiss()
    }

    submit?.setOnClickListener {
        val feedbackText = input?.text?.toString()?.trim().orEmpty()

        if (feedbackText.isEmpty()) {
            return@setOnClickListener
        }

        dialog.dismiss()
        onSubmit(feedbackText)
    }

    window?.setSoftInputMode(
        WindowManager.LayoutParams.SOFT_INPUT_STATE_ALWAYS_VISIBLE or
        WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE
    )

    dialog.show()

    input?.post {
        input.requestFocus()

        val imm = activity.getSystemService(Context.INPUT_METHOD_SERVICE)
                as InputMethodManager

        imm.showSoftInput(input, InputMethodManager.SHOW_IMPLICIT)
    }
}
```

---

## 3. 逐段解释

### 3.1 创建 Dialog

```kotlin
val dialog = Dialog(activity)
```

`Dialog` 是独立的小窗口，依附在 Activity 上。

### 3.2 去掉系统标题

```kotlin
dialog.requestWindowFeature(Window.FEATURE_NO_TITLE)
```

必须在 `setContentView` 之前调用。

作用：

```text
不显示系统默认标题栏
只显示我们自己的白色卡片布局
```

### 3.3 设置内容布局

```kotlin
dialog.setContentView(R.layout.dialog_feedback)
```

把 XML 放进 Dialog。

### 3.4 透明窗口背景

```kotlin
window?.setBackgroundDrawable(ColorDrawable(Color.TRANSPARENT))
```

Dialog 默认窗口可能带系统背景。

设置透明后：

```text
只显示 XML 里的圆角白色卡片
```

### 3.5 遮罩深浅

```kotlin
window?.setDimAmount(0.35f)
```

`0f` 不压暗，`1f` 全黑。

### 3.6 控制弹窗宽度

```kotlin
val screenWidth = activity.resources.displayMetrics.widthPixels

window?.setLayout(
    (screenWidth * 0.82f).toInt(),
    ViewGroup.LayoutParams.WRAP_CONTENT
)
```

作用：

```text
宽度 = 屏幕宽度的 82%
高度 = 内容高度
```

`displayMetrics.widthPixels` 是当前屏幕像素宽度。

### 3.7 查找输入控件

```kotlin
val input = dialog.findViewById<EditText>(R.id.et_feedback)
val cancel = dialog.findViewById<TextView>(R.id.btn_feedback_cancel)
val submit = dialog.findViewById<TextView>(R.id.btn_feedback_submit)
```

`findViewById<T>` 根据 id 查找控件。

### 3.8 提交按钮初始状态

```kotlin
submit?.isEnabled = false
submit?.alpha = 0.5f
```

没有输入内容时：

```text
按钮不可点击
透明度 0.5
```

### 3.9 TextWatcher 监听输入

```kotlin
input?.addTextChangedListener(object : TextWatcher {
    override fun beforeTextChanged(...) {}
    override fun onTextChanged(...) {}
    override fun afterTextChanged(s: Editable?) {
        val hasText = !s.isNullOrBlank()
        submit?.isEnabled = hasText
        submit?.alpha = if (hasText) 1f else 0.5f
    }
})
```

三个方法：

| 方法 | 时机 |
|---|---|
| `beforeTextChanged` | 文字改变前 |
| `onTextChanged` | 文字正在改变 |
| `afterTextChanged` | 文字改变完成 |

这里只需要 `afterTextChanged` 判断有没有内容。

#### KTX 简写

```kotlin
import androidx.core.widget.addTextChangedListener

input?.addTextChangedListener { text ->
    val hasText = !text.isNullOrBlank()
    submit?.isEnabled = hasText
    submit?.alpha = if (hasText) 1f else 0.5f
}
```

KTX 扩展内部实现了三个方法。

### 3.10 取消按钮

```kotlin
cancel?.setOnClickListener {
    dialog.dismiss()
}
```

关闭弹窗，不提交。

### 3.11 提交按钮

```kotlin
submit?.setOnClickListener {
    val feedbackText = input?.text?.toString()?.trim().orEmpty()

    if (feedbackText.isEmpty()) {
        return@setOnClickListener
    }

    dialog.dismiss()
    onSubmit(feedbackText)
}
```

顺序：

```text
取输入内容
→ 去空格
→ 空内容直接返回
→ 关闭弹窗
→ 回调 onSubmit
```

### 3.12 软键盘

```kotlin
window?.setSoftInputMode(
    WindowManager.LayoutParams.SOFT_INPUT_STATE_ALWAYS_VISIBLE or
    WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE
)
```

作用：

```text
STATE_ALWAYS_VISIBLE → 弹窗后主动显示键盘
ADJUST_RESIZE        → 键盘出现时调整窗口大小
```

### 3.13 主动请求焦点

```kotlin
dialog.show()

input?.post {
    input.requestFocus()

    val imm = activity.getSystemService(Context.INPUT_METHOD_SERVICE)
            as InputMethodManager

    imm.showSoftInput(input, InputMethodManager.SHOW_IMPLICIT)
}
```

`post` 表示等 View 真正显示后再执行。

顺序：

```text
先 show()
→ 再 requestFocus()
→ 再主动调用系统输入法
```

如果顺序反了，输入框可能拿不到焦点，键盘也不弹。

---

## 4. 输入框在 XML 里的配置

```xml
<EditText
    android:id="@+id/et_feedback"
    android:layout_width="0dp"
    android:layout_height="0dp"
    android:background="@null"
    android:gravity="top|start"
    android:hint="反馈和建议"
    android:inputType="textMultiLine|textCapSentences"
    android:maxLength="200"
    android:minLines="3"
    android:maxLines="8"
    android:scrollbars="vertical"
    android:textColor="@color/black"
    android:textColorHint="@color/text_dark"
    android:textSize="@dimen/sp_16"
    android:textStyle="normal" />
```

| 属性 | 作用 |
|---|---|
| `background="@null"` | 去掉 EditText 默认下划线 |
| `gravity="top|start"` | 光标从左上开始 |
| `hint` | 空内容时的提示 |
| `inputType="textMultiLine"` | 允许多行 |
| `maxLength` | 最多输入字符数 |
| `minLines` | 至少显示几行 |
| `maxLines` | 最多显示几行，超出滚动 |
| `textSize` | 字号 |
| `textColor` | 输入文字颜色 |
| `textColorHint` | 提示文字颜色 |

---

## 5. 常见坑

### 5.1 忘记 dialog.show()

只创建 Dialog、找控件，但不调用：

```kotlin
dialog.show()
```

用户什么也看不到。

### 5.2 调用了两次 show()

```kotlin
dialog.show()
...
dialog.show()
```

应只保留一次。

### 5.3 键盘模式设置太晚

先设置：

```kotlin
window?.setSoftInputMode(...)
```

再：

```kotlin
dialog.show()
```

最后：

```kotlin
input?.post { requestFocus + showSoftInput }
```

### 5.4 TextWatcher 加到错误控件

应该监听输入框：

```kotlin
input?.addTextChangedListener
```

不要监听取消按钮。

---

## 6. 一句话总结

```text
Dialog 负责居中窗口
setContentView 负责布局
window.setLayout 负责宽度
EditText + TextWatcher 负责输入和按钮状态
window.setSoftInputMode + showSoftInput 负责弹键盘
onSubmit 把用户输入交回业务层
```
