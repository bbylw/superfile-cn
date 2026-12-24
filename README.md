<div align="center">

<h4>superfile 由社区支持。</h4>

<a href="https://ko-fi.com/yorukot">
  <img alt="Donate to superfile on Ko-fi" src="https://ko-fi.com/img/githubbutton_sm.svg">
</a>

<hr>

</div>

<div align="center">
<br>
<picture>
  <source width="300" media="(prefers-color-scheme: dark)" srcset="public/assets/superfile-night.svg" />
  <source width="300" media="(prefers-color-scheme: light)" srcset="public/assets/superfile-day.svg" />
  <img alt="superfile LOGO" src="public/assets/superfile-day.svg" />
</picture>
<br><br>

[![License MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/yorukot/superfile/blob/main/LICENSE) [![Discord Link](https://img.shields.io/discord/1338415256875307110?label=discord&logo=discord&logoColor=white)](https://discord.gg/YYtJ23Du7B) [![Release](https://img.shields.io/github/v/release/yorukot/superfile.svg?style=flat-square)](https://github.com/yorukot/superfile/releases/latest) ![Homebrew downloads](https://img.shields.io/homebrew/installs/dy/superfile?label=Homebrew) ![GitHub downloads](https://img.shields.io/github/downloads/yorukot/superfile/total?label=GitHub%20downloads%20assets%2Freleases) [![CodeRabbit Pull Request Reviews](https://img.shields.io/coderabbit/prs/github/yorukot/superfile?utm_source=oss&utm_medium=github&utm_campaign=yorukot%2Fsuperfile&labelColor=171717&color=FF570A&&label=CodeRabbit+Reviews)](https://www.coderabbit.ai/)

![](public/assets/demo.png)

</div>

## 演示

| 执行常用操作  |
| -------------------------- |
| ![](public/assets/demo.gif) |

## 目录

- [演示](#演示)
- [目录](#目录)
- [安装](#安装)
  - [macOS 和 Linux](#macos-和-linux)
  - [Windows](#windows)
    - [Powershell](#powershell)
    - [Winget](#winget)
    - [Scoop](#scoop)
  - [更多安装方式](#更多安装方式)
- [构建](#构建)
  - [针对 macOS/Linux](#针对-macoslinux)
  - [针对 Windows](#针对-windows)
- [启动 superfile](#启动-superfile)
- [支持的系统](#支持的系统)
- [教程](#教程)
- [插件](#插件)
- [主题](#主题)
- [快捷键](#快捷键)
- [说明](#说明)
- [故障排查](#故障排查)
- [卸载](#卸载)
  - [macOS 和 Linux](#macos-和-linux-1)
  - [Windows](#windows-1)
  - [其他安装方式](#其他安装方式)
- [站点构建](#站点构建)
- [贡献](#贡献)
- [致谢](#致谢)
  - [支持](#支持)
  - [核心维护者](#核心维护者)
  - [贡献者](#贡献者)
  - [技术支持](#技术支持)
  - [Star 历史](#star-历史)
- [༼ つ ◕_◕ ༽つ 请分享](#つ-_-つ-请分享)

## 安装

### macOS 和 Linux

```bash
bash -c "$(curl -sLo- https://superfile.dev/install.sh)"
```

如果你想查看脚本内容，请参见：[install.sh](https://github.com/yorukot/superfile/blob/main/website/public/install.sh)

### Windows

#### Powershell

```powershell
powershell -ExecutionPolicy Bypass -Command "Invoke-Expression ((New-Object System.Net.WebClient).DownloadString('https://superfile.dev/install.ps1'))"
```

如果你想查看脚本内容，请参见：[install.ps1](https://github.com/yorukot/superfile/blob/main/website/public/install.ps1)

#### [Winget](https://winget.run/)

```powershell
winget install --id yorukot.superfile
```

#### [Scoop](https://scoop.sh/)

```
scoop install superfile
```

### 更多安装方式

[点击此处查看安装方式](https://superfile.dev/getting-started/installation/)

## 构建

你可以按照以下步骤自行构建源代码：

**环境要求**

- [golang](https://go.dev/doc/install)

**构建步骤**

使用以下命令克隆本仓库：

```
git clone https://github.com/yorukot/superfile.git --depth=1
```

进入下载的目录：

```bash
cd superfile
```

### 针对 macOS/Linux

运行 `build.sh` 文件：

```bash
./build.sh
```

将二进制文件添加到你的 $PATH 中，例如放到 `/usr/local/bin`：

```bash
sudo mv ./bin/spf /usr/local/bin
```

### 针对 Windows

```bash
go build -o bin/spf.exe
```

编辑系统环境变量，将 superfile 仓库的 `bin` 目录添加到你的 PATH 中

## 启动 superfile

```bash
spf
```

## 支持的系统

- \[x\] Linux
- \[x\] macOS
- \[x\] Windows（尚未完全支持）

## 教程

安装 superfile 后，你可以[点击此处](https://superfile.dev/getting-started/tutorial/)简要了解如何使用 superfile！

## 插件

[点击此处查看插件 wiki](https://superfile.dev/list/plugin-list/)

## 主题

[点击此处查看主题 wiki](https://superfile.dev/configure/custom-theme/)

## 快捷键

> [!WARNING] 如果你是 vim/nvim 用户，请将默认快捷键配置改为 vim 版本！

[**点击此处查看快捷键 wiki**](https://superfile.dev/configure/custom-hotkeys/)

## 说明

我们提供了自动更新功能，会从 GitHub 获取 superfile 的最新发布版本（如果距上次版本检查已超过 24 小时），并在有可用版本时提示用户。

你可以在 superfile 配置中将 `auto_check_update` 设为 false 来关闭此功能。[**点击此处查看配置 wiki**](https://superfile.dev/configure/superfile-config/)

## 故障排查

[**点击此处查看常见问题解决方法**](https://superfile.dev/troubleshooting/)

## 卸载

### macOS 和 Linux

```bash
bash -c "$(curl -sLo- https://superfile.dev/uninstall.sh)"
```

如果你想查看脚本内容，请参见：[uninstall.sh](https://github.com/yorukot/superfile/blob/main/website/public/uninstall.sh)

除了 `/usr/local/bin` 或 `~/.local/bin` 中的 `spf` 二进制文件，脚本还会删除配置与数据目录：`~/.config/superfile`、`~/.local/share/superfile` 与 `~/.local/state/superfile`（如果你在 Linux 或 macOS 上设置了 `$XDG_*_HOME`，则使用对应的位置），macOS 上还包括 `~/Library/Application Support/superfile`。

### Windows

要在 Windows 上卸载 superfile，请使用此 powershell 脚本。

```powershell
powershell -ExecutionPolicy Bypass -Command "Invoke-Expression ((New-Object System.Net.WebClient).DownloadString('https://superfile.dev/uninstall.ps1'))"
```

该脚本不会删除配置与数据目录，如果你希望彻底清理，请手动删除 `%LOCALAPPDATA%\superfile`。

### 其他安装方式

如果你通过其他方式安装 superfile（例如使用包管理器），请在卸载前运行 `spf pl` 查看配置与数据目录的位置，然后自行删除。全部位置见[配置文件路径](https://superfile.dev/configure/config-file-path/)。

## 站点构建

本站使用 [Vite+](https://viteplus.dev) 构建，源码位于 `src/`，静态资源位于 `public/`，构建产物输出到 `dist/`，由 GitHub Pages 发布。

```bash
pnpm install
pnpm dev      # 本地开发
pnpm build    # 构建到 dist/
pnpm preview  # 预览构建结果
```

## 贡献

如果你想参与贡献，请阅读[贡献指南](https://github.com/yorukot/superfile/blob/main/CONTRIBUTING.md)

[**点击此处查看更新日志**](https://superfile.dev/changelog)

## 致谢

### 支持

- 给我在 GitHub 上的仓库点个 Star 就很好了 🌟
- 你也可以请我喝杯咖啡 💖

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/G2G1JEGGC)

### 核心维护者

> 我们欢迎任何想成为核心维护者的人，欢迎随时联系我们！

- **[@yorukot](https://github.com/yorukot)** - 原创作者与维护者
- **[@lazysegtree](https://github.com/lazysegtree)** - 核心维护者

### 贡献者

**感谢所有贡献者，让这个项目变得更好！**

<a href="https://github.com/yorukot/superfile/graphs/contributors">
  <img src="https://gthanks.yorukot.me/image?target=yorukot%2Fsuperfile" />
</a>

### 技术支持

<a href="https://jb.gg/OpenSource"><img alt="JetBrains logo" align="right" width="200" src="https://resources.jetbrains.com/storage/products/company/brand/logos/jetbrains.svg"></a>

感谢 JetBrains 团队提供开源许可证，支持 superfile 的维护工作。

### Star 历史

**感谢你们所有的 Star！** 你们的 Star 是我持续更新的动力！

<a href="https://www.star-history.com/?repos=yorukot%2Fsuperfile&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=yorukot/superfile&type=date&theme=dark&legend=top-left&sealed_token=nEoMOYsfp1zwZ7rT-Fm6VR2yTa6cwW35VR0BwVxTuE8Dt17vRcRIQUFXeWdh6lZixlAl5e_fIVFs2Xe4cRdvAnexR5Q6JqlGVZK05Iu0mko8gYLjTdjq0g" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=yorukot/superfile&type=date&legend=top-left&sealed_token=nEoMOYsfp1zwZ7rT-Fm6VR2yTa6cwW35VR0BwVxTuE8Dt17vRcRIQUFXeWdh6lZixlAl5e_fIVFs2Xe4cRdvAnexR5Q6JqlGVZK05Iu0mko8gYLjTdjq0g" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=yorukot/superfile&type=date&legend=top-left&sealed_token=nEoMOYsfp1zwZ7rT-Fm6VR2yTa6cwW35VR0BwVxTuE8Dt17vRcRIQUFXeWdh6lZixlAl5e_fIVFs2Xe4cRdvAnexR5Q6JqlGVZK05Iu0mko8gYLjTdjq0g" />
 </picture>
</a>

<div align="center">

## ༼ つ ◕_◕ ༽つ 请分享。

</div>
