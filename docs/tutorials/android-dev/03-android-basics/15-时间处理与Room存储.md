---
title: 时间处理与 Room 存储
description: "时间处理与 Room 存储：SQLite 日期时间类型与时间戳存储方案"
date: 2026-12-07
categories:
  - Android
tags:
  - Android
  - Room
  - 时间
  - LocalDateTime
author: 剑桥折刀
---

# 时间处理与 Room 存储

## 一、先记住结论

SQLite 没有独立的“日期时间类型”。

Room 里的时间，一般只有两种存法：

```text
Long   时间戳，推荐
String 格式化后的年月日时分秒
```

如果你要显示成：

```text
2026-12-03 15:20:30
```

用的是：

```kotlin
DateTimeFormatter
```

---

## 二、三种时间表示

### 1. `LocalDateTime`

```kotlin
val now = LocalDateTime.now()
```

表示：

```text
年月日时分秒
```

它不直接是 Long，也不是 String。

需要脱糖才能在 minSdk 24 使用：

```text
core library desugaring
```

### 2. `Long`

```kotlin
val timestamp = System.currentTimeMillis()
```

表示：

```text
从 1970-01-01 00:00:00 UTC 到现在的毫秒数
```

数据库排序最稳。

### 3. `String`

```kotlin
val text = "2026-12-03 15:20:30"
```

表示：

```text
给人看的年月日时分秒
```

数据库能存，但排序和格式要自己保证。

---

## 三、推荐方案：数据库存 Long

### 实体

```kotlin
@ColumnInfo(name = "last_mistake_time")
val lastMistakeTime: Long
```

### 写入

```kotlin
lastMistakeTime = System.currentTimeMillis()
```

### 显示

```kotlin
import java.time.Instant
import java.time.ZoneId
import java.time.format.DateTimeFormatter

val formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")

val timeText = Instant.ofEpochMilli(record.lastMistakeTime)
    .atZone(ZoneId.systemDefault())
    .format(formatter)
```

优点：

```text
排序正确
时区转换清楚
数据库存的是标准时间戳
```

缺点：

```text
数据库里直接看到的是一串数字
```

---

## 四、数据库直接存 String

如果数据库里必须直接看到：

```text
2026-12-03 15:20:30
```

实体可以改成：

```kotlin
@ColumnInfo(name = "last_mistake_time")
val lastMistakeTime: String
```

写入：

```kotlin
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter

val formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")

lastMistakeTime = LocalDateTime.now().format(formatter)
```

显示时直接用：

```kotlin
timeText.text = record.lastMistakeTime
```

注意：

```text
格式必须固定
否则字符串排序会乱
```

固定格式下，字符串排序通常也能用：

```text
2026-12-03 15:20:30
2026-12-04 09:10:00
```

但如果以后改格式，旧数据会很难解析。

---

## 五、LocalDateTime 直接作为实体字段

可以，但必须加 TypeConverter。

### 实体

```kotlin
@ColumnInfo(name = "last_mistake_time")
val lastMistakeTime: LocalDateTime
```

### Converter

```kotlin
class LocalDateTimeConverter {

    @TypeConverter
    fun fromLocalDateTime(value: LocalDateTime?): Long? {
        if (value == null) {
            return null
        }

        return value
            .atZone(ZoneId.systemDefault())
            .toInstant()
            .toEpochMilli()
    }

    @TypeConverter
    fun toLocalDateTime(value: Long?): LocalDateTime? {
        if (value == null) {
            return null
        }

        return Instant.ofEpochMilli(value)
            .atZone(ZoneId.systemDefault())
            .toLocalDateTime()
    }
}
```

### 数据库启用

```kotlin
@Database(
    entities = [MistakeRecord::class],
    version = 1,
    exportSchema = false
)
@TypeConverters(LocalDateTimeConverter::class)
abstract class MathGameDatabase : RoomDatabase()
```

数据库底层仍然存：

```text
INTEGER / Long
```

只是业务层看到的是 `LocalDateTime`。

---

## 六、`LocalDateTime` 和 `Instant` 的区别

### `LocalDateTime`

```text
没有时区
表示“墙上时间”
```

比如：

```text
2026-12-03 15:20:30
```

它不知道是北京时间还是伦敦时间。

### `Instant`

```text
时间轴上的绝对时刻
```

适合做时间戳：

```kotlin
Instant.now().toEpochMilli()
```

### `Date`

老 API，能不用就不用。

---

## 七、`DateTimeFormatter` 是什么

它就是格式化时间的接口。

```kotlin
val formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")
```

常用格式：

```text
yyyy-MM-dd          年月日
HH:mm:ss            时分秒
yyyy-MM-dd HH:mm:ss 标准年月日时分秒
```

使用：

```kotlin
val text = LocalDateTime.now().format(formatter)
```

反向解析：

```kotlin
val time = LocalDateTime.parse(text, formatter)
```

`DateTimeFormatter` 是线程安全的，比 `SimpleDateFormat` 更适合全局复用。

---

## 八、不用 LocalDateTime 的写法

### `Instant.now()`

```kotlin
val timestamp = Instant.now().toEpochMilli()
```

### `System.currentTimeMillis()`

```kotlin
val timestamp = System.currentTimeMillis()
```

### `SimpleDateFormat`

```kotlin
val formatter = SimpleDateFormat(
    "yyyy-MM-dd HH:mm:ss",
    Locale.getDefault()
)

val text = formatter.format(Date())
```

但 `SimpleDateFormat` 不是线程安全的，不推荐做全局单例。

---

## 九、SQLite 的 `CURRENT_TIMESTAMP`

SQLite 自己也能生成：

```sql
CURRENT_TIMESTAMP
```

格式：

```text
YYYY-MM-DD HH:MM:SS
```

但它是 UTC 时间，不是本地时间。

如果要用本地时间：

```sql
datetime('now','localtime')
```

一般更推荐：

```text
业务层生成时间
数据库只负责存 Long 或 String
```

这样逻辑最清楚。

---

## 十、项目中的实际选择

`MistakeRecord` 的最近错误时间：

```kotlin
@ColumnInfo(name = "last_mistake_time")
val lastMistakeTime: Long
```

写入：

```kotlin
lastMistakeTime = System.currentTimeMillis()
```

显示：

```kotlin
val timeText = Instant.ofEpochMilli(record.lastMistakeTime)
    .atZone(ZoneId.systemDefault())
    .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"))
```

这样：

```text
数据库排序正确
显示格式随时可以改
不会因为时区或格式变化破坏旧数据
```

---

## 十一、常见坑

### 1. 把 LocalDateTime 直接赋给 Long

错误：

```kotlin
lastMistakeTime = LocalDateTime.now()
```

会报类型不匹配。

### 2. 没有 TypeConverter 就把实体字段写成 LocalDateTime

Room 不知道怎么存，编译会失败。

### 3. 忘记脱糖

minSdk 24 使用 `java.time` 必须开启：

```kotlin
isCoreLibraryDesugaringEnabled = true
```

### 4. 用 SimpleDateFormat 做全局单例

它不是线程安全的。

### 5. 数据库存带时区的字符串

以后换时区或换格式会很麻烦。

### 6. 字符串时间格式不固定

```text
2026-12-3
2026-12-03
```

排序会乱。

---

## 十二、一句话总结

```text
SQLite 没有 datetime 类型
Long 适合存储和排序
String 适合直接展示
LocalDateTime 适合业务层表达时间
DateTimeFormatter 负责把时间变成年月日时分秒
```

推荐：

```text
数据库存 Long
界面显示时用 DateTimeFormatter 格式化
```
