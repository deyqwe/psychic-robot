# 移动端开发指南

## 概述

Sea Lantern 基于 Tauri 2 框架，支持 iOS 和 Android 平台。

## 前置要求

### Android

- Android Studio
- Android SDK (API 33+)
- Android NDK r25+
- Java JDK 17+
- 设置环境变量：
  - `ANDROID_HOME` - Android SDK 路径
  - `NDK_HOME` - Android NDK 路径

### iOS (macOS 必需)

- Xcode 15+
- Xcode Command Line Tools

## 初始化移动端开发

### 初始化 Android 项目

```bash
# 初始化 Android 项目
pnpm tauri android init

# 在 Android 设备/模拟器上开发
pnpm tauri android dev

# 构建 Android APK/AAB
pnpm tauri android build
```

### (macOS 用户：初始化 iOS 项目

```bash
# 初始化 iOS 项目
pnpm tauri ios init

# 在 iOS 模拟器/真机上开发
pnpm tauri ios dev

# 构建 iOS 应用
pnpm tauri ios build
```

## 当前移动端适配

本项目已包含以下移动端资源：

- Android 图标资源 (src-tauri/icons/android/)
- iOS 图标资源 (src-tauri/icons/ios/)

## 注意事项

- 移动端可能需要调整：
  - 调整 UI 布局以适应不同屏幕尺寸
  - 优化触摸交互
  - 处理移动设备的性能优化
  - 适配不同的平台特性

## 详细文档

请参考 Tauri 官方文档：https://tauri.app/zh-cn/
