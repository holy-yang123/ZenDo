# ZenDo

本地优先的桌面每日任务看板：**闪念收集 → 今日看板 → 完成轨迹与复盘**。

应用源码在 [`zendo/`](zendo/) 目录（Tauri v2 + Vue 3 + TypeScript + Tailwind CSS）。

## 下载使用（Windows）

1. 打开 [Releases](https://github.com/holy-yang123/ZenDo/releases)
2. 下载最新版的 `.msi` 或 `setup.exe` 并安装
3. 从开始菜单或桌面启动 **ZenDo**

**系统要求：** Windows 10/11（64 位）。若无法启动，请安装 [Microsoft WebView2 运行时](https://developer.microsoft.com/microsoft-edge/webview2/)。

**说明：** 无需安装 Node.js 或 Rust。任务与复盘数据保存在本机，不会上传到云端；换电脑或卸载前请注意自行备份。

## 从源码运行（开发者）

```bash
cd zendo
npm install
npm run tauri dev
```

打包：

```bash
cd zendo
npm run tauri build
```

详见 [zendo/README.md](zendo/README.md)。

## 文档

- [ZenDo_Development_Plan.md](ZenDo_Development_Plan.md) — v1.0 开发计划
- [zendo/PRODUCT.md](zendo/PRODUCT.md) — 产品定位
- [zendo/DESIGN.md](zendo/DESIGN.md) — 设计规范
