# ZenDo

Local-first desktop task board built with **Tauri v2**, **Vue 3**, **TypeScript**, and **Tailwind CSS**.

## 下载使用（Windows）

只想安装使用、不改代码？请到仓库 [Releases](https://github.com/holy-yang123/ZenDo/releases) 下载最新安装包。数据保存在本机，卸载前请注意备份。

## Development

```bash
npm install
npm run tauri dev
```

## Build

```bash
npm run tauri build
```

Installers and executables are output to `src-tauri/target/release/bundle/`.

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Rust](https://rustup.rs/) — 本机推荐装到 **E 盘**，避免占满 C 盘
- [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) (Windows: MSVC Build Tools, WebView2)

### Windows：工具链装到 E 盘（非 C 盘）

**Rust / Cargo（用户环境变量，新开终端生效）：**

| 变量 | 值 |
|------|-----|
| `RUSTUP_HOME` | `E:\rust\.rustup` |
| `CARGO_HOME` | `E:\rust\.cargo` |
| `Path`（前置） | `E:\rust\.cargo\bin` |

**Visual Studio 2022 Build Tools（C++，自定义安装路径）：**

```powershell
winget install Microsoft.VisualStudio.2022.BuildTools `
  --accept-package-agreements --accept-source-agreements `
  --override "--wait --passive --installPath E:\VS2022BuildTools --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"
```

安装完成后执行 `npm run tauri build`。若仍提示找不到 `link.exe`，请**重新打开终端**或重启 Cursor，让 MSVC 环境变量生效。

> 说明：WebView2、部分 VS 共享组件可能仍会在 `C:\ProgramData` 等系统目录留下少量文件；主体工具链与 Rust 缓存可按上表放在 E 盘。项目编译产物在仓库内 `src-tauri\target\`（当前工作区在 F 盘）。
